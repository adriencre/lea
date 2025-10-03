import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface QuestionSuggestion {
  id: string;
  text: string;
  category: 'vital_signs' | 'history' | 'examination' | 'labs' | 'imaging' | 'general';
  priority: 'high' | 'medium' | 'low';
  datakey?: string;
  reasoning?: string;
}

export interface ContextualHint {
  id: string;
  text: string;
  type: 'encouragement' | 'guidance' | 'hint' | 'warning';
  datakey?: string;
}

export class SmartQuestionsService {
  // Generate contextual question suggestions based on revealed data
  static async generateSuggestions(
    caseId: number,
    revealedData: string[],
    messages: any[],
    userLevel: number = 1
  ): Promise<QuestionSuggestion[]> {
    try {
      const caseData = await prisma.case.findUnique({
        where: { case_id: caseId },
        select: {
          age: true,
          sex: true,
          main_symptom: true,
          difficulty: true,
          specialty: { select: { name: true } }
        }
      });

      if (!caseData) {
        return [];
      }

      const suggestions: QuestionSuggestion[] = [];

      // Analyze what's been revealed and what's missing
      const missingData = this.analyzeMissingData(revealedData, caseData);
      
      // Generate suggestions based on case context and user level
      suggestions.push(...this.generateContextualSuggestions(missingData, caseData, userLevel));
      
      // Add specialty-specific suggestions
      if (caseData.specialty?.name) {
        suggestions.push(...this.generateSpecialtySuggestions(caseData.specialty.name, missingData));
      }

      // Add difficulty-appropriate suggestions
      suggestions.push(...this.generateDifficultySuggestions(caseData.difficulty, missingData, userLevel));

      // Sort by priority and relevance
      return this.prioritizeSuggestions(suggestions, revealedData, messages);
    } catch (error) {
      console.error('Error generating suggestions:', error);
      return [];
    }
  }

  // Generate contextual hints based on user progress
  static async generateHints(
    caseId: number,
    revealedData: string[],
    messages: any[],
    userLevel: number = 1
  ): Promise<ContextualHint[]> {
    try {
      const hints: ContextualHint[] = [];

      // Check if user is stuck (no new data revealed in last 3 questions)
      const recentMessages = messages.slice(-3);
      const hasRecentRevelations = recentMessages.some(msg => 
        msg.type === 'assistant' && msg.datakey && !revealedData.includes(msg.datakey)
      );

      if (!hasRecentRevelations && messages.length > 3) {
        hints.push({
          id: 'stuck_hint',
          text: '💡 Astuce : Essayez de poser des questions plus spécifiques ou explorez d\'autres aspects du cas.',
          type: 'guidance'
        });
      }

      // Check if user is asking too many general questions
      const generalQuestions = recentMessages.filter(msg => 
        msg.type === 'user' && this.isGeneralQuestion(msg.content)
      );

      if (generalQuestions.length >= 2) {
        hints.push({
          id: 'specific_hint',
          text: '🎯 Conseil : Posez des questions plus précises pour obtenir des informations détaillées.',
          type: 'hint'
        });
      }

      // Check if user hasn't asked about vital signs yet
      if (!revealedData.some(data => ['heart_rate', 'blood_pressure', 'temperature', 'respiratory_rate'].includes(data))) {
        hints.push({
          id: 'vitals_hint',
          text: '📊 N\'oubliez pas de demander les constantes vitales du patient.',
          type: 'guidance',
          datakey: 'vital_signs'
        });
      }

      // Check if user hasn't asked about history yet
      if (!revealedData.includes('antecedents') && messages.length > 2) {
        hints.push({
          id: 'history_hint',
          text: '📋 Les antécédents médicaux peuvent être très révélateurs.',
          type: 'guidance',
          datakey: 'antecedents'
        });
      }

      // Add encouragement for good progress
      if (revealedData.length >= 5) {
        hints.push({
          id: 'encouragement',
          text: '👏 Excellent travail ! Vous collectez bien les informations.',
          type: 'encouragement'
        });
      }

      return hints;
    } catch (error) {
      console.error('Error generating hints:', error);
      return [];
    }
  }

  // Analyze what data is missing based on revealed data
  private static analyzeMissingData(revealedData: string[], caseData: any): string[] {
    const allPossibleData = [
      'age', 'sex', 'main_symptom',
      'heart_rate', 'blood_pressure', 'temperature', 'respiratory_rate', 'spo2_percent',
      'antecedents', 'physical_exam_findings', 'cardiac_exam', 'pulmonary_exam',
      'hemoglobin', 'white_blood_cell_count', 'troponin', 'glucose',
      'chest_xray_findings', 'ecg_findings'
    ];

    return allPossibleData.filter(data => !revealedData.includes(data));
  }

  // Generate contextual suggestions based on missing data
  private static generateContextualSuggestions(
    missingData: string[],
    caseData: any,
    userLevel: number
  ): QuestionSuggestion[] {
    const suggestions: QuestionSuggestion[] = [];

    // Vital signs suggestions
    if (missingData.includes('heart_rate') || missingData.includes('blood_pressure')) {
      suggestions.push({
        id: 'vitals_1',
        text: 'Quelles sont les constantes vitales du patient ?',
        category: 'vital_signs',
        priority: 'high',
        datakey: 'vital_signs',
        reasoning: 'Les constantes vitales sont essentielles pour évaluer l\'état du patient'
      });
    }

    // History suggestions
    if (missingData.includes('antecedents')) {
      suggestions.push({
        id: 'history_1',
        text: 'A-t-il des antécédents médicaux importants ?',
        category: 'history',
        priority: 'high',
        datakey: 'antecedents',
        reasoning: 'Les antécédents peuvent expliquer les symptômes actuels'
      });
    }

    // Physical examination suggestions
    if (missingData.includes('physical_exam_findings')) {
      suggestions.push({
        id: 'exam_1',
        text: 'Quels sont les résultats de l\'examen physique ?',
        category: 'examination',
        priority: 'medium',
        datakey: 'physical_exam_findings',
        reasoning: 'L\'examen physique complète l\'anamnèse'
      });
    }

    // Lab suggestions
    if (missingData.includes('hemoglobin') || missingData.includes('troponin')) {
      suggestions.push({
        id: 'labs_1',
        text: 'Y a-t-il des examens biologiques disponibles ?',
        category: 'labs',
        priority: 'medium',
        datakey: 'labs',
        reasoning: 'Les examens biologiques confirment ou infirment les hypothèses'
      });
    }

    // Imaging suggestions
    if (missingData.includes('chest_xray_findings') || missingData.includes('ecg_findings')) {
      suggestions.push({
        id: 'imaging_1',
        text: 'Des examens d\'imagerie ont-ils été réalisés ?',
        category: 'imaging',
        priority: 'medium',
        datakey: 'imaging',
        reasoning: 'L\'imagerie peut révéler des anomalies importantes'
      });
    }

    return suggestions;
  }

  // Generate specialty-specific suggestions
  private static generateSpecialtySuggestions(
    specialty: string,
    missingData: string[]
  ): QuestionSuggestion[] {
    const suggestions: QuestionSuggestion[] = [];

    switch (specialty) {
      case 'Cardiologie':
        if (missingData.includes('heart_rate') || missingData.includes('cardiac_exam')) {
          suggestions.push({
            id: 'cardio_1',
            text: 'Quel est l\'examen cardiaque ?',
            category: 'examination',
            priority: 'high',
            datakey: 'cardiac_exam',
            reasoning: 'L\'examen cardiaque est crucial en cardiologie'
          });
        }
        if (missingData.includes('ecg_findings')) {
          suggestions.push({
            id: 'cardio_2',
            text: 'Peut-on voir l\'ECG ?',
            category: 'imaging',
            priority: 'high',
            datakey: 'ecg_findings',
            reasoning: 'L\'ECG est l\'examen de référence en cardiologie'
          });
        }
        break;

      case 'Pneumologie':
        if (missingData.includes('pulmonary_exam')) {
          suggestions.push({
            id: 'pulmo_1',
            text: 'Quel est l\'examen pulmonaire ?',
            category: 'examination',
            priority: 'high',
            datakey: 'pulmonary_exam',
            reasoning: 'L\'examen pulmonaire est essentiel en pneumologie'
          });
        }
        if (missingData.includes('chest_xray_findings')) {
          suggestions.push({
            id: 'pulmo_2',
            text: 'Y a-t-il une radiographie thoracique ?',
            category: 'imaging',
            priority: 'high',
            datakey: 'chest_xray_findings',
            reasoning: 'La radiographie thoracique est fondamentale en pneumologie'
          });
        }
        break;

      case 'Neurologie':
        if (missingData.includes('neurological_exam')) {
          suggestions.push({
            id: 'neuro_1',
            text: 'Quel est l\'examen neurologique ?',
            category: 'examination',
            priority: 'high',
            datakey: 'neurological_exam',
            reasoning: 'L\'examen neurologique est central en neurologie'
          });
        }
        break;
    }

    return suggestions;
  }

  // Generate difficulty-appropriate suggestions
  private static generateDifficultySuggestions(
    difficulty: string,
    missingData: string[],
    userLevel: number
  ): QuestionSuggestion[] {
    const suggestions: QuestionSuggestion[] = [];

    if (difficulty === 'easy' && userLevel <= 3) {
      // Basic questions for beginners
      if (missingData.includes('age') || missingData.includes('sex')) {
        suggestions.push({
          id: 'basic_1',
          text: 'Quel est l\'âge et le sexe du patient ?',
          category: 'general',
          priority: 'high',
          reasoning: 'Informations de base essentielles'
        });
      }
    } else if (difficulty === 'hard' && userLevel >= 5) {
      // Advanced questions for experienced users
      if (missingData.includes('pathophysiology')) {
        suggestions.push({
          id: 'advanced_1',
          text: 'Quelle est la physiopathologie probable ?',
          category: 'general',
          priority: 'medium',
          reasoning: 'Question avancée pour utilisateurs expérimentés'
        });
      }
    }

    return suggestions;
  }

  // Prioritize suggestions based on relevance and user progress
  private static prioritizeSuggestions(
    suggestions: QuestionSuggestion[],
    revealedData: string[],
    messages: any[]
  ): QuestionSuggestion[] {
    return suggestions
      .sort((a, b) => {
        // Priority order: high > medium > low
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        const aPriority = priorityOrder[a.priority];
        const bPriority = priorityOrder[b.priority];

        if (aPriority !== bPriority) {
          return bPriority - aPriority;
        }

        // If same priority, prefer suggestions for unrevealed data
        const aRelevance = revealedData.includes(a.datakey || '') ? 0 : 1;
        const bRelevance = revealedData.includes(b.datakey || '') ? 0 : 1;

        return bRelevance - aRelevance;
      })
      .slice(0, 5); // Return top 5 suggestions
  }

  // Check if a question is too general
  private static isGeneralQuestion(question: string): boolean {
    const generalPatterns = [
      /comment va/i,
      /que se passe/i,
      /explique/i,
      /raconte/i,
      /décris/i
    ];

    return generalPatterns.some(pattern => pattern.test(question));
  }

  // Generate follow-up questions based on a specific datakey
  static async generateFollowUpQuestions(
    caseId: number,
    datakey: string,
    revealedData: string[]
  ): Promise<QuestionSuggestion[]> {
    const followUps: QuestionSuggestion[] = [];

    switch (datakey) {
      case 'heart_rate':
        followUps.push({
          id: 'followup_hr_1',
          text: 'Le pouls est-il régulier ?',
          category: 'vital_signs',
          priority: 'medium',
          reasoning: 'La régularité du pouls est importante'
        });
        break;

      case 'blood_pressure':
        followUps.push({
          id: 'followup_bp_1',
          text: 'Y a-t-il une hypertension artérielle connue ?',
          category: 'history',
          priority: 'medium',
          reasoning: 'L\'HTA peut expliquer certains symptômes'
        });
        break;

      case 'antecedents':
        followUps.push({
          id: 'followup_hist_1',
          text: 'Prend-il des médicaments ?',
          category: 'history',
          priority: 'medium',
          reasoning: 'Les médicaments peuvent interagir avec les symptômes'
        });
        break;
    }

    return followUps;
  }
}

