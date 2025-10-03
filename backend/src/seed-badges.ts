import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const defaultBadges = [
  // Achievement badges
  {
    name: 'Premier Pas',
    description: 'Complétez votre premier cas',
    icon: '🎯',
    category: 'achievement',
    requirement_type: 'cases_completed',
    requirement_value: 1,
    points_reward: 50
  },
  {
    name: 'Détective Médical',
    description: 'Complétez 5 cas',
    icon: '🔍',
    category: 'achievement',
    requirement_type: 'cases_completed',
    requirement_value: 5,
    points_reward: 100
  },
  {
    name: 'Expert Clinique',
    description: 'Complétez 20 cas',
    icon: '👨‍⚕️',
    category: 'achievement',
    requirement_type: 'cases_completed',
    requirement_value: 20,
    points_reward: 300
  },
  {
    name: 'Maître Diagnostiqueur',
    description: 'Complétez 50 cas',
    icon: '🏆',
    category: 'achievement',
    requirement_type: 'cases_completed',
    requirement_value: 50,
    points_reward: 500
  },

  // Level badges
  {
    name: 'Nouveau Venu',
    description: 'Atteignez le niveau 5',
    icon: '⭐',
    category: 'level',
    requirement_type: 'level',
    requirement_value: 5,
    points_reward: 100
  },
  {
    name: 'Étudiant Avancé',
    description: 'Atteignez le niveau 10',
    icon: '🌟',
    category: 'level',
    requirement_type: 'level',
    requirement_value: 10,
    points_reward: 200
  },
  {
    name: 'Expert Confirmé',
    description: 'Atteignez le niveau 20',
    icon: '💎',
    category: 'level',
    requirement_type: 'level',
    requirement_value: 20,
    points_reward: 500
  },

  // Points badges
  {
    name: 'Premier Millier',
    description: 'Gagnez 1000 points',
    icon: '💰',
    category: 'points',
    requirement_type: 'total_points',
    requirement_value: 1000,
    points_reward: 100
  },
  {
    name: 'Chasseur de Points',
    description: 'Gagnez 5000 points',
    icon: '💎',
    category: 'points',
    requirement_type: 'total_points',
    requirement_value: 5000,
    points_reward: 200
  },
  {
    name: 'Légende des Points',
    description: 'Gagnez 10000 points',
    icon: '👑',
    category: 'points',
    requirement_type: 'total_points',
    requirement_value: 10000,
    points_reward: 500
  },

  // Streak badges
  {
    name: 'Régularité',
    description: 'Maintenez une série de 3 jours',
    icon: '🔥',
    category: 'streak',
    requirement_type: 'streak_days',
    requirement_value: 3,
    points_reward: 50
  },
  {
    name: 'Détermination',
    description: 'Maintenez une série de 7 jours',
    icon: '🔥🔥',
    category: 'streak',
    requirement_type: 'streak_days',
    requirement_value: 7,
    points_reward: 150
  },
  {
    name: 'Maître de la Persévérance',
    description: 'Maintenez une série de 30 jours',
    icon: '🔥🔥🔥',
    category: 'streak',
    requirement_type: 'streak_days',
    requirement_value: 30,
    points_reward: 1000
  },

  // Specialty badges (can be added when specialty system is implemented)
  {
    name: 'Spécialiste Cardio',
    description: 'Complétez 10 cas de cardiologie',
    icon: '❤️',
    category: 'specialty',
    requirement_type: 'specialty_cases',
    requirement_value: 10,
    points_reward: 200
  },
  {
    name: 'Expert Neuro',
    description: 'Complétez 10 cas de neurologie',
    icon: '🧠',
    category: 'specialty',
    requirement_type: 'specialty_cases',
    requirement_value: 10,
    points_reward: 200
  },
  {
    name: 'Maître Pédiatrie',
    description: 'Complétez 10 cas de pédiatrie',
    icon: '👶',
    category: 'specialty',
    requirement_type: 'specialty_cases',
    requirement_value: 10,
    points_reward: 200
  }
];

async function seedBadges() {
  console.log('🌱 Seeding badges...');

  for (const badgeData of defaultBadges) {
    try {
      await prisma.badge.upsert({
        where: { name: badgeData.name },
        update: badgeData,
        create: badgeData
      });
      console.log(`✅ Badge created/updated: ${badgeData.name}`);
    } catch (error) {
      console.error(`❌ Error creating badge ${badgeData.name}:`, error);
    }
  }

  console.log('🎉 Badge seeding completed!');
}

// Run if called directly
if (require.main === module) {
  seedBadges()
    .catch((e) => {
      console.error(e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}

export default seedBadges;

