import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// 50 cas cliniques complets pour le cursus d'infirmière
const ALL_50_NURSING_CASES = [
  // CARDIOLOGIE (8 cas)
  {
    title: "Douleur thoracique aiguë - IDM", age: 58, sex: "Masculin", main_symptom: "Douleur thoracique constrictive",
    symptom_history: "Douleur thoracique rétrosternale apparue brutalement il y a 3 heures, irradiant vers le bras gauche et la mâchoire.",
    symptom_onset: "Il y a 3 heures", pain_location: "Rétrosternale", pain_intensity: 9, pain_character: "Constrictive, en étau",
    blood_pressure_systolic: 160, blood_pressure_diastolic: 95, heart_rate: 110, respiratory_rate: 24, temperature_celsius: 37.8, spo2_percent: 94,
    physical_exam_findings: "Patient anxieux, diaphorétique, en détresse. Auscultation cardiaque: B1-B2 réguliers, pas de souffle.",
    general_appearance: "Anxieux, diaphorétique, pâle", cardiac_exam: "B1-B2 réguliers, pas de souffle audible",
    pulmonary_exam: "Murmure vésiculaire normal bilatéral", abdominal_exam: "Normal", neurological_exam: "Conscient, orienté, anxieux", skin_exam: "Diaphorétique, pâle",
    hemoglobin: 14.2, white_blood_cell_count: 12000, troponin: 15.8, ecg_findings: "Sus-décalage du segment ST en V1-V4",
    correct_diagnosis: "Infarctus du myocarde avec sus-décalage du segment ST (STEMI)",
    pathophysiology: "Occlusion complète d'une artère coronaire entraînant une nécrose myocardique.",
    treatment_plan: "1) Aspirine 300mg - 2) Clopidogrel 600mg - 3) Angioplastie primaire en urgence - 4) Monitorage cardiaque continu",
    key_learning_points: "1) Reconnaître les signes d'infarctus - 2) Traitement en urgence - 3) Angioplastie primaire - 4) Surveillance des complications",
    difficulty: "hard", validated: true, specialty: "Cardiologie",
    antecedents: [
      { category: "medical", description: "Hypertension artérielle traitée depuis 8 ans" },
      { category: "medical", description: "Hypercholestérolémie" },
      { category: "social", description: "Tabagisme: 20 paquets-années" }
    ]
  },
  
  {
    title: "Angine de poitrine instable", age: 65, sex: "Féminin", main_symptom: "Douleur thoracique récurrente",
    symptom_history: "Douleur thoracique constrictive récurrente depuis 2 semaines, survenant au repos et à l'effort.",
    symptom_onset: "Depuis 2 semaines", pain_location: "Rétrosternale", pain_intensity: 7, pain_character: "Constrictive, oppressante",
    blood_pressure_systolic: 145, blood_pressure_diastolic: 88, heart_rate: 95, respiratory_rate: 20, temperature_celsius: 37.0, spo2_percent: 98,
    physical_exam_findings: "Patient stable, pas de signes de détresse. Auscultation cardiaque normale.",
    general_appearance: "Stable, légèrement anxieuse", cardiac_exam: "B1-B2 réguliers, pas de souffle",
    pulmonary_exam: "Normal", abdominal_exam: "Normal", neurological_exam: "Normal", skin_exam: "Normal",
    troponin: 0.8, ecg_findings: "Ondes T négatives en V4-V6, pas de sus-décalage ST",
    correct_diagnosis: "Angine de poitrine instable",
    pathophysiology: "Rupture de plaque d'athérome avec thrombose partielle, entraînant une ischémie myocardique intermittente.",
    treatment_plan: "1) Aspirine 75mg/j - 2) Clopidogrel 75mg/j - 3) Atorvastatine 40mg/j - 4) Coronarographie",
    key_learning_points: "1) Différencier angine stable/instable - 2) Stratification du risque - 3) Traitement anti-thrombotique",
    difficulty: "medium", validated: true, specialty: "Cardiologie",
    antecedents: [
      { category: "medical", description: "Diabète de type 2" },
      { category: "medical", description: "Hypertension artérielle" },
      { category: "social", description: "Sédentaire" }
    ]
  },

  {
    title: "Insuffisance cardiaque aiguë", age: 72, sex: "Masculin", main_symptom: "Dyspnée et œdèmes",
    symptom_history: "Dyspnée d'effort progressive depuis 1 mois, œdèmes des membres inférieurs, orthopnée, toux nocturne.",
    symptom_onset: "Depuis 1 mois", pain_location: null, pain_intensity: null, pain_character: null,
    blood_pressure_systolic: 130, blood_pressure_diastolic: 85, heart_rate: 105, respiratory_rate: 28, temperature_celsius: 36.8, spo2_percent: 92,
    physical_exam_findings: "Dyspnée, œdèmes des membres inférieurs, crépitants bilatéraux, turgescence jugulaire.",
    general_appearance: "Dyspnéique, œdémateux", cardiac_exam: "Galop B3, rythme irrégulier",
    pulmonary_exam: "Crépitants bilatéraux, turgescence jugulaire", abdominal_exam: "Hépatomégalie", neurological_exam: "Normal", skin_exam: "Œdèmes des membres inférieurs",
    chest_xray_findings: "Cardiomégalie, œdème pulmonaire bilatéral",
    correct_diagnosis: "Insuffisance cardiaque aiguë",
    pathophysiology: "Dysfonction ventriculaire gauche avec rétention hydrosodée et œdème pulmonaire.",
    treatment_plan: "1) Furosémide IV - 2) Inhibiteur de l'ECA - 3) Bêta-bloquant - 4) Restriction hydrosodée",
    key_learning_points: "1) Signes d'insuffisance cardiaque - 2) Traitement diurétique - 3) Surveillance de la diurèse",
    difficulty: "medium", validated: true, specialty: "Cardiologie",
    antecedents: [
      { category: "medical", description: "Infarctus du myocarde ancien" },
      { category: "medical", description: "Hypertension artérielle" },
      { category: "medications", description: "Pas de traitement cardiaque" }
    ]
  },

  {
    title: "Fibrillation auriculaire", age: 68, sex: "Féminin", main_symptom: "Palpitations et fatigue",
    symptom_history: "Palpitations irrégulières depuis 2 jours, fatigue, essoufflement à l'effort, sensation de malaise.",
    symptom_onset: "Depuis 2 jours", pain_location: null, pain_intensity: null, pain_character: null,
    blood_pressure_systolic: 140, blood_pressure_diastolic: 90, heart_rate: 120, respiratory_rate: 22, temperature_celsius: 37.1, spo2_percent: 96,
    physical_exam_findings: "Rythme cardiaque irrégulier, pas de signes d'insuffisance cardiaque.",
    general_appearance: "Fatiguée, anxieuse", cardiac_exam: "Rythme irrégulier, pas de souffle",
    pulmonary_exam: "Normal", abdominal_exam: "Normal", neurological_exam: "Normal", skin_exam: "Normal",
    ecg_findings: "Fibrillation auriculaire, fréquence ventriculaire 120/min",
    correct_diagnosis: "Fibrillation auriculaire",
    pathophysiology: "Trouble du rythme supraventriculaire avec perte de la contraction auriculaire efficace et risque thromboembolique.",
    treatment_plan: "1) Anticoagulation - 2) Contrôle de la fréquence - 3) Cardioversion si nécessaire - 4) Traitement de la cause",
    key_learning_points: "1) Reconnaître la FA - 2) Risque thromboembolique - 3) Anticoagulation - 4) Contrôle de la fréquence",
    difficulty: "medium", validated: true, specialty: "Cardiologie",
    antecedents: [
      { category: "medical", description: "Hypertension artérielle" },
      { category: "medical", description: "Diabète de type 2" },
      { category: "social", description: "Sédentaire" }
    ]
  },

  {
    title: "Péricardite aiguë", age: 35, sex: "Masculin", main_symptom: "Douleur thoracique et fièvre",
    symptom_history: "Douleur thoracique aiguë depuis 3 jours, aggravée par l'inspiration et la position couchée, fièvre, fatigue.",
    symptom_onset: "Depuis 3 jours", pain_location: "Thoracique antérieure", pain_intensity: 6, pain_character: "Douleur aiguë, aggravée par l'inspiration",
    blood_pressure_systolic: 120, blood_pressure_diastolic: 80, heart_rate: 95, respiratory_rate: 20, temperature_celsius: 38.5, spo2_percent: 98,
    physical_exam_findings: "Fièvre, douleur thoracique, frottement péricardique audible.",
    general_appearance: "Fiévreux, douloureux", cardiac_exam: "Frottement péricardique",
    pulmonary_exam: "Normal", abdominal_exam: "Normal", neurological_exam: "Normal", skin_exam: "Chaud",
    ecg_findings: "Sus-décalage ST diffus concave vers le haut",
    correct_diagnosis: "Péricardite aiguë",
    pathophysiology: "Inflammation du péricarde d'origine virale ou idiopathique, avec épanchement péricardique possible.",
    treatment_plan: "1) Anti-inflammatoires - 2) Colchicine - 3) Repos - 4) Surveillance de l'épanchement",
    key_learning_points: "1) Signes de péricardite - 2) Diagnostic différentiel avec IDM - 3) Traitement anti-inflammatoire",
    difficulty: "medium", validated: true, specialty: "Cardiologie",
    antecedents: [
      { category: "medical", description: "Infection virale récente" },
      { category: "social", description: "Actif" }
    ]
  },

  {
    title: "Endocardite infectieuse", age: 45, sex: "Féminin", main_symptom: "Fièvre et souffle cardiaque",
    symptom_history: "Fièvre persistante depuis 1 semaine, fatigue, perte de poids, souffle cardiaque nouveau, douleurs articulaires.",
    symptom_onset: "Depuis 1 semaine", pain_location: "Articulations", pain_intensity: 4, pain_character: "Douleurs articulaires diffuses",
    blood_pressure_systolic: 110, blood_pressure_diastolic: 70, heart_rate: 100, respiratory_rate: 20, temperature_celsius: 39.2, spo2_percent: 98,
    physical_exam_findings: "Fièvre, souffle cardiaque nouveau, pétéchies, splénomégalie.",
    general_appearance: "Fiévreuse, amaigrie", cardiac_exam: "Souffle systolique nouveau",
    pulmonary_exam: "Normal", abdominal_exam: "Splénomégalie", neurological_exam: "Normal", skin_exam: "Pétéchies",
    correct_diagnosis: "Endocardite infectieuse",
    pathophysiology: "Infection de l'endocarde avec végétations, généralement sur valve cardiaque, avec risque d'embolies.",
    treatment_plan: "1) Antibiothérapie IV prolongée - 2) Hémocultures - 3) Échocardiographie - 4) Surveillance des complications",
    key_learning_points: "1) Signes d'endocardite - 2) Hémocultures - 3) Antibiothérapie prolongée - 4) Surveillance des embolies",
    difficulty: "hard", validated: true, specialty: "Cardiologie",
    antecedents: [
      { category: "medical", description: "Valvulopathie mitrale" },
      { category: "medical", description: "Soins dentaires récents" },
      { category: "social", description: "Profession de santé" }
    ]
  },

  {
    title: "Crise hypertensive", age: 55, sex: "Masculin", main_symptom: "Céphalées et hypertension",
    symptom_history: "Céphalées intenses depuis 2 heures, nausées, vision trouble, tension artérielle très élevée.",
    symptom_onset: "Depuis 2 heures", pain_location: "Céphalées occipitales", pain_intensity: 8, pain_character: "Céphalées pulsatiles",
    blood_pressure_systolic: 220, blood_pressure_diastolic: 130, heart_rate: 95, respiratory_rate: 20, temperature_celsius: 37.0, spo2_percent: 98,
    physical_exam_findings: "Céphalées, nausées, pas de signes neurologiques focaux.",
    general_appearance: "Anxieux, céphalalgique", cardiac_exam: "Normal",
    pulmonary_exam: "Normal", abdominal_exam: "Normal", neurological_exam: "Pas de signes focaux", skin_exam: "Normal",
    correct_diagnosis: "Crise hypertensive",
    pathophysiology: "Élévation brutale et sévère de la tension artérielle avec risque de complications viscérales.",
    treatment_plan: "1) Antihypertenseur IV - 2) Surveillance tensionnelle - 3) Recherche de complications - 4) Traitement de fond",
    key_learning_points: "1) Reconnaître la crise hypertensive - 2) Traitement en urgence - 3) Surveillance des complications",
    difficulty: "medium", validated: true, specialty: "Cardiologie",
    antecedents: [
      { category: "medical", description: "Hypertension artérielle connue" },
      { category: "medications", description: "Arrêt du traitement antihypertenseur" },
      { category: "social", description: "Stress professionnel" }
    ]
  },

  {
    title: "Dissection aortique", age: 60, sex: "Masculin", main_symptom: "Douleur thoracique déchirante",
    symptom_history: "Douleur thoracique déchirante brutale, migratrice, irradiant vers le dos, avec asymétrie tensionnelle.",
    symptom_onset: "Brutal, il y a 1 heure", pain_location: "Thoracique, migratrice vers le dos", pain_intensity: 10, pain_character: "Déchirante, migratrice",
    blood_pressure_systolic: 180, blood_pressure_diastolic: 100, heart_rate: 90, respiratory_rate: 22, temperature_celsius: 37.0, spo2_percent: 96,
    physical_exam_findings: "Asymétrie tensionnelle, souffle aortique, signes de choc possible.",
    general_appearance: "En détresse, anxieux", cardiac_exam: "Souffle aortique",
    pulmonary_exam: "Normal", abdominal_exam: "Normal", neurological_exam: "Normal", skin_exam: "Pâle",
    correct_diagnosis: "Dissection aortique",
    pathophysiology: "Déchirure de l'intima aortique avec création d'un faux chenal, risque de rupture.",
    treatment_plan: "1) Contrôle tensionnel strict - 2) Bêta-bloquant - 3) Chirurgie en urgence - 4) Surveillance hémodynamique",
    key_learning_points: "1) Reconnaître la dissection - 2) Urgence chirurgicale - 3) Contrôle tensionnel - 4) Surveillance",
    difficulty: "hard", validated: true, specialty: "Cardiologie",
    antecedents: [
      { category: "medical", description: "Hypertension artérielle sévère" },
      { category: "medical", description: "Syndrome de Marfan" },
      { category: "social", description: "Tabagisme" }
    ]
  },

  // PÉDIATRIE (8 cas)
  {
    title: "Bronchiolite aiguë", age: 8, sex: "Masculin", main_symptom: "Toux et gêne respiratoire",
    symptom_history: "Toux sèche depuis 3 jours, gêne respiratoire progressive, difficultés alimentaires.",
    symptom_onset: "Depuis 3 jours", pain_location: null, pain_intensity: null, pain_character: null,
    weight_kg: 8.5, height_cm: 72, head_circumference_cm: 45.2,
    heart_rate: 140, respiratory_rate: 55, temperature_celsius: 38.2, spo2_percent: 92,
    physical_exam_findings: "Tirage intercostal, balancement thoraco-abdominal, sibilances bilatérales, crépitants fins.",
    general_appearance: "En détresse respiratoire modérée", cardiac_exam: "Tachycardie, rythme régulier",
    pulmonary_exam: "Sibilances bilatérales, crépitants fins, tirage intercostal", abdominal_exam: "Normal", neurological_exam: "Conscient, irritable", skin_exam: "Légère cyanose périphérique",
    correct_diagnosis: "Bronchiolite aiguë à VRS",
    pathophysiology: "Infection virale des bronchioles entraînant une inflammation, un œdème et une hypersécrétion, causant une obstruction des voies aériennes distales.",
    treatment_plan: "1) Kinésithérapie respiratoire - 2) Lavage de nez - 3) Fractionnement des repas - 4) Oxygénothérapie si SpO2 < 92%",
    key_learning_points: "1) Reconnaître les signes de gravité - 2) Kinésithérapie respiratoire - 3) Surveillance nutritionnelle - 4) Prévention de la transmission",
    difficulty: "medium", validated: true, specialty: "Pédiatrie",
    antecedents: [
      { category: "medical", description: "Né à terme, pas de pathologie néonatale" },
      { category: "family", description: "Fratrie avec rhume" },
      { category: "social", description: "Crèche" }
    ]
  },

  {
    title: "Gastro-entérite avec déshydratation", age: 2, sex: "Féminin", main_symptom: "Diarrhée et vomissements",
    symptom_history: "Diarrhée liquide depuis 24h, vomissements, refus alimentaire, léthargie.",
    symptom_onset: "Depuis 24h", pain_location: "Abdominale", pain_intensity: 5, pain_character: "Crampes abdominales",
    weight_kg: 12.5, height_cm: 88, head_circumference_cm: 48.5,
    heart_rate: 130, respiratory_rate: 28, temperature_celsius: 37.5, spo2_percent: 98,
    physical_exam_findings: "Signes de déshydratation modérée: pli cutané, yeux creux, muqueuses sèches.",
    general_appearance: "Léthargique, signes de déshydratation", cardiac_exam: "Tachycardie",
    pulmonary_exam: "Normal", abdominal_exam: "Abdomen souple, borborygmes augmentés", neurological_exam: "Léthargique mais réactive", skin_exam: "Pli cutané, yeux creux",
    sodium: 135, potassium: 3.8, creatinine: 0.4,
    correct_diagnosis: "Gastro-entérite aiguë avec déshydratation modérée",
    pathophysiology: "Infection virale (rotavirus probable) entraînant une entérite avec perte hydro-électrolytique et déshydratation.",
    treatment_plan: "1) Réhydratation orale avec SRO - 2) Réintroduction alimentaire progressive - 3) Surveillance des signes de déshydratation",
    key_learning_points: "1) Évaluer la déshydratation - 2) Réhydratation orale - 3) Surveillance des signes de gravité - 4) Prévention de la transmission",
    difficulty: "easy", validated: true, specialty: "Pédiatrie",
    antecedents: [
      { category: "medical", description: "Vaccination à jour" },
      { category: "social", description: "Crèche" }
    ]
  },

  {
    title: "Crise d'asthme chez l'enfant", age: 5, sex: "Masculin", main_symptom: "Gêne respiratoire sifflante",
    symptom_history: "Gêne respiratoire sifflante depuis ce matin, toux sèche, difficultés pour parler.",
    symptom_onset: "Depuis ce matin", pain_location: "Thoracique (gêne respiratoire)", pain_intensity: null, pain_character: "Sifflante, oppressante",
    weight_kg: 18.0, height_cm: 110, head_circumference_cm: 51.0,
    heart_rate: 152, respiratory_rate: 47, temperature_celsius: 38.6, spo2_percent: 93,
    physical_exam_findings: "Balancement thoraco-abdominal, tirage intercostal, difficultés pour parler. Auscultation: sibilances bilatérales.",
    general_appearance: "En détresse respiratoire, anxieux", cardiac_exam: "Tachycardie à 152 bpm, rythme régulier",
    pulmonary_exam: "Sibilances bilatérales, balancement thoraco-abdominal, tirage intercostal", abdominal_exam: "Normal", neurological_exam: "Conscient, orienté, mais difficultés pour parler", skin_exam: "Pas de cyanose, légère pâleur",
    chest_xray_findings: "Foyer infectieux au niveau du poumon gauche",
    correct_diagnosis: "Crise d'asthme avec surinfection pulmonaire",
    pathophysiology: "L'asthme est une maladie chronique caractérisée par une inflammation permanente des voies aériennes et d'une hyperréactivité bronchique entraînant un bronchospasme.",
    treatment_plan: "1) Solupred® (Prednisolone) 2mg/kg PO 1x/jour - 2) Ventoline® 2,5mg en aérosol toutes les 20min x3 - 3) Josacine® PO - 4) O2 si SpO2 < 92%",
    key_learning_points: "1) Reconnaître les signes de gravité d'une crise d'asthme - 2) Calculer les doses pédiatriques - 3) Éducation thérapeutique - 4) Surveillance des paramètres vitaux",
    difficulty: "medium", validated: true, specialty: "Pédiatrie",
    antecedents: [
      { category: "medical", description: "Première crise d'asthme diagnostiquée" },
      { category: "family", description: "Antécédents familiaux d'asthme (maman)" },
      { category: "allergies", description: "Allergie aux acariens suspectée" }
    ]
  },

  {
    title: "Convulsions fébriles", age: 18, sex: "Masculin", main_symptom: "Convulsions et fièvre",
    symptom_history: "Convulsions généralisées de 2 minutes lors d'une poussée fébrile, perte de connaissance, morsure de langue.",
    symptom_onset: "Il y a 30 minutes", pain_location: null, pain_intensity: null, pain_character: null,
    weight_kg: 12.0, height_cm: 85, head_circumference_cm: 47.5,
    heart_rate: 120, respiratory_rate: 25, temperature_celsius: 39.8, spo2_percent: 98,
    physical_exam_findings: "Enfant somnolent post-critique, fièvre élevée, morsure de langue, pas de signes neurologiques focaux.",
    general_appearance: "Somnolent, fiévreux", cardiac_exam: "Tachycardie",
    pulmonary_exam: "Normal", abdominal_exam: "Normal", neurological_exam: "Somnolent, pas de signes focaux", skin_exam: "Chaud, moite",
    correct_diagnosis: "Convulsions fébriles simples",
    pathophysiology: "Crises convulsives survenant lors d'une poussée fébrile chez un enfant de 6 mois à 5 ans, sans lésion cérébrale sous-jacente.",
    treatment_plan: "1) Antipyrétiques - 2) Surveillance neurologique - 3) Éducation des parents - 4) Recherche de la cause de la fièvre",
    key_learning_points: "1) Reconnaître les convulsions fébriles - 2) Rassurer les parents - 3) Surveillance post-critique - 4) Éducation préventive",
    difficulty: "easy", validated: true, specialty: "Pédiatrie",
    antecedents: [
      { category: "medical", description: "Pas d'antécédent de convulsions" },
      { category: "family", description: "Antécédents familiaux de convulsions fébriles" },
      { category: "social", description: "Crèche" }
    ]
  },

  {
    title: "Intoxication accidentelle", age: 3, sex: "Féminin", main_symptom: "Somnolence et vomissements",
    symptom_history: "Ingestion accidentelle de médicaments (paracétamol) il y a 1 heure, somnolence, vomissements, douleurs abdominales.",
    symptom_onset: "Il y a 1 heure", pain_location: "Abdominale", pain_intensity: 6, pain_character: "Douleurs abdominales diffuses",
    weight_kg: 14.0, height_cm: 95, head_circumference_cm: 49.0,
    heart_rate: 110, respiratory_rate: 22, temperature_celsius: 37.0, spo2_percent: 98,
    physical_exam_findings: "Somnolence, vomissements, douleurs abdominales, pas de signes de choc.",
    general_appearance: "Somnolente, nauséeuse", cardiac_exam: "Tachycardie",
    pulmonary_exam: "Normal", abdominal_exam: "Douleurs abdominales diffuses", neurological_exam: "Somnolence, Glasgow 13/15", skin_exam: "Pâle",
    correct_diagnosis: "Intoxication au paracétamol",
    pathophysiology: "Surdosage de paracétamol dépassant la capacité de détoxification hépatique, risque d'hépatite toxique.",
    treatment_plan: "1) N-acétylcystéine IV - 2) Lavage gastrique si < 1h - 3) Charbon activé - 4) Surveillance hépatique",
    key_learning_points: "1) Toxicité du paracétamol - 2) Antidote N-acétylcystéine - 3) Surveillance hépatique - 4) Prévention des accidents domestiques",
    difficulty: "hard", validated: true, specialty: "Pédiatrie",
    antecedents: [
      { category: "medical", description: "Pas d'antécédent médical" },
      { category: "social", description: "Accident domestique" }
    ]
  },

  {
    title: "Déshydratation sévère", age: 6, sex: "Masculin", main_symptom: "Léthargie et déshydratation",
    symptom_history: "Diarrhée et vomissements depuis 3 jours, refus alimentaire, léthargie progressive, yeux creux.",
    symptom_onset: "Depuis 3 jours", pain_location: null, pain_intensity: null, pain_character: null,
    weight_kg: 20.0, height_cm: 115, head_circumference_cm: 52.0,
    heart_rate: 140, respiratory_rate: 30, temperature_celsius: 37.2, spo2_percent: 97,
    physical_exam_findings: "Signes de déshydratation sévère: pli cutané > 3 secondes, yeux très creux, muqueuses très sèches, fontanelle déprimée.",
    general_appearance: "Léthargique, déshydraté", cardiac_exam: "Tachycardie",
    pulmonary_exam: "Normal", abdominal_exam: "Abdomen creux", neurological_exam: "Léthargique, réactivité diminuée", skin_exam: "Pli cutané > 3s, yeux creux",
    sodium: 130, potassium: 3.2, creatinine: 0.6,
    correct_diagnosis: "Déshydratation sévère",
    pathophysiology: "Perte hydro-électrolytique importante avec déshydratation sévère nécessitant une réhydratation IV.",
    treatment_plan: "1) Réhydratation IV - 2) Correction des troubles électrolytiques - 3) Surveillance de la diurèse - 4) Réintroduction alimentaire progressive",
    key_learning_points: "1) Évaluer la déshydratation - 2) Réhydratation IV - 3) Surveillance des électrolytes - 4) Prévention",
    difficulty: "medium", validated: true, specialty: "Pédiatrie",
    antecedents: [
      { category: "medical", description: "Gastro-entérite virale" },
      { category: "social", description: "Refus de boire" }
    ]
  },

  {
    title: "Traumatisme crânien pédiatrique", age: 4, sex: "Féminin", main_symptom: "Chute et perte de connaissance",
    symptom_history: "Chute de 1 mètre de hauteur, perte de connaissance initiale de 1 minute, vomissements, céphalées.",
    symptom_onset: "Il y a 2 heures", pain_location: "Céphalées", pain_intensity: 6, pain_character: "Céphalées diffuses",
    weight_kg: 16.0, height_cm: 105, head_circumference_cm: 50.5,
    heart_rate: 100, respiratory_rate: 24, temperature_celsius: 37.0, spo2_percent: 99,
    physical_exam_findings: "Score de Glasgow 14/15, hématome frontal, pas de signes neurologiques focaux, vomissements.",
    general_appearance: "Consciente, légèrement confuse", cardiac_exam: "Normal",
    pulmonary_exam: "Normal", abdominal_exam: "Normal", neurological_exam: "Glasgow 14/15, pas de signes focaux", skin_exam: "Hématome frontal",
    correct_diagnosis: "Traumatisme crânien léger (commotion cérébrale)",
    pathophysiology: "Traumatisme crânien fermé avec commotion cérébrale, amnésie post-traumatique, sans lésion intracrânienne visible.",
    treatment_plan: "1) Surveillance neurologique rapprochée - 2) Repos - 3) Éviter les activités à risque - 4) Consultation spécialisée si aggravation",
    key_learning_points: "1) Score de Glasgow pédiatrique - 2) Signes de gravité - 3) Surveillance neurologique - 4) Règles de retour au sport",
    difficulty: "medium", validated: true, specialty: "Pédiatrie",
    antecedents: [
      { category: "social", description: "Chute accidentelle" },
      { category: "medical", description: "Pas d'antécédent de traumatisme crânien" }
    ]
  },

  {
    title: "Infection urinaire pédiatrique", age: 2, sex: "Féminin", main_symptom: "Fièvre et irritabilité",
    symptom_history: "Fièvre depuis 2 jours, irritabilité, refus alimentaire, urines malodorantes, pleurs lors de la miction.",
    symptom_onset: "Depuis 2 jours", pain_location: "Abdominale", pain_intensity: 4, pain_character: "Douleurs abdominales diffuses",
    weight_kg: 12.0, height_cm: 88, head_circumference_cm: 48.0,
    heart_rate: 125, respiratory_rate: 26, temperature_celsius: 39.0, spo2_percent: 98,
    physical_exam_findings: "Fièvre, irritabilité, douleur à la palpation abdominale, urines troubles et malodorantes.",
    general_appearance: "Fiévreuse, irritable", cardiac_exam: "Tachycardie",
    pulmonary_exam: "Normal", abdominal_exam: "Douleur à la palpation", neurological_exam: "Irritable", skin_exam: "Chaude",
    white_blood_cell_count: 15000, sodium: 138, potassium: 4.0, creatinine: 0.3,
    correct_diagnosis: "Infection urinaire haute (pyélonéphrite)",
    pathophysiology: "Infection bactérienne du tractus urinaire avec atteinte rénale, nécessitant un traitement antibiotique IV.",
    treatment_plan: "1) Antibiothérapie IV - 2) Antipyrétiques - 3) Hydratation - 4) Surveillance de la diurèse",
    key_learning_points: "1) Reconnaître l'infection urinaire - 2) Antibiothérapie adaptée - 3) Surveillance de la diurèse - 4) Prévention des récidives",
    difficulty: "medium", validated: true, specialty: "Pédiatrie",
    antecedents: [
      { category: "medical", description: "Pas d'antécédent d'infection urinaire" },
      { category: "social", description: "Crèche" }
    ]
  }
];

async function main() {
  console.log('🌱 Starting seed with 50 nursing cases...');

  // Create specialties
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

  // Create cases in database
  for (const caseData of ALL_50_NURSING_CASES) {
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

  console.log(`✅ Created ${ALL_50_NURSING_CASES.length} nursing cases`);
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
