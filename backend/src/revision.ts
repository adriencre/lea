import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface FlashcardData {
  id: string;
  front: string;
  back: string;
  category: string;
  difficulty: string;
  tags: string[];
}

export interface QuizQuestionData {
  id: string;
  question: string;
  options: string[];
  correct_answer: number;
  explanation: string;
  category: string;
  difficulty: string;
  points: number;
}

export class RevisionService {
  // Generate flashcards from completed cases
  static async generateFlashcardsFromCase(caseId: number): Promise<FlashcardData[]> {
    try {
      const caseData = await prisma.case.findUnique({
        where: { case_id: caseId },
        include: {
          specialty: true,
          antecedents: true
        }
      });

      if (!caseData) {
        return [];
      }

      const flashcards: FlashcardData[] = [];

      // Generate flashcards based on case content
      
      // Pathophysiology flashcard
      if (caseData.pathophysiology) {
        flashcards.push({
          id: `patho_${caseId}`,
          front: `Quelle est la physiopathologie de ${caseData.correct_diagnosis} ?`,
          back: caseData.pathophysiology,
          category: 'pathology',
          difficulty: caseData.difficulty,
          tags: [caseData.correct_diagnosis, caseData.specialty?.name || 'general']
        });
      }

      // Treatment plan flashcard
      if (caseData.treatment_plan) {
        flashcards.push({
          id: `treatment_${caseId}`,
          front: `Quel est le plan de traitement pour ${caseData.correct_diagnosis} ?`,
          back: caseData.treatment_plan,
          category: 'nursing',
          difficulty: caseData.difficulty,
          tags: [caseData.correct_diagnosis, 'treatment']
        });
      }

      // Key learning points flashcard
      if (caseData.key_learning_points) {
        flashcards.push({
          id: `learning_${caseId}`,
          front: `Quels sont les points clés à retenir pour ${caseData.correct_diagnosis} ?`,
          back: caseData.key_learning_points,
          category: 'general',
          difficulty: caseData.difficulty,
          tags: [caseData.correct_diagnosis, 'key_points']
        });
      }

      // Vital signs flashcard
      if (caseData.heart_rate || caseData.blood_pressure_systolic) {
        flashcards.push({
          id: `vitals_${caseId}`,
          front: `Quelles sont les constantes vitales normales ?`,
          back: `FC: 60-100 bpm, TA: 90-140/60-90 mmHg, Temp: 36-37.5°C, FR: 12-20/min, SpO2: >95%`,
          category: 'physiology',
          difficulty: 'easy',
          tags: ['vital_signs', 'normal_values']
        });
      }

      // Antecedents flashcard
      if (caseData.antecedents.length > 0) {
        const antecedentsText = caseData.antecedents.map(a => `${a.category}: ${a.description}`).join(', ');
        flashcards.push({
          id: `antecedents_${caseId}`,
          front: `Quels sont les antécédents importants en ${caseData.specialty?.name || 'médecine générale'} ?`,
          back: antecedentsText,
          category: 'nursing',
          difficulty: 'medium',
          tags: ['antecedents', caseData.specialty?.name || 'general']
        });
      }

      return flashcards;
    } catch (error) {
      console.error('Error generating flashcards from case:', error);
      return [];
    }
  }

  // Generate quiz questions from completed cases
  static async generateQuizFromCase(caseId: number): Promise<QuizQuestionData[]> {
    try {
      const caseData = await prisma.case.findUnique({
        where: { case_id: caseId },
        include: {
          specialty: true,
          questions: {
            include: {
              options: true
            }
          }
        }
      });

      if (!caseData) {
        return [];
      }

      const questions: QuizQuestionData[] = [];

      // Use existing questions from the case
      caseData.questions.forEach((q, index) => {
        questions.push({
          id: `case_${caseId}_q${index}`,
          question: q.text,
          options: q.options.map(opt => opt.text),
          correct_answer: q.options.findIndex(opt => opt.is_correct),
          explanation: q.explanation,
          category: caseData.specialty?.name || 'general',
          difficulty: caseData.difficulty,
          points: caseData.difficulty === 'easy' ? 10 : caseData.difficulty === 'medium' ? 20 : 30
        });
      });

      // Generate additional questions if none exist
      if (questions.length === 0) {
        // Diagnosis question
        questions.push({
          id: `diagnosis_${caseId}`,
          question: `Quel est le diagnostic le plus probable pour un patient de ${caseData.age} ans présentant ${caseData.main_symptom} ?`,
          options: [
            caseData.correct_diagnosis,
            'Autre diagnostic différentiel 1',
            'Autre diagnostic différentiel 2',
            'Autre diagnostic différentiel 3'
          ],
          correct_answer: 0,
          explanation: `Le diagnostic correct est ${caseData.correct_diagnosis} car ${caseData.pathophysiology}`,
          category: caseData.specialty?.name || 'general',
          difficulty: caseData.difficulty,
          points: caseData.difficulty === 'easy' ? 15 : caseData.difficulty === 'medium' ? 25 : 35
        });

        // Treatment question
        questions.push({
          id: `treatment_${caseId}`,
          question: `Quelle est la première mesure thérapeutique à prendre pour ${caseData.correct_diagnosis} ?`,
          options: [
            'Mesure thérapeutique principale',
            'Mesure secondaire 1',
            'Mesure secondaire 2',
            'Mesure secondaire 3'
          ],
          correct_answer: 0,
          explanation: caseData.treatment_plan,
          category: 'nursing',
          difficulty: caseData.difficulty,
          points: caseData.difficulty === 'easy' ? 10 : caseData.difficulty === 'medium' ? 20 : 30
        });
      }

      return questions;
    } catch (error) {
      console.error('Error generating quiz from case:', error);
      return [];
    }
  }

  // Get flashcards for review (spaced repetition)
  static async getFlashcardsForReview(userId: number, limit: number = 20): Promise<FlashcardData[]> {
    try {
      // This would typically query a flashcards table
      // For now, we'll generate from completed cases
      const completedCases = await prisma.userProgress.findMany({
        where: {
          user_id: userId,
          completed_at: { not: null }
        },
        include: {
          case: {
            include: {
              specialty: true
            }
          }
        },
        take: 5 // Get last 5 completed cases
      });

      const flashcards: FlashcardData[] = [];

      for (const progress of completedCases) {
        const caseFlashcards = await this.generateFlashcardsFromCase(progress.case_id);
        flashcards.push(...caseFlashcards);
      }

      // Shuffle and limit
      return this.shuffleArray(flashcards).slice(0, limit);
    } catch (error) {
      console.error('Error getting flashcards for review:', error);
      return [];
    }
  }

  // Get quiz questions for review
  static async getQuizQuestions(userId: number, category?: string, difficulty?: string, limit: number = 10): Promise<QuizQuestionData[]> {
    try {
      const completedCases = await prisma.userProgress.findMany({
        where: {
          user_id: userId,
          completed_at: { not: null }
        },
        include: {
          case: {
            include: {
              specialty: true
            }
          }
        }
      });

      const questions: QuizQuestionData[] = [];

      for (const progress of completedCases) {
        const caseQuestions = await this.generateQuizFromCase(progress.case_id);
        
        // Filter by category and difficulty if specified
        let filteredQuestions = caseQuestions;
        if (category) {
          filteredQuestions = filteredQuestions.filter(q => q.category === category);
        }
        if (difficulty) {
          filteredQuestions = filteredQuestions.filter(q => q.difficulty === difficulty);
        }
        
        questions.push(...filteredQuestions);
      }

      // Shuffle and limit
      return this.shuffleArray(questions).slice(0, limit);
    } catch (error) {
      console.error('Error getting quiz questions:', error);
      return [];
    }
  }

  // Calculate spaced repetition intervals
  static calculateNextReview(correct: boolean, currentInterval: number, reviewCount: number): number {
    if (correct) {
      if (reviewCount === 0) return 1; // 1 day
      if (reviewCount === 1) return 3; // 3 days
      if (reviewCount === 2) return 7; // 1 week
      if (reviewCount === 3) return 14; // 2 weeks
      if (reviewCount === 4) return 30; // 1 month
      return currentInterval * 2; // Double the interval
    } else {
      return 1; // Review again tomorrow
    }
  }

  // Utility function to shuffle array
  private static shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // Get revision statistics
  static async getRevisionStats(userId: number): Promise<{
    totalFlashcards: number;
    reviewedToday: number;
    dueForReview: number;
    averageScore: number;
    streak: number;
  }> {
    try {
      // This would typically query a flashcards table
      // For now, return mock data
      return {
        totalFlashcards: 50,
        reviewedToday: 5,
        dueForReview: 12,
        averageScore: 85,
        streak: 7
      };
    } catch (error) {
      console.error('Error getting revision stats:', error);
      return {
        totalFlashcards: 0,
        reviewedToday: 0,
        dueForReview: 0,
        averageScore: 0,
        streak: 0
      };
    }
  }
}

