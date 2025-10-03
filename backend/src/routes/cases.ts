import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { GamificationService } from '../gamification';

const router = Router();
const prisma = new PrismaClient();

/**
 * GET /api/cases
 * Get all cases (limited info for listing)
 */
router.get('/', async (req, res) => {
  try {
    const cases = await prisma.case.findMany({
      where: { validated: true },
      select: {
        case_id: true,
        title: true,
        age: true,
        sex: true,
        main_symptom: true,
        difficulty: true,
        specialty: {
          select: {
            name: true
          }
        }
      },
      orderBy: { created_at: 'desc' }
    });
    
    res.json(cases);
  } catch (error) {
    console.error('Error fetching cases:', error);
    res.status(500).json({ error: 'Failed to fetch cases' });
  }
});

/**
 * GET /api/cases/:id/initial
 * Get initial minimal case info (for starting the investigation)
 */
router.get('/:id/initial', async (req, res) => {
  try {
    const caseId = parseInt(req.params.id);
    
    const caseData = await prisma.case.findUnique({
      where: { case_id: caseId },
      select: {
        case_id: true,
        title: true,
        age: true,
        sex: true,
        main_symptom: true,
        difficulty: true,
      }
    });
    
    if (!caseData) {
      return res.status(404).json({ error: 'Case not found' });
    }
    
    res.json(caseData);
  } catch (error) {
    console.error('Error fetching initial case:', error);
    res.status(500).json({ error: 'Failed to fetch case' });
  }
});

/**
 * GET /api/cases/:id/full
 * Get complete case data (for instructors or after completion)
 */
router.get('/:id/full', async (req, res) => {
  try {
    const caseId = parseInt(req.params.id);
    
    const caseData = await prisma.case.findUnique({
      where: { case_id: caseId },
      include: {
        specialty: true,
        antecedents: true,
        media: true,
        questions: {
          include: {
            options: true
          }
        }
      }
    });
    
    if (!caseData) {
      return res.status(404).json({ error: 'Case not found' });
    }
    
    res.json(caseData);
  } catch (error) {
    console.error('Error fetching full case:', error);
    res.status(500).json({ error: 'Failed to fetch case' });
  }
});

/**
 * POST /api/cases/:id/diagnosis
 * Submit a diagnosis attempt
 */
router.post('/:id/diagnosis', async (req, res) => {
  try {
    const caseId = parseInt(req.params.id);
    const { userId, diagnosis, questionsAsked, timeSpent } = req.body;
    
    // Check if case already completed by this user
    const existingProgress = await prisma.userProgress.findFirst({
      where: {
        user_id: parseInt(userId),
        case_id: caseId,
        completed_at: { not: null }
      }
    });
    
    if (existingProgress) {
      return res.status(400).json({ 
        error: 'Case already completed',
        message: 'Ce cas a déjà été complété. Vous ne pouvez le faire qu\'une seule fois.'
      });
    }
    
    const caseData = await prisma.case.findUnique({
      where: { case_id: caseId },
      select: { 
        correct_diagnosis: true, 
        pathophysiology: true, 
        treatment_plan: true,
        difficulty: true
      }
    });
    
    if (!caseData) {
      return res.status(404).json({ error: 'Case not found' });
    }
    
    // Simple string matching for diagnosis (can be enhanced with NLU)
    const isCorrect = diagnosis.toLowerCase().includes(
      caseData.correct_diagnosis.toLowerCase().split(' ')[0]
    );
    
    // Calculate points earned
    const pointsEarned = GamificationService.calculatePoints(
      isCorrect,
      caseData.difficulty,
      questionsAsked || 0,
      timeSpent || 0
    );
    
    // Update user progress with gamification
    const gamificationResult = await GamificationService.updateUserProgress(
      parseInt(userId),
      pointsEarned,
      true, // case completed
      isCorrect // pass success status for statistics
    );
    
    // Update or create user progress record
    await prisma.userProgress.upsert({
      where: {
        user_id_case_id: {
          user_id: parseInt(userId),
          case_id: caseId
        }
      },
      update: {
        diagnosis_attempt: diagnosis,
        is_correct: isCorrect,
        points_earned: pointsEarned,
        completed_at: new Date()
      },
      create: {
        user_id: parseInt(userId),
        case_id: caseId,
        revealed_data: [],
        messages: [],
        diagnosis_attempt: diagnosis,
        is_correct: isCorrect,
        points_earned: pointsEarned,
        completed_at: new Date()
      }
    });
    
    res.json({
      is_correct: isCorrect,
      correct_diagnosis: caseData.correct_diagnosis,
      pathophysiology: caseData.pathophysiology,
      treatment_plan: caseData.treatment_plan,
      points_earned: pointsEarned,
      gamification: gamificationResult
    });
  } catch (error) {
    console.error('Error submitting diagnosis:', error);
    res.status(500).json({ error: 'Failed to submit diagnosis' });
  }
});

export default router;


