import { Router, type Router as ExpressRouter } from 'express';
import { PrismaClient } from '@prisma/client';
import { interpretQuestion, getDataValue } from '../groq-nlu';

const router: ExpressRouter = Router();
const prisma = new PrismaClient();

/**
 * POST /api/chat/ask
 * Process a user question and return relevant data
 */
router.post('/ask', async (req, res) => {
  try {
    const { caseId, userId, question, revealedData = [] } = req.body;
    
    if (!caseId || !question) {
      return res.status(400).json({ error: 'Case ID and question are required' });
    }
    
    // Get the case data
    const caseData = await prisma.case.findUnique({
      where: { case_id: parseInt(caseId) },
      include: {
        antecedents: true,
        media: true
      }
    });
    
    if (!caseData) {
      return res.status(404).json({ error: 'Case not found' });
    }
    
    // Use Groq NLU to answer the question directly
    const nluResult = await interpretQuestion(question, { revealedData, caseData });
    
    if (nluResult.datakey === 'unknown') {
      return res.json({
        type: 'clarification',
        message: "Je ne suis pas sûr de comprendre votre question. Pouvez-vous la reformuler ?",
        datakey: 'unknown'
      });
    }
    
    // Handle direct AI answers
    if (nluResult.datakey === 'direct_answer') {
      return res.json({
        type: 'data',
        datakey: 'direct_answer',
        value: nluResult.raw_response,
        message: nluResult.raw_response,
        confidence: nluResult.confidence
      });
    }
    
    // Handle special cases
    if (nluResult.datakey === 'antecedents') {
      const antecedents = caseData.antecedents;
      
      if (antecedents.length === 0) {
        return res.json({
          type: 'data',
          datakey: 'antecedents',
          value: antecedents,
          message: 'Aucun antécédent notable.'
        });
      }
      
      // Group antecedents by category for better formatting
      const groupedAntecedents = antecedents.reduce((acc, antecedent) => {
        if (!acc[antecedent.category]) {
          acc[antecedent.category] = [];
        }
        acc[antecedent.category].push(antecedent.description);
        return acc;
      }, {} as Record<string, string[]>);
      
      // Format with emojis and better structure
      const categoryEmojis: Record<string, string> = {
        'medical': '🏥',
        'surgical': '⚕️',
        'medications': '💊',
        'social': '👤',
        'allergies': '⚠️',
        'family': '👨‍👩‍👧‍👦'
      };
      
      let message = '📋 **Antécédents médicaux**\n\n';
      
      Object.entries(groupedAntecedents).forEach(([category, items]) => {
        const emoji = categoryEmojis[category] || '📝';
        const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
        message += `${emoji} **${categoryName}**\n`;
        items.forEach(item => {
          message += `   • ${item}\n`;
        });
        message += '\n';
      });
      
      return res.json({
        type: 'data',
        datakey: 'antecedents',
        value: antecedents,
        message: message.trim()
      });
    }
    
    // Get the data value
    const value = getDataValue(caseData, nluResult.datakey);
    
    if (value === null || value === undefined) {
      return res.json({
        type: 'unavailable',
        datakey: nluResult.datakey,
        message: 'Cette information n\'est pas disponible pour ce cas.'
      });
    }
    
    // Format response message
    let message = '';
    if (nluResult.datakey === 'vital_signs') {
      message = `💓 **Constantes vitales**\n\n` +
        `🩸 **TA:** ${value.blood_pressure}\n` +
        `❤️ **FC:** ${value.heart_rate}\n` +
        `🫁 **FR:** ${value.respiratory_rate}\n` +
        `🌡️ **Température:** ${value.temperature}\n` +
        `🩺 **SpO2:** ${value.spo2}`;
    } else if (nluResult.datakey === 'age') {
      message = `👤 **Âge:** ${value} ans`;
    } else if (nluResult.datakey === 'sex') {
      const genderEmoji = value?.toLowerCase() === 'm' || value?.toLowerCase() === 'masculin' ? '👨' : '👩';
      message = `${genderEmoji} **Sexe:** ${value}`;
    } else if (nluResult.datakey === 'cardiac_exam') {
      message = `❤️ **Examen cardiaque**\n\n${value}`;
    } else if (nluResult.datakey === 'pulmonary_exam') {
      message = `🫁 **Examen pulmonaire**\n\n${value}`;
    } else if (nluResult.datakey === 'ecg_findings') {
      message = `📈 **Électrocardiogramme (ECG)**\n\n${value}`;
    } else if (nluResult.datakey === 'chest_xray') {
      message = `📷 **Radiographie thoracique**\n\n${value}`;
    } else if (nluResult.datakey === 'troponin') {
      message = `🧪 **Troponine:** ${value}`;
    } else if (nluResult.datakey === 'blood_pressure') {
      message = `🩸 **Pression artérielle:** ${value}`;
    } else if (nluResult.datakey === 'heart_rate') {
      message = `❤️ **Fréquence cardiaque:** ${value}`;
    } else if (nluResult.datakey === 'temperature') {
      message = `🌡️ **Température:** ${value}`;
    } else if (nluResult.datakey === 'spo2') {
      message = `🩺 **Saturation en oxygène:** ${value}`;
    } else if (nluResult.datakey === 'weight') {
      message = `⚖️ **Poids:** ${value} kg`;
    } else if (nluResult.datakey === 'height') {
      message = `📏 **Taille:** ${value} cm`;
    } else if (nluResult.datakey === 'head_circumference') {
      message = `👶 **Périmètre crânien:** ${value} cm`;
    } else if (nluResult.datakey === 'back_pain') {
      // Check if patient has back pain based on pain_location
      const painLocation = caseData.pain_location?.toLowerCase() || '';
      const hasBackPain = painLocation.includes('dos') || painLocation.includes('dorsal') || painLocation.includes('lombaire');
      message = hasBackPain 
        ? `🫴 **Douleur au dos:** Oui, ${caseData.pain_location}`
        : `🫴 **Douleur au dos:** Non, la douleur est localisée ${caseData.pain_location || 'non spécifiée'}`;
    } else if (nluResult.datakey === 'chest_pain') {
      const painLocation = caseData.pain_location?.toLowerCase() || '';
      const hasChestPain = painLocation.includes('thorax') || painLocation.includes('poitrine') || painLocation.includes('rétrosternal');
      message = hasChestPain 
        ? `🫀 **Douleur thoracique:** Oui, ${caseData.pain_location}`
        : `🫀 **Douleur thoracique:** Non, la douleur est localisée ${caseData.pain_location || 'non spécifiée'}`;
    } else if (nluResult.datakey === 'abdominal_pain') {
      const painLocation = caseData.pain_location?.toLowerCase() || '';
      const hasAbdominalPain = painLocation.includes('ventre') || painLocation.includes('abdomen') || painLocation.includes('abdominal');
      message = hasAbdominalPain 
        ? `🫃 **Douleur abdominale:** Oui, ${caseData.pain_location}`
        : `🫃 **Douleur abdominale:** Non, la douleur est localisée ${caseData.pain_location || 'non spécifiée'}`;
    } else if (nluResult.datakey === 'head_pain') {
      const painLocation = caseData.pain_location?.toLowerCase() || '';
      const hasHeadPain = painLocation.includes('tête') || painLocation.includes('céphalée') || painLocation.includes('crâne');
      message = hasHeadPain 
        ? `🤕 **Douleur à la tête:** Oui, ${caseData.pain_location}`
        : `🤕 **Douleur à la tête:** Non, la douleur est localisée ${caseData.pain_location || 'non spécifiée'}`;
    } else if (nluResult.datakey === 'neck_pain') {
      const painLocation = caseData.pain_location?.toLowerCase() || '';
      const hasNeckPain = painLocation.includes('cou') || painLocation.includes('cervical') || painLocation.includes('nuque');
      message = hasNeckPain 
        ? `🦴 **Douleur au cou:** Oui, ${caseData.pain_location}`
        : `🦴 **Douleur au cou:** Non, la douleur est localisée ${caseData.pain_location || 'non spécifiée'}`;
    } else if (nluResult.datakey === 'correct_diagnosis') {
      message = `🎯 **Diagnostic:** ${value}`;
    } else if (nluResult.datakey === 'treatment_plan') {
      message = `💊 **Plan de traitement:**\n\n${value}`;
    } else if (nluResult.datakey === 'pathophysiology') {
      message = `📚 **Physiopathologie:**\n\n${value}`;
    } else if (nluResult.datakey === 'key_learning_points') {
      message = `🎓 **Points clés d'apprentissage:**\n\n${value}`;
    } else if (typeof value === 'object') {
      message = JSON.stringify(value, null, 2);
    } else {
      message = `${value}`;
    }
    
    // Update user progress if userId is provided
    if (userId) {
      // For direct answers, we don't track specific datakeys since the AI can answer anything
      const newRevealedData = nluResult.datakey === 'direct_answer' 
        ? revealedData 
        : [...new Set([...revealedData, nluResult.datakey])];
      
      await prisma.userProgress.upsert({
        where: {
          user_id_case_id: {
            user_id: parseInt(userId),
            case_id: parseInt(caseId)
          }
        },
        update: {
          revealed_data: newRevealedData,
          messages: {
            push: {
              timestamp: new Date().toISOString(),
              question,
              response: message,
              datakey: nluResult.datakey
            }
          }
        },
        create: {
          user_id: parseInt(userId),
          case_id: parseInt(caseId),
          revealed_data: newRevealedData,
          messages: [{
            timestamp: new Date().toISOString(),
            question,
            response: message,
            datakey: nluResult.datakey
          }]
        }
      });
    }
    
    res.json({
      type: 'data',
      datakey: nluResult.datakey,
      value,
      message,
      confidence: nluResult.confidence
    });
    
  } catch (error) {
    console.error('Error processing question:', error);
    res.status(500).json({ error: 'Failed to process question' });
  }
});

/**
 * GET /api/chat/progress/:userId/:caseId
 * Get user's progress on a specific case
 */
router.get('/progress/:userId/:caseId', async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    const caseId = parseInt(req.params.caseId);
    
    const progress = await prisma.userProgress.findUnique({
      where: {
        user_id_case_id: {
          user_id: userId,
          case_id: caseId
        }
      }
    });
    
    res.json(progress || { revealed_data: [], messages: [] });
  } catch (error) {
    console.error('Error fetching progress:', error);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

export default router;

