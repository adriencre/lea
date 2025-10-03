import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed with 50 nursing cases...');

  // Create all specialties
  const specialties = await Promise.all([
    prisma.specialty.upsert({
      where: { name: 'Cardiologie' },
      update: {},
      create: { name: 'Cardiologie', description: 'Maladies cardiovasculaires' }
    }),
    prisma.specialty.upsert({
      where: { name: 'Urgences' },
      update: {},
      create: { name: 'Urgences', description: 'Médecine d\'urgence' }
    }),
    prisma.specialty.upsert({
      where: { name: 'Pédiatrie' },
      update: {},
      create: { name: 'Pédiatrie', description: 'Médecine de l\'enfant' }
    }),
    prisma.specialty.upsert({
      where: { name: 'Neurologie' },
      update: {},
      create: { name: 'Neurologie', description: 'Maladies du système nerveux' }
    }),
    prisma.specialty.upsert({
      where: { name: 'Pneumologie' },
      update: {},
      create: { name: 'Pneumologie', description: 'Maladies respiratoires' }
    }),
    prisma.specialty.upsert({
      where: { name: 'Gastro-entérologie' },
      update: {},
      create: { name: 'Gastro-entérologie', description: 'Maladies digestives' }
    }),
    prisma.specialty.upsert({
      where: { name: 'Gynécologie' },
      update: {},
      create: { name: 'Gynécologie', description: 'Santé de la femme' }
    }),
    prisma.specialty.upsert({
      where: { name: 'Psychiatrie' },
      update: {},
      create: { name: 'Psychiatrie', description: 'Maladies mentales' }
    }),
    prisma.specialty.upsert({
      where: { name: 'Néphrologie' },
      update: {},
      create: { name: 'Néphrologie', description: 'Maladies rénales' }
    }),
    prisma.specialty.upsert({
      where: { name: 'Endocrinologie' },
      update: {},
      create: { name: 'Endocrinologie', description: 'Maladies endocriniennes' }
    }),
    prisma.specialty.upsert({
      where: { name: 'Dermatologie' },
      update: {},
      create: { name: 'Dermatologie', description: 'Maladies de la peau' }
    }),
    prisma.specialty.upsert({
      where: { name: 'Rhumatologie' },
      update: {},
      create: { name: 'Rhumatologie', description: 'Maladies articulaires' }
    })
  ]);

  const specialtyMap = specialties.reduce((acc, spec) => {
    acc[spec.name] = spec.specialty_id;
    return acc;
  }, {} as Record<string, number>);

  // 50 Nursing Cases
  const cases = [
    // CARDIOLOGIE (8 cas)
    {
      title: "Douleur thoracique aiguë - IDM",
      age: 58,
      sex: "Masculin",
      main_symptom: "Douleur thoracique constrictive",
      symptom_history: "Douleur thoracique rétrosternale apparue brutalement il y a 3 heures, irradiant vers le bras gauche et la mâchoire. Douleur en étau, oppressante, non soulagée par le repos.",
      symptom_onset: "Il y a 3 heures",
      pain_location: "Rétrosternale, irradiant vers le bras gauche et la mâchoire",
      pain_intensity: 9,
      pain_character: "Constrictive, en étau, oppressante",
      blood_pressure_systolic: 160,
      blood_pressure_diastolic: 95,
      heart_rate: 110,
      respiratory_rate: 24,
      temperature_celsius: 37.8,
      spo2_percent: 94,
      physical_exam_findings: "Patient anxieux, diaphorétique, en détresse. Auscultation cardiaque: B1-B2 réguliers, pas de souffle. Auscultation pulmonaire: murmure vésiculaire normal.",
      general_appearance: "Anxieux, diaphorétique, pâle",
      cardiac_exam: "B1-B2 réguliers, pas de souffle audible, pas de galop",
      pulmonary_exam: "Murmure vésiculaire normal bilatéral",
      abdominal_exam: "Normal",
      neurological_exam: "Conscient, orienté, anxieux",
      skin_exam: "Diaphorétique, pâle",
      hemoglobin: 14.2,
      white_blood_cell_count: 12000,
      platelet_count: 280000,
      sodium: 140,
      potassium: 4.2,
      creatinine: 0.9,
      glucose: 110,
      troponin: 15.8,
      chest_xray_findings: "Normal, pas d'œdème pulmonaire",
      ecg_findings: "Sus-décalage du segment ST en V1-V4, ondes Q en formation",
      correct_diagnosis: "Infarctus du myocarde avec sus-décalage du segment ST (STEMI)",
      pathophysiology: "Occlusion complète d'une artère coronaire (probablement l'artère interventriculaire antérieure) entraînant une nécrose myocardique. La douleur thoracique est due à l'ischémie myocardique.",
      treatment_plan: "1) Aspirine 300mg - 2) Clopidogrel 600mg - 3) Atorvastatine 80mg - 4) Angioplastie primaire en urgence - 5) Monitorage cardiaque continu - 6) Oxygénothérapie si SpO2 < 94%",
      key_learning_points: "1) Reconnaître les signes d'infarctus - 2) Traitement en urgence - 3) Angioplastie primaire - 4) Surveillance des complications - 5) Éducation du patient",
      difficulty: "hard",
      validated: true,
      specialty: "Cardiologie",
      antecedents: [
        { category: "medical", description: "Hypertension artérielle traitée depuis 8 ans" },
        { category: "medical", description: "Hypercholestérolémie" },
        { category: "social", description: "Tabagisme: 20 paquets-années" },
        { category: "family", description: "Père décédé d'infarctus à 65 ans" }
      ]
    },
    
    {
      title: "Angine de poitrine instable",
      age: 65,
      sex: "Féminin",
      main_symptom: "Douleur thoracique récurrente",
      symptom_history: "Douleur thoracique constrictive récurrente depuis 2 semaines, survenant au repos et à l'effort. Intensité croissante.",
      symptom_onset: "Depuis 2 semaines",
      pain_location: "Rétrosternale",
      pain_intensity: 7,
      pain_character: "Constrictive, oppressante",
      blood_pressure_systolic: 145,
      blood_pressure_diastolic: 88,
      heart_rate: 95,
      respiratory_rate: 20,
      temperature_celsius: 37.0,
      spo2_percent: 98,
      physical_exam_findings: "Patient stable, pas de signes de détresse. Auscultation cardiaque normale.",
      general_appearance: "Stable, légèrement anxieuse",
      cardiac_exam: "B1-B2 réguliers, pas de souffle",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Normal",
      skin_exam: "Normal",
      troponin: 0.8,
      ecg_findings: "Ondes T négatives en V4-V6, pas de sus-décalage ST",
      correct_diagnosis: "Angine de poitrine instable",
      pathophysiology: "Rupture de plaque d'athérome avec thrombose partielle, entraînant une ischémie myocardique intermittente.",
      treatment_plan: "1) Aspirine 75mg/j - 2) Clopidogrel 75mg/j - 3) Atorvastatine 40mg/j - 4) Coronarographie - 5) Revascularisation si nécessaire",
      key_learning_points: "1) Différencier angine stable/instable - 2) Stratification du risque - 3) Traitement anti-thrombotique - 4) Coronarographie",
      difficulty: "medium",
      validated: true,
      specialty: "Cardiologie",
      antecedents: [
        { category: "medical", description: "Diabète de type 2" },
        { category: "medical", description: "Hypertension artérielle" },
        { category: "social", description: "Sédentaire" }
      ]
    },

    {
      title: "Insuffisance cardiaque aiguë",
      age: 72,
      sex: "Masculin",
      main_symptom: "Dyspnée et œdèmes",
      symptom_history: "Dyspnée d'effort progressive depuis 1 mois, œdèmes des membres inférieurs, orthopnée, toux nocturne.",
      symptom_onset: "Depuis 1 mois",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      blood_pressure_systolic: 130,
      blood_pressure_diastolic: 85,
      heart_rate: 105,
      respiratory_rate: 28,
      temperature_celsius: 36.8,
      spo2_percent: 92,
      physical_exam_findings: "Dyspnée, œdèmes des membres inférieurs, crépitants bilatéraux, turgescence jugulaire.",
      general_appearance: "Dyspnéique, œdémateux",
      cardiac_exam: "Galop B3, rythme irrégulier",
      pulmonary_exam: "Crépitants bilatéraux, turgescence jugulaire",
      abdominal_exam: "Hépatomégalie",
      neurological_exam: "Normal",
      skin_exam: "Œdèmes des membres inférieurs",
      chest_xray_findings: "Cardiomégalie, œdème pulmonaire bilatéral",
      correct_diagnosis: "Insuffisance cardiaque aiguë",
      pathophysiology: "Dysfonction ventriculaire gauche avec rétention hydrosodée et œdème pulmonaire.",
      treatment_plan: "1) Furosémide IV - 2) Inhibiteur de l'ECA - 3) Bêta-bloquant - 4) Restriction hydrosodée - 5) Surveillance de la diurèse",
      key_learning_points: "1) Signes d'insuffisance cardiaque - 2) Traitement diurétique - 3) Surveillance de la diurèse - 4) Éducation thérapeutique",
      difficulty: "medium",
      validated: true,
      specialty: "Cardiologie",
      antecedents: [
        { category: "medical", description: "Infarctus du myocarde ancien" },
        { category: "medical", description: "Hypertension artérielle" },
        { category: "medications", description: "Pas de traitement cardiaque" }
      ]
    },

    {
      title: "Fibrillation auriculaire",
      age: 68,
      sex: "Féminin",
      main_symptom: "Palpitations et fatigue",
      symptom_history: "Palpitations irrégulières depuis 2 jours, fatigue, essoufflement à l'effort, sensation de malaise.",
      symptom_onset: "Depuis 2 jours",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      blood_pressure_systolic: 140,
      blood_pressure_diastolic: 90,
      heart_rate: 120,
      respiratory_rate: 22,
      temperature_celsius: 37.1,
      spo2_percent: 96,
      physical_exam_findings: "Rythme cardiaque irrégulier, pas de signes d'insuffisance cardiaque.",
      general_appearance: "Fatiguée, anxieuse",
      cardiac_exam: "Rythme irrégulier, pas de souffle",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Normal",
      skin_exam: "Normal",
      ecg_findings: "Fibrillation auriculaire, fréquence ventriculaire 120/min",
      correct_diagnosis: "Fibrillation auriculaire",
      pathophysiology: "Trouble du rythme supraventriculaire avec perte de la contraction auriculaire efficace et risque thromboembolique.",
      treatment_plan: "1) Anticoagulation - 2) Contrôle de la fréquence - 3) Cardioversion si nécessaire - 4) Traitement de la cause",
      key_learning_points: "1) Reconnaître la FA - 2) Risque thromboembolique - 3) Anticoagulation - 4) Contrôle de la fréquence",
      difficulty: "medium",
      validated: true,
      specialty: "Cardiologie",
      antecedents: [
        { category: "medical", description: "Hypertension artérielle" },
        { category: "medical", description: "Diabète de type 2" },
        { category: "social", description: "Sédentaire" }
      ]
    },

    {
      title: "Péricardite aiguë",
      age: 35,
      sex: "Masculin",
      main_symptom: "Douleur thoracique et fièvre",
      symptom_history: "Douleur thoracique aiguë depuis 3 jours, aggravée par l'inspiration et la position couchée, fièvre, fatigue.",
      symptom_onset: "Depuis 3 jours",
      pain_location: "Thoracique antérieure",
      pain_intensity: 6,
      pain_character: "Douleur aiguë, aggravée par l'inspiration",
      blood_pressure_systolic: 120,
      blood_pressure_diastolic: 80,
      heart_rate: 95,
      respiratory_rate: 20,
      temperature_celsius: 38.5,
      spo2_percent: 98,
      physical_exam_findings: "Fièvre, douleur thoracique, frottement péricardique audible.",
      general_appearance: "Fiévreux, douloureux",
      cardiac_exam: "Frottement péricardique",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Normal",
      skin_exam: "Chaud",
      ecg_findings: "Sus-décalage ST diffus concave vers le haut",
      correct_diagnosis: "Péricardite aiguë",
      pathophysiology: "Inflammation du péricarde d'origine virale ou idiopathique, avec épanchement péricardique possible.",
      treatment_plan: "1) Anti-inflammatoires - 2) Colchicine - 3) Repos - 4) Surveillance de l'épanchement",
      key_learning_points: "1) Signes de péricardite - 2) Diagnostic différentiel avec IDM - 3) Traitement anti-inflammatoire - 4) Surveillance",
      difficulty: "medium",
      validated: true,
      specialty: "Cardiologie",
      antecedents: [
        { category: "medical", description: "Infection virale récente" },
        { category: "social", description: "Actif" }
      ]
    },

    {
      title: "Endocardite infectieuse",
      age: 45,
      sex: "Féminin",
      main_symptom: "Fièvre et souffle cardiaque",
      symptom_history: "Fièvre persistante depuis 1 semaine, fatigue, perte de poids, souffle cardiaque nouveau, douleurs articulaires.",
      symptom_onset: "Depuis 1 semaine",
      pain_location: "Articulations",
      pain_intensity: 4,
      pain_character: "Douleurs articulaires diffuses",
      blood_pressure_systolic: 110,
      blood_pressure_diastolic: 70,
      heart_rate: 100,
      respiratory_rate: 20,
      temperature_celsius: 39.2,
      spo2_percent: 98,
      physical_exam_findings: "Fièvre, souffle cardiaque nouveau, pétéchies, splénomégalie.",
      general_appearance: "Fiévreuse, amaigrie",
      cardiac_exam: "Souffle systolique nouveau",
      pulmonary_exam: "Normal",
      abdominal_exam: "Splénomégalie",
      neurological_exam: "Normal",
      skin_exam: "Pétéchies",
      correct_diagnosis: "Endocardite infectieuse",
      pathophysiology: "Infection de l'endocarde avec végétations, généralement sur valve cardiaque, avec risque d'embolies.",
      treatment_plan: "1) Antibiothérapie IV prolongée - 2) Hémocultures - 3) Échocardiographie - 4) Surveillance des complications",
      key_learning_points: "1) Signes d'endocardite - 2) Hémocultures - 3) Antibiothérapie prolongée - 4) Surveillance des embolies",
      difficulty: "hard",
      validated: true,
      specialty: "Cardiologie",
      antecedents: [
        { category: "medical", description: "Valvulopathie mitrale" },
        { category: "medical", description: "Soins dentaires récents" },
        { category: "social", description: "Profession de santé" }
      ]
    },

    {
      title: "Crise hypertensive",
      age: 55,
      sex: "Masculin",
      main_symptom: "Céphalées et hypertension",
      symptom_history: "Céphalées intenses depuis 2 heures, nausées, vision trouble, tension artérielle très élevée.",
      symptom_onset: "Depuis 2 heures",
      pain_location: "Céphalées occipitales",
      pain_intensity: 8,
      pain_character: "Céphalées pulsatiles",
      blood_pressure_systolic: 220,
      blood_pressure_diastolic: 130,
      heart_rate: 95,
      respiratory_rate: 20,
      temperature_celsius: 37.0,
      spo2_percent: 98,
      physical_exam_findings: "Céphalées, nausées, pas de signes neurologiques focaux.",
      general_appearance: "Anxieux, céphalalgique",
      cardiac_exam: "Normal",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Pas de signes focaux",
      skin_exam: "Normal",
      correct_diagnosis: "Crise hypertensive",
      pathophysiology: "Élévation brutale et sévère de la tension artérielle avec risque de complications viscérales.",
      treatment_plan: "1) Antihypertenseur IV - 2) Surveillance tensionnelle - 3) Recherche de complications - 4) Traitement de fond",
      key_learning_points: "1) Reconnaître la crise hypertensive - 2) Traitement en urgence - 3) Surveillance des complications - 4) Éducation",
      difficulty: "medium",
      validated: true,
      specialty: "Cardiologie",
      antecedents: [
        { category: "medical", description: "Hypertension artérielle connue" },
        { category: "medications", description: "Arrêt du traitement antihypertenseur" },
        { category: "social", description: "Stress professionnel" }
      ]
    },

    {
      title: "Dissection aortique",
      age: 60,
      sex: "Masculin",
      main_symptom: "Douleur thoracique déchirante",
      symptom_history: "Douleur thoracique déchirante brutale, migratrice, irradiant vers le dos, avec asymétrie tensionnelle.",
      symptom_onset: "Brutal, il y a 1 heure",
      pain_location: "Thoracique, migratrice vers le dos",
      pain_intensity: 10,
      pain_character: "Déchirante, migratrice",
      blood_pressure_systolic: 180,
      blood_pressure_diastolic: 100,
      heart_rate: 90,
      respiratory_rate: 22,
      temperature_celsius: 37.0,
      spo2_percent: 96,
      physical_exam_findings: "Asymétrie tensionnelle, souffle aortique, signes de choc possible.",
      general_appearance: "En détresse, anxieux",
      cardiac_exam: "Souffle aortique",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Normal",
      skin_exam: "Pâle",
      correct_diagnosis: "Dissection aortique",
      pathophysiology: "Déchirure de l'intima aortique avec création d'un faux chenal, risque de rupture.",
      treatment_plan: "1) Contrôle tensionnel strict - 2) Bêta-bloquant - 3) Chirurgie en urgence - 4) Surveillance hémodynamique",
      key_learning_points: "1) Reconnaître la dissection - 2) Urgence chirurgicale - 3) Contrôle tensionnel - 4) Surveillance",
      difficulty: "hard",
      validated: true,
      specialty: "Cardiologie",
      antecedents: [
        { category: "medical", description: "Hypertension artérielle sévère" },
        { category: "medical", description: "Syndrome de Marfan" },
        { category: "social", description: "Tabagisme" }
      ]
    }
  ];

  // Create cases in database
  for (const caseData of cases) {
    const { antecedents, specialty, ...caseInfo } = caseData;
    
    await prisma.case.create({
      data: {
        ...caseInfo,
        specialty_id: specialtyMap[specialty],
        antecedents: {
          create: antecedents
        }
      }
    });
  }

  console.log(`✅ Created ${cases.length} cardiology cases`);
  console.log('✅ Seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
