import { PrismaClient } from '@prisma/client';
import { GamificationService } from './gamification';
import axios from 'axios';

const prisma = new PrismaClient();
const API_BASE_URL = 'http://localhost:3000/api';

interface TestResult {
  testName: string;
  passed: boolean;
  message: string;
  details?: any;
}

class DiagnosisSystemTester {
  private testResults: TestResult[] = [];
  private testUserId: number = 0;
  private testCaseId: number = 0;

  async runAllTests(): Promise<void> {
    console.log('🧪 Démarrage des tests du système de diagnostic...\n');

    try {
      await this.setupTestData();
      await this.testCaseCompletionLimit();
      await this.testSuccessfulDiagnosis();
      await this.testFailedDiagnosis();
      await this.testStatisticsUpdate();
      await this.testDuplicateSubmission();
      await this.testGamificationSystem();
      
      this.printResults();
    } catch (error) {
      console.error('❌ Erreur lors des tests:', error);
    } finally {
      await this.cleanup();
    }
  }

  private async setupTestData(): Promise<void> {
    console.log('📋 Configuration des données de test...');
    
    // Créer un utilisateur de test
    const testUser = await prisma.user.upsert({
      where: { email: 'test@diagnosis.com' },
      update: {},
      create: {
        email: 'test@diagnosis.com',
        username: 'testuser',
        password_hash: 'hashedpassword',
        first_name: 'Test',
        last_name: 'User',
        role: 'student'
      }
    });
    this.testUserId = testUser.user_id;

    // Trouver un cas de test
    const testCase = await prisma.case.findFirst({
      where: { validated: true }
    });
    
    if (!testCase) {
      throw new Error('Aucun cas validé trouvé pour les tests');
    }
    this.testCaseId = testCase.case_id;

    console.log(`✅ Utilisateur de test: ${this.testUserId}`);
    console.log(`✅ Cas de test: ${this.testCaseId}\n`);
  }

  private async testCaseCompletionLimit(): Promise<void> {
    console.log('🔒 Test: Limitation à une tentative par cas...');
    
    try {
      // Première soumission
      const response1 = await axios.post(`${API_BASE_URL}/cases/${this.testCaseId}/diagnosis`, {
        userId: this.testUserId,
        diagnosis: 'Test diagnosis',
        questionsAsked: 5,
        timeSpent: 10
      });

      // Deuxième soumission (devrait échouer)
      try {
        await axios.post(`${API_BASE_URL}/cases/${this.testCaseId}/diagnosis`, {
          userId: this.testUserId,
          diagnosis: 'Another test diagnosis',
          questionsAsked: 3,
          timeSpent: 8
        });
        
        this.addResult('Case Completion Limit', false, 'La deuxième soumission aurait dû être rejetée');
      } catch (error: any) {
        if (error.response?.status === 400 && error.response?.data?.error === 'Case already completed') {
          this.addResult('Case Completion Limit', true, 'Limitation correctement appliquée');
        } else {
          this.addResult('Case Completion Limit', false, `Erreur inattendue: ${error.message}`);
        }
      }
    } catch (error: any) {
      this.addResult('Case Completion Limit', false, `Erreur lors du test: ${error.message}`);
    }
  }

  private async testSuccessfulDiagnosis(): Promise<void> {
    console.log('✅ Test: Diagnostic réussi...');
    
    try {
      // Créer un nouvel utilisateur pour ce test
      const user = await prisma.user.create({
        data: {
          email: `success-test-${Date.now()}@test.com`,
          username: `successuser${Date.now()}`,
          password_hash: 'hashedpassword',
          role: 'student'
        }
      });

      const response = await axios.post(`${API_BASE_URL}/cases/${this.testCaseId}/diagnosis`, {
        userId: user.user_id,
        diagnosis: 'Test successful diagnosis',
        questionsAsked: 3,
        timeSpent: 5
      });

      if (response.data.points_earned > 0) {
        this.addResult('Successful Diagnosis', true, 'Points attribués correctement', {
          pointsEarned: response.data.points_earned,
          gamification: response.data.gamification
        });
      } else {
        this.addResult('Successful Diagnosis', false, 'Aucun point attribué pour un diagnostic réussi');
      }

      // Nettoyer
      await prisma.user.delete({ where: { user_id: user.user_id } });
    } catch (error: any) {
      this.addResult('Successful Diagnosis', false, `Erreur: ${error.message}`);
    }
  }

  private async testFailedDiagnosis(): Promise<void> {
    console.log('❌ Test: Diagnostic échoué...');
    
    try {
      // Créer un nouvel utilisateur pour ce test
      const user = await prisma.user.create({
        data: {
          email: `failed-test-${Date.now()}@test.com`,
          username: `faileduser${Date.now()}`,
          password_hash: 'hashedpassword',
          role: 'student'
        }
      });

      const response = await axios.post(`${API_BASE_URL}/cases/${this.testCaseId}/diagnosis`, {
        userId: user.user_id,
        diagnosis: 'Wrong diagnosis that should fail',
        questionsAsked: 10,
        timeSpent: 20
      });

      // Vérifier les statistiques après l'échec
      const stats = await GamificationService.getUserStats(user.user_id);
      
      if (stats.failed_cases === 1 && stats.total_attempts === 1) {
        this.addResult('Failed Diagnosis', true, 'Statistiques d\'échec correctement mises à jour', {
          failedCases: stats.failed_cases,
          totalAttempts: stats.total_attempts,
          successRate: stats.success_rate
        });
      } else {
        this.addResult('Failed Diagnosis', false, 'Statistiques d\'échec non mises à jour correctement', stats);
      }

      // Nettoyer
      await prisma.user.delete({ where: { user_id: user.user_id } });
    } catch (error: any) {
      this.addResult('Failed Diagnosis', false, `Erreur: ${error.message}`);
    }
  }

  private async testStatisticsUpdate(): Promise<void> {
    console.log('📊 Test: Mise à jour des statistiques...');
    
    try {
      // Créer un utilisateur pour tester les statistiques
      const user = await prisma.user.create({
        data: {
          email: `stats-test-${Date.now()}@test.com`,
          username: `statsuser${Date.now()}`,
          password_hash: 'hashedpassword',
          role: 'student'
        }
      });

      // Vérifier les statistiques initiales
      let stats = await GamificationService.getUserStats(user.user_id);
      const initialPoints = stats.total_points;
      const initialLevel = stats.level;

      // Soumettre un diagnostic
      await axios.post(`${API_BASE_URL}/cases/${this.testCaseId}/diagnosis`, {
        userId: user.user_id,
        diagnosis: 'Test diagnosis for stats',
        questionsAsked: 4,
        timeSpent: 6
      });

      // Vérifier les statistiques après
      stats = await GamificationService.getUserStats(user.user_id);
      
      const statsUpdated = 
        stats.total_points > initialPoints &&
        stats.total_attempts === 1 &&
        (stats.completed_cases === 1 || stats.failed_cases === 1);

      if (statsUpdated) {
        this.addResult('Statistics Update', true, 'Statistiques mises à jour correctement', {
          pointsBefore: initialPoints,
          pointsAfter: stats.total_points,
          totalAttempts: stats.total_attempts,
          completedCases: stats.completed_cases,
          failedCases: stats.failed_cases
        });
      } else {
        this.addResult('Statistics Update', false, 'Statistiques non mises à jour', stats);
      }

      // Nettoyer
      await prisma.user.delete({ where: { user_id: user.user_id } });
    } catch (error: any) {
      this.addResult('Statistics Update', false, `Erreur: ${error.message}`);
    }
  }

  private async testDuplicateSubmission(): Promise<void> {
    console.log('🔄 Test: Soumission en double...');
    
    try {
      // Créer un utilisateur pour ce test
      const user = await prisma.user.create({
        data: {
          email: `duplicate-test-${Date.now()}@test.com`,
          username: `duplicateuser${Date.now()}`,
          password_hash: 'hashedpassword',
          role: 'student'
        }
      });

      // Première soumission
      await axios.post(`${API_BASE_URL}/cases/${this.testCaseId}/diagnosis`, {
        userId: user.user_id,
        diagnosis: 'First diagnosis',
        questionsAsked: 3,
        timeSpent: 5
      });

      // Tentative de deuxième soumission
      try {
        await axios.post(`${API_BASE_URL}/cases/${this.testCaseId}/diagnosis`, {
          userId: user.user_id,
          diagnosis: 'Second diagnosis attempt',
          questionsAsked: 2,
          timeSpent: 3
        });
        
        this.addResult('Duplicate Submission', false, 'La deuxième soumission aurait dû être rejetée');
      } catch (error: any) {
        if (error.response?.status === 400) {
          this.addResult('Duplicate Submission', true, 'Soumission en double correctement rejetée');
        } else {
          this.addResult('Duplicate Submission', false, `Erreur inattendue: ${error.message}`);
        }
      }

      // Nettoyer
      await prisma.user.delete({ where: { user_id: user.user_id } });
    } catch (error: any) {
      this.addResult('Duplicate Submission', false, `Erreur: ${error.message}`);
    }
  }

  private async testGamificationSystem(): Promise<void> {
    console.log('🎮 Test: Système de gamification...');
    
    try {
      // Créer un utilisateur pour tester la gamification
      const user = await prisma.user.create({
        data: {
          email: `gamification-test-${Date.now()}@test.com`,
          username: `gamificationuser${Date.now()}`,
          password_hash: 'hashedpassword',
          role: 'student'
        }
      });

      // Vérifier les statistiques initiales
      let stats = await GamificationService.getUserStats(user.user_id);
      const initialBadges = stats.badges_count;
      const initialAchievements = stats.achievements_count;

      // Soumettre un diagnostic
      const response = await axios.post(`${API_BASE_URL}/cases/${this.testCaseId}/diagnosis`, {
        userId: user.user_id,
        diagnosis: 'Gamification test diagnosis',
        questionsAsked: 2,
        timeSpent: 4
      });

      // Vérifier les résultats de gamification
      const gamification = response.data.gamification;
      stats = await GamificationService.getUserStats(user.user_id);

      const gamificationWorking = 
        gamification.pointsEarned > 0 &&
        (stats.badges_count > initialBadges || stats.achievements_count > initialAchievements || 
         gamification.badgesEarned.length > 0 || gamification.achievementsEarned.length > 0);

      if (gamificationWorking) {
        this.addResult('Gamification System', true, 'Système de gamification fonctionnel', {
          pointsEarned: gamification.pointsEarned,
          badgesEarned: gamification.badgesEarned.length,
          achievementsEarned: gamification.achievementsEarned.length,
          levelUp: gamification.levelUp
        });
      } else {
        this.addResult('Gamification System', false, 'Système de gamification ne fonctionne pas correctement', gamification);
      }

      // Nettoyer
      await prisma.user.delete({ where: { user_id: user.user_id } });
    } catch (error: any) {
      this.addResult('Gamification System', false, `Erreur: ${error.message}`);
    }
  }

  private addResult(testName: string, passed: boolean, message: string, details?: any): void {
    this.testResults.push({
      testName,
      passed,
      message,
      details
    });
    
    const status = passed ? '✅' : '❌';
    console.log(`${status} ${testName}: ${message}`);
    if (details) {
      console.log(`   Détails:`, JSON.stringify(details, null, 2));
    }
    console.log('');
  }

  private printResults(): void {
    console.log('📋 RÉSULTATS DES TESTS');
    console.log('='.repeat(50));
    
    const passed = this.testResults.filter(r => r.passed).length;
    const total = this.testResults.length;
    
    console.log(`Tests réussis: ${passed}/${total}`);
    console.log(`Taux de réussite: ${Math.round((passed / total) * 100)}%\n`);
    
    this.testResults.forEach(result => {
      const status = result.passed ? '✅' : '❌';
      console.log(`${status} ${result.testName}`);
      console.log(`   ${result.message}`);
      if (result.details) {
        console.log(`   Détails: ${JSON.stringify(result.details, null, 2)}`);
      }
      console.log('');
    });
    
    if (passed === total) {
      console.log('🎉 Tous les tests sont passés ! Le système de diagnostic fonctionne correctement.');
    } else {
      console.log('⚠️  Certains tests ont échoué. Vérifiez les problèmes ci-dessus.');
    }
  }

  private async cleanup(): Promise<void> {
    console.log('🧹 Nettoyage des données de test...');
    
    try {
      // Supprimer l'utilisateur de test principal
      if (this.testUserId) {
        await prisma.user.delete({ where: { user_id: this.testUserId } });
      }
      
      // Supprimer tous les utilisateurs de test restants
      await prisma.user.deleteMany({
        where: {
          email: {
            contains: '@test.com'
          }
        }
      });
      
      console.log('✅ Nettoyage terminé');
    } catch (error) {
      console.error('❌ Erreur lors du nettoyage:', error);
    } finally {
      await prisma.$disconnect();
    }
  }
}

// Exécuter les tests si le script est appelé directement
if (require.main === module) {
  const tester = new DiagnosisSystemTester();
  tester.runAllTests().catch(console.error);
}

export { DiagnosisSystemTester };
