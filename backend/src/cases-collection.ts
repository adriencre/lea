// Collection complète de cas cliniques organisés par spécialités
export const CASES_COLLECTION = {
  // CARDIOLOGIE
  cardiology: [
    {
      title: "Douleur thoracique aiguë",
      age: 58,
      sex: "Masculin",
      main_symptom: "Douleur thoracique constrictive",
      symptom_history: "Douleur thoracique rétrosternale apparue brutalement il y a 3 heures, irradiant vers le bras gauche et la mâchoire. Douleur en étau, oppressante, non soulagée par le repos.",
      symptom_onset: "Il y a 3 heures",
      pain_location: "Rétrosternale, irradiant vers le bras gauche et la mâchoire",
      pain_intensity: 9,
      pain_character: "Constrictive, en étau, oppressante",
      
      // Vital signs
      blood_pressure_systolic: 160,
      blood_pressure_diastolic: 95,
      heart_rate: 110,
      respiratory_rate: 24,
      temperature_celsius: 37.8,
      spo2_percent: 94,
      
      // Physical exam
      physical_exam_findings: "Patient anxieux, diaphorétique, en détresse. Auscultation cardiaque: B1-B2 réguliers, pas de souffle. Auscultation pulmonaire: murmure vésiculaire normal.",
      general_appearance: "Anxieux, diaphorétique, pâle",
      cardiac_exam: "B1-B2 réguliers, pas de souffle audible, pas de galop",
      pulmonary_exam: "Murmure vésiculaire normal bilatéral",
      abdominal_exam: "Normal",
      neurological_exam: "Conscient, orienté, anxieux",
      skin_exam: "Diaphorétique, pâle",
      
      // Lab results
      hemoglobin: 14.2,
      white_blood_cell_count: 12000,
      platelet_count: 280000,
      sodium: 140,
      potassium: 4.2,
      creatinine: 0.9,
      glucose: 110,
      troponin: 15.8,
      
      // Imaging results
      chest_xray_findings: "Normal, pas d'œdème pulmonaire",
      ecg_findings: "Sus-décalage du segment ST en V1-V4, ondes Q en formation",
      ct_scan_findings: null,
      
      // Expected diagnosis and management
      correct_diagnosis: "Infarctus du myocarde avec sus-décalage du segment ST (STEMI)",
      pathophysiology: "Occlusion complète d'une artère coronaire (probablement l'artère interventriculaire antérieure) entraînant une nécrose myocardique. La douleur thoracique est due à l'ischémie myocardique.",
      treatment_plan: "1) Aspirine 300mg - 2) Clopidogrel 600mg - 3) Atorvastatine 80mg - 4) Angioplastie primaire en urgence - 5) Monitorage cardiaque continu - 6) Oxygénothérapie si SpO2 < 94%",
      key_learning_points: "1) Reconnaître les signes d'infarctus - 2) Traitement en urgence - 3) Angioplastie primaire - 4) Surveillance des complications - 5) Éducation du patient",
      
      difficulty: "hard",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Hypertension artérielle traitée depuis 8 ans" },
        { category: "medical", description: "Hypercholestérolémie" },
        { category: "social", description: "Tabagisme: 20 paquets-années" },
        { category: "family", description: "Père décédé d'infarctus à 65 ans" }
      ]
    },
    
    {
      title: "Douleur thoracique récurrente",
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
      
      antecedents: [
        { category: "medical", description: "Diabète de type 2" },
        { category: "medical", description: "Hypertension artérielle" },
        { category: "social", description: "Sédentaire" }
      ]
    }
  ],

  // PÉDIATRIE
  pediatrics: [
    {
      title: "Gêne respiratoire chez le nourrisson",
      age: 8, // mois
      sex: "Masculin",
      main_symptom: "Toux et gêne respiratoire",
      symptom_history: "Toux sèche depuis 3 jours, gêne respiratoire progressive, difficultés alimentaires.",
      symptom_onset: "Depuis 3 jours",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      // Pediatric measurements
      weight_kg: 8.5,
      height_cm: 72,
      head_circumference_cm: 45.2,
      
      heart_rate: 140,
      respiratory_rate: 55,
      temperature_celsius: 38.2,
      spo2_percent: 92,
      
      physical_exam_findings: "Tirage intercostal, balancement thoraco-abdominal, sibilances bilatérales, crépitants fins.",
      general_appearance: "En détresse respiratoire modérée",
      cardiac_exam: "Tachycardie, rythme régulier",
      pulmonary_exam: "Sibilances bilatérales, crépitants fins, tirage intercostal",
      abdominal_exam: "Normal",
      neurological_exam: "Conscient, irritable",
      skin_exam: "Légère cyanose périphérique",
      
      correct_diagnosis: "Bronchiolite aiguë à VRS",
      pathophysiology: "Infection virale des bronchioles entraînant une inflammation, un œdème et une hypersécrétion, causant une obstruction des voies aériennes distales.",
      treatment_plan: "1) Kinésithérapie respiratoire - 2) Lavage de nez - 3) Fractionnement des repas - 4) Oxygénothérapie si SpO2 < 92% - 5) Surveillance rapprochée",
      key_learning_points: "1) Reconnaître les signes de gravité - 2) Kinésithérapie respiratoire - 3) Surveillance nutritionnelle - 4) Prévention de la transmission",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Né à terme, pas de pathologie néonatale" },
        { category: "family", description: "Fratrie avec rhume" },
        { category: "social", description: "Crèche" }
      ]
    },
    
    {
      title: "Diarrhée et vomissements chez l'enfant",
      age: 2,
      sex: "Féminin",
      main_symptom: "Diarrhée et vomissements",
      symptom_history: "Diarrhée liquide depuis 24h, vomissements, refus alimentaire, léthargie.",
      symptom_onset: "Depuis 24h",
      pain_location: "Abdominale",
      pain_intensity: 5,
      pain_character: "Crampes abdominales",
      
      weight_kg: 12.5,
      height_cm: 88,
      head_circumference_cm: 48.5,
      
      heart_rate: 130,
      respiratory_rate: 28,
      temperature_celsius: 37.5,
      spo2_percent: 98,
      
      physical_exam_findings: "Signes de déshydratation modérée: pli cutané, yeux creux, muqueuses sèches.",
      general_appearance: "Léthargique, signes de déshydratation",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Normal",
      abdominal_exam: "Abdomen souple, borborygmes augmentés",
      neurological_exam: "Léthargique mais réactive",
      skin_exam: "Pli cutané, yeux creux",
      
      sodium: 135,
      potassium: 3.8,
      creatinine: 0.4,
      
      correct_diagnosis: "Gastro-entérite aiguë avec déshydratation modérée",
      pathophysiology: "Infection virale (rotavirus probable) entraînant une entérite avec perte hydro-électrolytique et déshydratation.",
      treatment_plan: "1) Réhydratation orale avec SRO - 2) Réintroduction alimentaire progressive - 3) Surveillance des signes de déshydratation - 4) Éviter les antidiarrhéiques",
      key_learning_points: "1) Évaluer la déshydratation - 2) Réhydratation orale - 3) Surveillance des signes de gravité - 4) Prévention de la transmission",
      
      difficulty: "easy",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Vaccination à jour" },
        { category: "social", description: "Crèche" }
      ]
    }
  ],

  // URGENCES
  emergency: [
    {
      title: "Perte de connaissance après chute",
      age: 25,
      sex: "Masculin",
      main_symptom: "Perte de connaissance après chute",
      symptom_history: "Chute de vélo, perte de connaissance initiale de 2 minutes, amnésie post-traumatique, céphalées, nausées.",
      symptom_onset: "Il y a 1 heure",
      pain_location: "Céphalées diffuses",
      pain_intensity: 7,
      pain_character: "Pulsatile, aggravée par la lumière",
      
      blood_pressure_systolic: 130,
      blood_pressure_diastolic: 80,
      heart_rate: 85,
      respiratory_rate: 18,
      temperature_celsius: 36.8,
      spo2_percent: 99,
      
      physical_exam_findings: "Score de Glasgow 14/15, pas de signes neurologiques focaux, hématome frontal.",
      general_appearance: "Conscient, orienté, légèrement confus",
      cardiac_exam: "Normal",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Glasgow 14/15, pas de signes focaux, réflexes normaux",
      skin_exam: "Hématome frontal, pas d'écoulement",
      
      ct_scan_findings: "Pas d'hématome intracrânien, pas de fracture",
      
      correct_diagnosis: "Traumatisme crânien léger (commotion cérébrale)",
      pathophysiology: "Traumatisme crânien fermé avec commotion cérébrale, amnésie post-traumatique, sans lésion intracrânienne visible.",
      treatment_plan: "1) Surveillance neurologique rapprochée - 2) Repos - 3) Éviter les activités à risque - 4) Consultation spécialisée si aggravation",
      key_learning_points: "1) Score de Glasgow - 2) Signes de gravité - 3) Surveillance neurologique - 4) Règles de retour au sport",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "social", description: "Pratique du vélo" },
        { category: "medical", description: "Pas d'antécédent de traumatisme crânien" }
      ]
    },
    
    {
      title: "Somnolence et confusion",
      age: 35,
      sex: "Féminin",
      main_symptom: "Somnolence et confusion",
      symptom_history: "Prise volontaire de 20 comprimés de paracétamol il y a 2 heures, somnolence, nausées, douleurs abdominales.",
      symptom_onset: "Il y a 2 heures",
      pain_location: "Épigastrique",
      pain_intensity: 6,
      pain_character: "Brûlure épigastrique",
      
      blood_pressure_systolic: 100,
      blood_pressure_diastolic: 60,
      heart_rate: 110,
      respiratory_rate: 22,
      temperature_celsius: 36.5,
      spo2_percent: 97,
      
      physical_exam_findings: "Somnolence, confusion, douleur épigastrique, pas de signes de choc.",
      general_appearance: "Somnolente, confuse",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Normal",
      abdominal_exam: "Douleur épigastrique, pas de défense",
      neurological_exam: "Somnolence, confusion, Glasgow 13/15",
      skin_exam: "Pâle",
      
      sodium: 138,
      potassium: 4.0,
      creatinine: 0.8,
      glucose: 95,
      
      correct_diagnosis: "Intoxication au paracétamol avec hépatotoxicité potentielle",
      pathophysiology: "Surdosage de paracétamol dépassant la capacité de détoxification hépatique, risque d'hépatite toxique et d'insuffisance hépatique.",
      treatment_plan: "1) N-acétylcystéine IV - 2) Lavage gastrique si < 1h - 3) Charbon activé - 4) Surveillance hépatique - 5) Dosage paracétamolémie",
      key_learning_points: "1) Toxicité du paracétamol - 2) Antidote N-acétylcystéine - 3) Surveillance hépatique - 4) Prise en charge psychiatrique",
      
      difficulty: "hard",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Dépression traitée" },
        { category: "medications", description: "Paroxétine 20mg/j" },
        { category: "social", description: "Contexte de crise personnelle" }
      ]
    }
  ],

  // NEUROLOGIE
  neurology: [
    {
      title: "Hémiplégie droite brutale",
      age: 70,
      sex: "Masculin",
      main_symptom: "Hémiplégie droite brutale",
      symptom_history: "Apparition brutale d'une hémiplégie droite, aphasie, déviation de la bouche il y a 2 heures.",
      symptom_onset: "Il y a 2 heures",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      blood_pressure_systolic: 180,
      blood_pressure_diastolic: 100,
      heart_rate: 90,
      respiratory_rate: 20,
      temperature_celsius: 37.2,
      spo2_percent: 96,
      
      physical_exam_findings: "Hémiplégie droite, aphasie de Broca, déviation de la bouche, pas de signes méningés.",
      general_appearance: "Conscient, aphasique",
      cardiac_exam: "Rythme irrégulier (FA)",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Hémiplégie droite, aphasie, réflexes vifs à droite, Babinski positif",
      skin_exam: "Normal",
      
      ct_scan_findings: "Pas d'hémorragie, hypodensité temporo-pariétale gauche",
      
      correct_diagnosis: "Accident vasculaire cérébral ischémique hémisphérique gauche",
      pathophysiology: "Occlusion de l'artère cérébrale moyenne gauche entraînant un infarctus temporo-pariétal avec hémiplégie droite et aphasie.",
      treatment_plan: "1) Thrombolyse si < 4h30 - 2) Antiagrégants plaquettaires - 3) Statine - 4) Rééducation précoce - 5) Prévention secondaire",
      key_learning_points: "1) Signes d'AVC - 2) Fenêtre thérapeutique thrombolyse - 3) Échelle NIHSS - 4) Rééducation précoce",
      
      difficulty: "hard",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Hypertension artérielle" },
        { category: "medical", description: "Fibrillation auriculaire" },
        { category: "medications", description: "Amlodipine 5mg/j" },
        { category: "social", description: "Tabagisme ancien" }
      ]
    }
  ],

  // PNEUMOLOGIE
  pneumology: [
    {
      title: "Toux productive et fièvre",
      age: 45,
      sex: "Masculin",
      main_symptom: "Toux productive et fièvre",
      symptom_history: "Toux productive avec expectorations purulentes depuis 5 jours, fièvre, frissons, dyspnée d'effort.",
      symptom_onset: "Depuis 5 jours",
      pain_location: "Thoracique droite",
      pain_intensity: 6,
      pain_character: "Douleur pleurale",
      
      blood_pressure_systolic: 120,
      blood_pressure_diastolic: 75,
      heart_rate: 105,
      respiratory_rate: 28,
      temperature_celsius: 39.2,
      spo2_percent: 92,
      
      physical_exam_findings: "Fièvre, tachypnée, matité et râles crépitants à la base droite, douleur pleurale.",
      general_appearance: "Fiévreux, en détresse respiratoire modérée",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Matité et râles crépitants base droite, douleur pleurale",
      abdominal_exam: "Normal",
      neurological_exam: "Normal",
      skin_exam: "Chaud, moite",
      
      hemoglobin: 13.5,
      white_blood_cell_count: 15000,
      sodium: 138,
      potassium: 4.1,
      creatinine: 0.9,
      glucose: 110,
      
      chest_xray_findings: "Opacité alvéolaire lobaire inférieure droite",
      
      correct_diagnosis: "Pneumonie communautaire lobaire inférieure droite",
      pathophysiology: "Infection bactérienne du parenchyme pulmonaire avec consolidation alvéolaire, probablement à pneumocoque.",
      treatment_plan: "1) Amoxicilline-acide clavulanique IV - 2) Oxygénothérapie - 3) Kinésithérapie respiratoire - 4) Antipyrétiques - 5) Surveillance clinique",
      key_learning_points: "1) Signes de pneumonie - 2) Antibiothérapie probabiliste - 3) Critères de gravité - 4) Surveillance clinique",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Pas d'antécédent pulmonaire" },
        { category: "social", description: "Tabagisme: 10 paquets-années" }
      ]
    }
  ],

  // GASTRO-ENTÉROLOGIE
  gastroenterology: [
    {
      title: "Douleur abdominale droite",
      age: 22,
      sex: "Féminin",
      main_symptom: "Douleur abdominale droite",
      symptom_history: "Douleur abdominale débutant en péri-ombilical puis migrant en fosse iliaque droite, nausées, vomissements, fièvre.",
      symptom_onset: "Depuis 12 heures",
      pain_location: "Fosse iliaque droite",
      pain_intensity: 8,
      pain_character: "Douleur continue, exacerbée par la toux",
      
      blood_pressure_systolic: 110,
      blood_pressure_diastolic: 70,
      heart_rate: 95,
      respiratory_rate: 20,
      temperature_celsius: 38.5,
      spo2_percent: 98,
      
      physical_exam_findings: "Défense et contracture en fosse iliaque droite, signe de Blumberg positif, signe de Rovsing positif.",
      general_appearance: "Fiévreuse, douloureuse",
      cardiac_exam: "Normal",
      pulmonary_exam: "Normal",
      abdominal_exam: "Défense et contracture FID, signes d'irritation péritonéale",
      neurological_exam: "Normal",
      skin_exam: "Chaude",
      
      white_blood_cell_count: 14000,
      sodium: 140,
      potassium: 4.0,
      creatinine: 0.8,
      
      correct_diagnosis: "Appendicite aiguë",
      pathophysiology: "Inflammation aiguë de l'appendice avec risque de perforation et péritonite.",
      treatment_plan: "1) Appendicectomie en urgence - 2) Antibiothérapie préopératoire - 3) Analgésiques - 4) Surveillance postopératoire",
      key_learning_points: "1) Signes d'appendicite - 2) Diagnostic différentiel - 3) Urgence chirurgicale - 4) Complications",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Pas d'antécédent chirurgical" },
        { category: "social", description: "Étudiante" }
      ]
    }
  ]
};

// Fonction pour obtenir tous les cas par spécialité
export function getCasesBySpecialty(specialty: string) {
  return CASES_COLLECTION[specialty as keyof typeof CASES_COLLECTION] || [];
}

// Fonction pour obtenir tous les cas
export function getAllCases() {
  return Object.values(CASES_COLLECTION).flat();
}

// Fonction pour obtenir les cas par difficulté
export function getCasesByDifficulty(difficulty: 'easy' | 'medium' | 'hard') {
  return getAllCases().filter(case_ => case_.difficulty === difficulty);
}

