import { Router } from 'express';
import { SmartQuestionsService } from '../smart-questions';

const router = Router();

// Get question suggestions for a case
router.post('/suggestions', async (req, res) => {
  try {
    const { caseId, revealedData, messages, userLevel } = req.body;

    if (!caseId || !Array.isArray(revealedData)) {
      return res.status(400).json({ error: 'caseId and revealedData are required' });
    }

    const suggestions = await SmartQuestionsService.generateSuggestions(
      parseInt(caseId),
      revealedData,
      messages || [],
      userLevel || 1
    );

    res.json({ suggestions });
  } catch (error) {
    console.error('Error getting suggestions:', error);
    res.status(500).json({ error: 'Failed to get suggestions' });
  }
});

// Get contextual hints
router.post('/hints', async (req, res) => {
  try {
    const { caseId, revealedData, messages, userLevel } = req.body;

    if (!caseId || !Array.isArray(revealedData)) {
      return res.status(400).json({ error: 'caseId and revealedData are required' });
    }

    const hints = await SmartQuestionsService.generateHints(
      parseInt(caseId),
      revealedData,
      messages || [],
      userLevel || 1
    );

    res.json({ hints });
  } catch (error) {
    console.error('Error getting hints:', error);
    res.status(500).json({ error: 'Failed to get hints' });
  }
});

// Get follow-up questions for a specific datakey
router.post('/follow-up', async (req, res) => {
  try {
    const { caseId, datakey, revealedData } = req.body;

    if (!caseId || !datakey) {
      return res.status(400).json({ error: 'caseId and datakey are required' });
    }

    const followUps = await SmartQuestionsService.generateFollowUpQuestions(
      parseInt(caseId),
      datakey,
      revealedData || []
    );

    res.json({ followUps });
  } catch (error) {
    console.error('Error getting follow-up questions:', error);
    res.status(500).json({ error: 'Failed to get follow-up questions' });
  }
});

export default router;

