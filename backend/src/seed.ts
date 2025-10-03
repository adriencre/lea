import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create specialties
  const cardiology = await prisma.specialty.upsert({
    where: { name: 'Cardiologie' },
    update: {},
    create: {
      name: 'Cardiologie',
      description: 'Maladies cardiovasculaires'
    }
  });

  const emergency = await prisma.specialty.upsert({
    where: { name: 'Urgences' },
    update: {},
    create: {
      name: 'Urgences',
      description: 'Médecine d\'urgence'
    }
  });

  const pediatrics = await prisma.specialty.upsert({
    where: { name: 'Pédiatrie' },
    update: {},
    create: {
      name: 'Pédiatrie',
      description: 'Médecine de l\'enfant'
    }
  });

  // Create a sample case
  const case1 = await prisma.case.create({
    data: {
      title: 'Douleur thoracique aiguë',
      age: 62,
      sex: 'Masculin',
      main_symptom: 'Douleur thoracique intense depuis 2 heures',
      symptom_history: 'Le patient décrit une douleur thoracique rétrosternale apparue brutalement il y a 2 heures, alors qu\'il montait des escaliers. La douleur est constante et ne s\'améliore pas au repos.',
      symptom_onset: 'Il y a 2 heures',
      pain_location: 'Rétrosternale, irradiant vers le bras gauche et la mâchoire',
      pain_intensity: 8,
      pain_character: 'Constrictive, en étau, oppressante',
      
      // Vital signs
      blood_pressure_systolic: 145,
      blood_pressure_diastolic: 92,
      heart_rate: 98,
      respiratory_rate: 22,
      temperature_celsius: 37.2,
      spo2_percent: 96,
      
      // Physical exam
      physical_exam_findings: 'Patient anxieux, diaphorétique. Auscultation cardiaque: B1-B2 réguliers, pas de souffle. Auscultation pulmonaire: murmure vésiculaire normal bilatéral.',
      general_appearance: 'Anxieux, diaphorétique, pâle',
      cardiac_exam: 'B1-B2 réguliers, pas de souffle audible, pas de galop',
      pulmonary_exam: 'Murmure vésiculaire normal bilatéral, pas de râles',
      abdominal_exam: 'Souple, indolore, pas de défense',
      neurological_exam: 'Conscience claire, pas de déficit focal',
      skin_exam: 'Pâleur, diaphorèse',
      
      // Lab results
      hemoglobin: 14.2,
      white_blood_cell_count: 11.5,
      platelet_count: 245.0,
      sodium: 138.0,
      potassium: 4.2,
      creatinine: 95.0,
      glucose: 7.8,
      troponin: 2.5, // Elevated!
      
      // Imaging
      chest_xray_findings: 'Silhouette cardiaque normale, pas d\'épanchement pleural, pas d\'infiltrat pulmonaire',
      ecg_findings: 'Rythme sinusal, fréquence 98/min. Sus-décalage du segment ST en D2, D3, aVF (2-3mm). Onde Q en D3.',
      ct_scan_findings: null,
      
      // Diagnosis
      correct_diagnosis: 'Infarctus du myocarde inférieur',
      pathophysiology: 'L\'infarctus du myocarde est causé par l\'occlusion d\'une artère coronaire (probablement la coronaire droite dans ce cas, compte tenu de la localisation inférieure). L\'interruption du flux sanguin entraîne une ischémie myocardique puis une nécrose si la perfusion n\'est pas restaurée rapidement. Les modifications ECG (sus-décalage ST) indiquent une lésion transmurale aiguë.',
      treatment_plan: '1. Appeler le SAMU/SMUR immédiatement\n2. Oxygène si SpO2 < 94%\n3. Aspirine 250-500mg à croquer\n4. Dérivés nitrés sublinguaux (si TA correcte)\n5. Morphine pour la douleur\n6. Transfert urgent en salle de cathétérisme pour angioplastie primaire\n7. Double anti-agrégation plaquettaire\n8. Surveillance continue (scope, TA)',
      key_learning_points: '- L\'IDM inférieur se manifeste par des modifications en D2, D3, aVF\n- La troponine élevée confirme la nécrose myocardique\n- Le temps est critique: "Time is muscle"\n- L\'angioplastie primaire est le traitement de choix dans les 12 premières heures\n- Rechercher systématiquement une extension au VD (modifications en V3R-V4R)',
      
      difficulty: 'medium',
      validated: true,
      specialty_id: cardiology.specialty_id,
      
      antecedents: {
        create: [
          {
            category: 'medical',
            description: 'Hypertension artérielle traitée depuis 5 ans'
          },
          {
            category: 'medical',
            description: 'Diabète de type 2 diagnostiqué il y a 3 ans'
          },
          {
            category: 'surgical',
            description: 'Appendicectomie à l\'âge de 25 ans'
          },
          {
            category: 'medications',
            description: 'Ramipril 5mg/j, Metformine 1000mg x2/j'
          },
          {
            category: 'social',
            description: 'Tabagisme actif: 20 paquets-années'
          },
          {
            category: 'allergies',
            description: 'Aucune allergie connue'
          }
        ]
      },
      
      questions: {
        create: [
          {
            text: 'Quel est le diagnostic le plus probable ?',
            explanation: 'La combinaison de douleur thoracique typique, facteurs de risque cardiovasculaires, modifications ECG (sus-ST en territoire inférieur) et troponine élevée est hautement évocatrice d\'un IDM inférieur.',
            order: 1,
            options: {
              create: [
                {
                  text: 'Infarctus du myocarde inférieur',
                  is_correct: true,
                  explanation: 'Correct! Le sus-décalage ST en D2, D3, aVF avec troponine élevée signe un IDM inférieur.'
                },
                {
                  text: 'Péricardite aiguë',
                  is_correct: false,
                  explanation: 'La péricardite donne un sus-ST diffus concave vers le haut, pas focal en territoire inférieur.'
                },
                {
                  text: 'Embolie pulmonaire',
                  is_correct: false,
                  explanation: 'L\'EP se manifeste plutôt par dyspnée et douleur pleurale, rarement par un sus-ST focal.'
                },
                {
                  text: 'Dissection aortique',
                  is_correct: false,
                  explanation: 'La dissection donne une douleur migratrice déchirante, souvent avec asymétrie tensionnelle.'
                }
              ]
            }
          },
          {
            text: 'Quelle est la prise en charge immédiate prioritaire ?',
            explanation: 'Dans un IDM avec sus-ST, la reperfusion rapide (angioplastie primaire) est la priorité absolue pour limiter la nécrose myocardique.',
            order: 2,
            options: {
              create: [
                {
                  text: 'Angioplastie coronaire primaire en urgence',
                  is_correct: true,
                  explanation: 'Correct! La reperfusion rapide (< 90 min) est l\'objectif thérapeutique principal.'
                },
                {
                  text: 'Thrombolyse intraveineuse',
                  is_correct: false,
                  explanation: 'La thrombolyse est une alternative si l\'angioplastie n\'est pas disponible rapidement.'
                },
                {
                  text: 'Surveillance en USIC sans intervention',
                  is_correct: false,
                  explanation: 'La surveillance seule n\'est pas suffisante; la reperfusion est nécessaire.'
                },
                {
                  text: 'Pontage coronaire en urgence',
                  is_correct: false,
                  explanation: 'Le pontage n\'est pas la stratégie de première intention dans l\'IDM aigu.'
                }
              ]
            }
          }
        ]
      }
    }
  });

  // Create the asthma pediatric case
  const asthmaCase = await prisma.case.create({
    data: {
      title: 'Crise d\'asthme chez l\'enfant',
      age: 3,
      sex: 'Masculin',
      main_symptom: 'Gêne respiratoire sifflante',
      symptom_history: 'Thomas, 3 ans, présente une gêne respiratoire sifflante. Il est accompagné de sa maman aux urgences pédiatriques. Première crise d\'asthme diagnostiquée.',
      symptom_onset: 'Depuis ce matin',
      pain_location: 'Thoracique (gêne respiratoire)',
      pain_intensity: null,
      pain_character: 'Sifflante, oppressante',
      
      // Vital signs
      blood_pressure_systolic: null,
      blood_pressure_diastolic: null,
      heart_rate: 152,
      respiratory_rate: 47,
      temperature_celsius: 38.6,
      spo2_percent: 93,
      
      // Pediatric measurements
      weight_kg: 15.0,
      height_cm: 96.0,
      head_circumference_cm: 49.2,
      
      // Physical exam
      physical_exam_findings: 'Balancement thoraco-abdominal, tirage intercostal, difficultés pour parler. Auscultation: sibilances bilatérales.',
      general_appearance: 'En détresse respiratoire, anxieux',
      cardiac_exam: 'Tachycardie à 152 bpm, rythme régulier',
      pulmonary_exam: 'Sibilances bilatérales, balancement thoraco-abdominal, tirage intercostal',
      abdominal_exam: 'Normal',
      neurological_exam: 'Conscient, orienté, mais difficultés pour parler',
      skin_exam: 'Pas de cyanose, légère pâleur',
      
      // Lab results
      hemoglobin: null,
      white_blood_cell_count: null,
      platelet_count: null,
      sodium: null,
      potassium: null,
      creatinine: null,
      glucose: null,
      troponin: null,
      
      // Imaging results
      chest_xray_findings: 'Foyer infectieux au niveau du poumon gauche (radio à 11h30)',
      ecg_findings: 'Tachycardie sinusale, pas d\'autre anomalie',
      ct_scan_findings: null,
      
      // Expected diagnosis and management
      correct_diagnosis: 'Crise d\'asthme avec surinfection pulmonaire',
      pathophysiology: 'L\'asthme est une maladie chronique caractérisée par une inflammation permanente des voies aériennes et d\'une hyperréactivité bronchique entraînant un bronchospasme. Cette inflammation provoque des épisodes récidivants de sifflements, de dyspnée, d\'oppression thoracique et de toux.',
      treatment_plan: '1) Solupred® (Prednisolone) 2mg/kg PO 1x/jour - 2) Ventoline® 2,5mg en aérosol toutes les 20min x3 puis toutes les 3h - 3) Josacine® PO 1 dose/poids matin et soir - 4) Paracétamol sirop si fièvre/douleur - 5) O2 si SpO2 < 92% (sommeil) ou < 94% (éveil) - 6) Monitorage cardiaque et SpO2 continu',
      key_learning_points: '1) Reconnaître les signes de gravité d\'une crise d\'asthme - 2) Calculer les doses pédiatriques - 3) Éducation thérapeutique à l\'asthme - 4) Surveillance des paramètres vitaux - 5) Gestion de l\'anxiété de l\'enfant et de la famille',
      
      // Metadata
      difficulty: 'medium',
      validated: true,
      specialty_id: pediatrics.specialty_id,
      
      // Antecedents
      antecedents: {
        create: [
          {
            category: 'medical',
            description: 'Première crise d\'asthme diagnostiquée'
          },
          {
            category: 'family',
            description: 'Antécédents familiaux d\'asthme (maman)'
          },
          {
            category: 'allergies',
            description: 'Allergie aux acariens suspectée'
          },
          {
            category: 'social',
            description: 'Exposition passive au tabac (papa fumeur)'
          }
        ]
      }
    }
  });

  // Create a test user
  const testUser = await prisma.user.upsert({
    where: { email: 'student@test.com' },
    update: {},
    create: {
      email: 'student@test.com',
      username: 'student',
      password_hash: 'password123', // In production, hash this!
      first_name: 'Étudiant',
      last_name: 'Test',
      role: 'student'
    }
  });

  console.log('✅ Seed completed!');
  console.log(`Created specialties: ${cardiology.name}, ${emergency.name}, ${pediatrics.name}`);
  console.log(`Created cases: ${case1.title}, ${asthmaCase.title}`);
  console.log(`Created user: ${testUser.email}`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

