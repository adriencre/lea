import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { GamificationService } from '../gamification';

const prisma = new PrismaClient();

const router = Router();

// Get user stats
router.get('/stats/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const stats = await GamificationService.getUserStats(parseInt(userId));
    res.json(stats);
  } catch (error) {
    console.error('Error getting user stats:', error);
    res.status(500).json({ error: 'Failed to get user stats' });
  }
});

// Get leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const leaderboard = await GamificationService.getLeaderboard(limit);
    res.json(leaderboard);
  } catch (error) {
    console.error('Error getting leaderboard:', error);
    res.status(500).json({ error: 'Failed to get leaderboard' });
  }
});

// Update user progress (called when completing a case)
router.post('/update-progress', async (req, res) => {
  try {
    const { userId, pointsEarned, caseCompleted } = req.body;
    
    if (!userId || pointsEarned === undefined) {
      return res.status(400).json({ error: 'userId and pointsEarned are required' });
    }

    const result = await GamificationService.updateUserProgress(
      parseInt(userId),
      parseInt(pointsEarned),
      caseCompleted || false
    );

    res.json(result);
  } catch (error) {
    console.error('Error updating user progress:', error);
    res.status(500).json({ error: 'Failed to update user progress' });
  }
});

// Get user badges
router.get('/badges/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const badges = await prisma.userBadge.findMany({
      where: { user_id: parseInt(userId) },
      include: { badge: true },
      orderBy: { earned_at: 'desc' }
    });

    res.json(badges.map(ub => ({
      badge_id: ub.badge.badge_id,
      name: ub.badge.name,
      description: ub.badge.description,
      icon: ub.badge.icon,
      earned_at: ub.earned_at
    })));
  } catch (error) {
    console.error('Error getting user badges:', error);
    res.status(500).json({ error: 'Failed to get user badges' });
  }
});

// Get user achievements
router.get('/achievements/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const achievements = await prisma.achievement.findMany({
      where: { user_id: parseInt(userId) },
      orderBy: { earned_at: 'desc' }
    });

    res.json(achievements);
  } catch (error) {
    console.error('Error getting user achievements:', error);
    res.status(500).json({ error: 'Failed to get user achievements' });
  }
});

export default router;
