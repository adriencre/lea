import { Router } from 'express';
import { RevisionService } from '../revision';

const router = Router();

// Get flashcards for review
router.get('/flashcards/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 20 } = req.query;

    const flashcards = await RevisionService.getFlashcardsForReview(
      parseInt(userId),
      parseInt(limit as string)
    );

    res.json({ flashcards });
  } catch (error) {
    console.error('Error getting flashcards:', error);
    res.status(500).json({ error: 'Failed to get flashcards' });
  }
});

// Get quiz questions
router.get('/quiz/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { category, difficulty, limit = 10 } = req.query;

    const questions = await RevisionService.getQuizQuestions(
      parseInt(userId),
      category as string,
      difficulty as string,
      parseInt(limit as string)
    );

    res.json({ questions });
  } catch (error) {
    console.error('Error getting quiz questions:', error);
    res.status(500).json({ error: 'Failed to get quiz questions' });
  }
});

// Generate flashcards from a specific case
router.post('/flashcards/generate/:caseId', async (req, res) => {
  try {
    const { caseId } = req.params;

    const flashcards = await RevisionService.generateFlashcardsFromCase(
      parseInt(caseId)
    );

    res.json({ flashcards });
  } catch (error) {
    console.error('Error generating flashcards:', error);
    res.status(500).json({ error: 'Failed to generate flashcards' });
  }
});

// Generate quiz from a specific case
router.post('/quiz/generate/:caseId', async (req, res) => {
  try {
    const { caseId } = req.params;

    const questions = await RevisionService.generateQuizFromCase(
      parseInt(caseId)
    );

    res.json({ questions });
  } catch (error) {
    console.error('Error generating quiz:', error);
    res.status(500).json({ error: 'Failed to generate quiz' });
  }
});

// Submit flashcard review result
router.post('/flashcards/review', async (req, res) => {
  try {
    const { userId, flashcardId, correct, reviewCount, currentInterval } = req.body;

    const nextInterval = RevisionService.calculateNextReview(
      correct,
      currentInterval || 1,
      reviewCount || 0
    );

    // In a real implementation, you would save this to the database
    // For now, just return the next review interval

    res.json({
      success: true,
      nextInterval,
      nextReview: new Date(Date.now() + nextInterval * 24 * 60 * 60 * 1000).toISOString()
    });
  } catch (error) {
    console.error('Error submitting flashcard review:', error);
    res.status(500).json({ error: 'Failed to submit review' });
  }
});

// Submit quiz results
router.post('/quiz/submit', async (req, res) => {
  try {
    const { userId, questions, answers, timeSpent } = req.body;

    let score = 0;
    const results = [];

    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];
      const userAnswer = answers[i];
      const isCorrect = userAnswer === question.correct_answer;
      
      if (isCorrect) {
        score += question.points;
      }

      results.push({
        questionId: question.id,
        userAnswer,
        correctAnswer: question.correct_answer,
        isCorrect,
        explanation: question.explanation
      });
    }

    const percentage = Math.round((score / questions.reduce((sum: number, q: any) => sum + q.points, 0)) * 100);

    res.json({
      score,
      percentage,
      results,
      timeSpent,
      completedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error submitting quiz:', error);
    res.status(500).json({ error: 'Failed to submit quiz' });
  }
});

// Get revision statistics
router.get('/stats/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const stats = await RevisionService.getRevisionStats(parseInt(userId));

    res.json(stats);
  } catch (error) {
    console.error('Error getting revision stats:', error);
    res.status(500).json({ error: 'Failed to get revision stats' });
  }
});

export default router;

