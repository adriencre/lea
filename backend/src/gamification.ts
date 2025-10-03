import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface GamificationResult {
  pointsEarned: number;
  levelUp: boolean;
  newLevel?: number;
  badgesEarned: Array<{
    badge_id: number;
    name: string;
    description: string;
    icon: string;
    points_reward: number;
  }>;
  achievementsEarned: Array<{
    type: string;
    title: string;
    description: string;
    points_earned: number;
  }>;
}

export class GamificationService {
  // Points calculation based on case completion
  static calculatePoints(
    isCorrect: boolean,
    difficulty: string,
    questionsAsked: number,
    timeSpent: number // in minutes
  ): number {
    let basePoints = 0;
    
    // Base points by difficulty
    switch (difficulty) {
      case 'easy':
        basePoints = 50;
        break;
      case 'medium':
        basePoints = 100;
        break;
      case 'hard':
        basePoints = 200;
        break;
      default:
        basePoints = 50;
    }
    
    // Bonus for correct diagnosis
    if (isCorrect) {
      basePoints *= 1.5;
    }
    
    // Efficiency bonus (fewer questions = more points)
    const efficiencyBonus = Math.max(0, 20 - questionsAsked) * 2;
    
    // Speed bonus (faster completion = more points)
    const speedBonus = Math.max(0, 30 - timeSpent) * 1;
    
    return Math.round(basePoints + efficiencyBonus + speedBonus);
  }

  // Calculate level based on total experience
  static calculateLevel(totalExperience: number): number {
    // Level formula: level = floor(sqrt(experience / 100)) + 1
    return Math.floor(Math.sqrt(totalExperience / 100)) + 1;
  }

  // Calculate experience needed for next level
  static getExperienceForLevel(level: number): number {
    return Math.pow(level - 1, 2) * 100;
  }

  // Update user gamification data
  static async updateUserProgress(
    userId: number,
    pointsEarned: number,
    caseCompleted: boolean = false,
    isCorrect: boolean = true
  ): Promise<GamificationResult> {
    const user = await prisma.user.findUnique({
      where: { user_id: userId },
      include: {
        user_badges: {
          include: { badge: true }
        }
      }
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Update user stats
    const newTotalPoints = user.total_points + pointsEarned;
    const newExperience = user.experience + pointsEarned;
    const newLevel = this.calculateLevel(newExperience);
    const levelUp = newLevel > user.level;

    // Update streak
    const today = new Date();
    const lastActivity = user.last_activity;
    let newStreakDays = user.streak_days;

    if (lastActivity) {
      const daysDiff = Math.floor((today.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));
      if (daysDiff === 1) {
        newStreakDays += 1;
      } else if (daysDiff > 1) {
        newStreakDays = 1;
      }
    } else {
      newStreakDays = 1;
    }

    // Update user statistics
    const updateData: any = {
      total_points: newTotalPoints,
      experience: newExperience,
      level: newLevel,
      streak_days: newStreakDays,
      last_activity: today
    };

    // Update case completion statistics
    if (caseCompleted) {
      updateData.total_attempts = { increment: 1 };
      if (isCorrect) {
        updateData.cases_completed = { increment: 1 };
      } else {
        updateData.cases_failed = { increment: 1 };
      }
    }

    // Update user in database
    await prisma.user.update({
      where: { user_id: userId },
      data: updateData
    });

    // Check for new badges
    const badgesEarned = await this.checkBadges(userId, {
      totalPoints: newTotalPoints,
      level: newLevel,
      streakDays: newStreakDays,
      caseCompleted
    });

    // Check for new achievements
    const achievementsEarned = await this.checkAchievements(userId, {
      pointsEarned,
      levelUp,
      caseCompleted
    });

    return {
      pointsEarned,
      levelUp,
      newLevel: levelUp ? newLevel : undefined,
      badgesEarned,
      achievementsEarned
    };
  }

  // Check if user earned new badges
  private static async checkBadges(
    userId: number,
    stats: {
      totalPoints: number;
      level: number;
      streakDays: number;
      caseCompleted: boolean;
    }
  ): Promise<Array<{
    badge_id: number;
    name: string;
    description: string;
    icon: string;
    points_reward: number;
  }>> {
    const userBadges = await prisma.userBadge.findMany({
      where: { user_id: userId },
      include: { badge: true }
    });

    const earnedBadgeIds = userBadges.map(ub => ub.badge_id);

    // Get all badges that user hasn't earned yet
    const availableBadges = await prisma.badge.findMany({
      where: {
        badge_id: { notIn: earnedBadgeIds }
      }
    });

    const newBadges = [];

    for (const badge of availableBadges) {
      let earned = false;

      switch (badge.requirement_type) {
        case 'total_points':
          earned = stats.totalPoints >= badge.requirement_value;
          break;
        case 'level':
          earned = stats.level >= badge.requirement_value;
          break;
        case 'streak_days':
          earned = stats.streakDays >= badge.requirement_value;
          break;
        case 'cases_completed':
          if (stats.caseCompleted) {
            const completedCases = await prisma.userProgress.count({
              where: {
                user_id: userId,
                completed_at: { not: null }
              }
            });
            earned = completedCases >= badge.requirement_value;
          }
          break;
      }

      if (earned) {
        // Award badge to user
        await prisma.userBadge.create({
          data: {
            user_id: userId,
            badge_id: badge.badge_id
          }
        });

        // Add points reward
        if (badge.points_reward > 0) {
          await prisma.user.update({
            where: { user_id: userId },
            data: {
              total_points: { increment: badge.points_reward },
              experience: { increment: badge.points_reward }
            }
          });
        }

        newBadges.push({
          badge_id: badge.badge_id,
          name: badge.name,
          description: badge.description,
          icon: badge.icon,
          points_reward: badge.points_reward
        });
      }
    }

    return newBadges;
  }

  // Check if user earned new achievements
  private static async checkAchievements(
    userId: number,
    stats: {
      pointsEarned: number;
      levelUp: boolean;
      caseCompleted: boolean;
    }
  ): Promise<Array<{
    type: string;
    title: string;
    description: string;
    points_earned: number;
  }>> {
    const achievements = [];

    // First case completion
    if (stats.caseCompleted) {
      const completedCases = await prisma.userProgress.count({
        where: {
          user_id: userId,
          completed_at: { not: null }
        }
      });

      if (completedCases === 1) {
        const achievement = {
          type: 'first_case',
          title: 'Premier Pas',
          description: 'Vous avez complété votre premier cas !',
          points_earned: 50
        };

        await prisma.achievement.create({
          data: {
            user_id: userId,
            ...achievement
          }
        });

        achievements.push(achievement);
      }
    }

    // Level up achievement
    if (stats.levelUp) {
      const achievement = {
        type: 'level_up',
        title: 'Niveau Supérieur',
        description: 'Félicitations pour votre progression !',
        points_earned: 25
      };

      await prisma.achievement.create({
        data: {
          user_id: userId,
          ...achievement
        }
      });

      achievements.push(achievement);
    }

    return achievements;
  }

  // Get leaderboard
  static async getLeaderboard(limit: number = 10): Promise<Array<{
    user_id: number;
    username: string;
    total_points: number;
    level: number;
    rank: number;
  }>> {
    const users = await prisma.user.findMany({
      where: { role: 'student' },
      select: {
        user_id: true,
        username: true,
        total_points: true,
        level: true
      },
      orderBy: { total_points: 'desc' },
      take: limit
    });

    return users.map((user, index) => ({
      ...user,
      rank: index + 1
    }));
  }

  // Get user stats
  static async getUserStats(userId: number): Promise<{
    total_points: number;
    level: number;
    experience: number;
    experience_to_next_level: number;
    streak_days: number;
    badges_count: number;
    achievements_count: number;
    completed_cases: number;
    failed_cases: number;
    total_attempts: number;
    success_rate: number;
    rank?: number;
  }> {
    const user = await prisma.user.findUnique({
      where: { user_id: userId },
      include: {
        user_badges: true,
        achievements: true,
        user_progress: {
          where: { completed_at: { not: null } }
        }
      }
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Get user rank
    const usersWithHigherPoints = await prisma.user.count({
      where: {
        role: 'student',
        total_points: { gt: user.total_points }
      }
    });

    const experienceToNextLevel = this.getExperienceForLevel(user.level + 1) - user.experience;
    
    // Calculate success rate
    const successRate = user.total_attempts > 0 
      ? Math.round((user.cases_completed / user.total_attempts) * 100) 
      : 0;

    return {
      total_points: user.total_points,
      level: user.level,
      experience: user.experience,
      experience_to_next_level: experienceToNextLevel,
      streak_days: user.streak_days,
      badges_count: user.user_badges.length,
      achievements_count: user.achievements.length,
      completed_cases: user.cases_completed,
      failed_cases: user.cases_failed,
      total_attempts: user.total_attempts,
      success_rate: successRate,
      rank: usersWithHigherPoints + 1
    };
  }
}

