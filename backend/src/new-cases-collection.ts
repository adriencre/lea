// Collection de 20 nouveaux cas cliniques pour IFSI 2ème année
export const NEW_CASES_COLLECTION = {
  // CARDIOLOGIE - 3 cas supplémentaires
  cardiology: [
    {
      title: "Insuffisance cardiaque aiguë",
      age: 75,
      sex: "Féminin",
      main_symptom: "Dyspnée et œdèmes des membres inférieurs",
      symptom_history: "Dyspnée de repos depuis 2 jours, orthopnée, œdèmes des membres inférieurs, prise de poids de 3kg en 1 semaine.",
      symptom_onset: "Depuis 2 jours",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      blood_pressure_systolic: 160,
      blood_pressure_diastolic: 95,
      heart_rate: 110,
      respiratory_rate: 28,
      temperature_celsius: 37.0,
      spo2_percent: 88,
      
      physical_exam_findings: "Orthopnée, œdèmes des membres inférieurs, râles crépitants bilatéraux, turgescence jugulaire, hépatomégalie.",
      general_appearance: "En détresse respiratoire, cyanose",
      cardiac_exam: "Galop B3, souffle systolique apexien",
      pulmonary_exam: "Râles crépitants bilatéraux, épanchement pleural",
      abdominal_exam: "Hépatomégalie, ascite",
      neurological_exam: "Conscient, anxieuse",
      skin_exam: "Cyanose, œdèmes des membres inférieurs",
      
      sodium: 135,
      potassium: 4.8,
      creatinine: 120,
      glucose: 110,
      
      chest_xray_findings: "Cardiomégalie, œdème pulmonaire bilatéral, épanchement pleural",
      ecg_findings: "Fibrillation auriculaire, hypertrophie ventriculaire gauche",
      
      correct_diagnosis: "Insuffisance cardiaque aiguë sur cardiopathie hypertensive",
      pathophysiology: "Dysfonction ventriculaire gauche avec rétention hydro-sodée, œdème pulmonaire et systémique.",
      treatment_plan: "1) Furosémide IV - 2) Inhibiteur de l'ECA - 3) Bêta-bloquant - 4) Oxygénothérapie - 5) Restriction hydrosodée - 6) Surveillance hémodynamique",
      key_learning_points: "1) Signes d'insuffisance cardiaque - 2) Traitement diurétique - 3) Surveillance hémodynamique - 4) Éducation thérapeutique",
      
      difficulty: "hard",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Hypertension artérielle depuis 15 ans" },
        { category: "medical", description: "Diabète de type 2" },
        { category: "medications", description: "Amlodipine 10mg/j, Metformine 1000mg x2/j" },
        { category: "social", description: "Sédentaire" }
      ]
    },
    
    {
      title: "Troubles du rythme cardiaque",
      age: 68,
      sex: "Masculin",
      main_symptom: "Palpitations et lipothymies",
      symptom_history: "Épisodes de palpitations depuis 1 mois, lipothymies, asthénie, dyspnée d'effort.",
      symptom_onset: "Depuis 1 mois",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      blood_pressure_systolic: 140,
      blood_pressure_diastolic: 85,
      heart_rate: 45,
      respiratory_rate: 18,
      temperature_celsius: 36.8,
      spo2_percent: 96,
      
      physical_exam_findings: "Bradycardie, pas de signes d'insuffisance cardiaque, pas de souffle.",
      general_appearance: "Fatigué, pâle",
      cardiac_exam: "Bradycardie à 45 bpm, rythme irrégulier",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Normal",
      skin_exam: "Pâle",
      
      sodium: 140,
      potassium: 4.2,
      creatinine: 95,
      
      ecg_findings: "Bloc auriculo-ventriculaire du 2ème degré type Mobitz II",
      
      correct_diagnosis: "Bloc auriculo-ventriculaire du 2ème degré type Mobitz II",
      pathophysiology: "Trouble de la conduction auriculo-ventriculaire avec risque de bloc complet et arrêt cardiaque.",
      treatment_plan: "1) Stimulateur cardiaque définitif - 2) Surveillance cardiaque continue - 3) Atropine en urgence si nécessaire",
      key_learning_points: "1) Types de blocs AV - 2) Indications du pacemaker - 3) Surveillance des troubles du rythme - 4) Éducation du patient",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Cardiopathie ischémique" },
        { category: "surgical", description: "Pontage aorto-coronarien il y a 5 ans" },
        { category: "medications", description: "Bisoprolol 5mg/j, Aspirine 75mg/j" }
      ]
    },
    
    {
      title: "Péricardite aiguë",
      age: 35,
      sex: "Féminin",
      main_symptom: "Douleur thoracique et fièvre",
      symptom_history: "Douleur thoracique aiguë depuis 3 jours, aggravée par l'inspiration et la position couchée, fièvre, asthénie.",
      symptom_onset: "Depuis 3 jours",
      pain_location: "Rétrosternale, irradiant vers l'épaule gauche",
      pain_intensity: 7,
      pain_character: "Douleur aiguë, aggravée par l'inspiration",
      
      blood_pressure_systolic: 120,
      blood_pressure_diastolic: 75,
      heart_rate: 95,
      respiratory_rate: 22,
      temperature_celsius: 38.5,
      spo2_percent: 98,
      
      physical_exam_findings: "Fièvre, douleur thoracique, frottement péricardique audible, pas de signes d'insuffisance cardiaque.",
      general_appearance: "Fiévreuse, douloureuse",
      cardiac_exam: "Frottement péricardique, pas de souffle",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Normal",
      skin_exam: "Chaude",
      
      white_blood_cell_count: 12000,
      sodium: 140,
      potassium: 4.0,
      creatinine: 0.8,
      
      chest_xray_findings: "Silhouette cardiaque normale",
      ecg_findings: "Sus-décalage ST concave vers le haut diffus, PR déprimé",
      
      correct_diagnosis: "Péricardite aiguë virale",
      pathophysiology: "Inflammation du péricarde d'origine virale avec épanchement péricardique et douleur thoracique.",
      treatment_plan: "1) Anti-inflammatoires (ibuprofène) - 2) Colchicine - 3) Repos - 4) Surveillance échocardiographique",
      key_learning_points: "1) Diagnostic de péricardite - 2) Différenciation avec IDM - 3) Traitement anti-inflammatoire - 4) Surveillance des complications",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Infection virale récente" },
        { category: "social", description: "Profession de santé" }
      ]
    }
  ],

  // PNEUMOLOGIE - 3 cas supplémentaires
  pneumology: [
    {
      title: "Crise d'asthme sévère",
      age: 28,
      sex: "Féminin",
      main_symptom: "Dyspnée sifflante sévère",
      symptom_history: "Crise d'asthme sévère depuis 6 heures, non améliorée par les bronchodilatateurs, dyspnée de repos, impossibilité de parler.",
      symptom_onset: "Depuis 6 heures",
      pain_location: "Thoracique (oppression)",
      pain_intensity: 8,
      pain_character: "Oppression thoracique",
      
      blood_pressure_systolic: 110,
      blood_pressure_diastolic: 70,
      heart_rate: 120,
      respiratory_rate: 32,
      temperature_celsius: 37.2,
      spo2_percent: 88,
      
      physical_exam_findings: "Détresse respiratoire sévère, sibilances bilatérales, tirage, impossibilité de parler, cyanose.",
      general_appearance: "En détresse respiratoire sévère, cyanosée",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Sibilances bilatérales, diminution du murmure vésiculaire",
      abdominal_exam: "Normal",
      neurological_exam: "Consciente mais anxieuse",
      skin_exam: "Cyanose",
      
      chest_xray_findings: "Hyperinflation pulmonaire, pas d'infiltrat",
      
      correct_diagnosis: "Crise d'asthme sévère",
      pathophysiology: "Bronchospasme sévère avec obstruction des voies aériennes, hypoxie et hypercapnie.",
      treatment_plan: "1) Salbutamol nébulisé - 2) Ipratropium - 3) Méthylprednisolone IV - 4) Oxygénothérapie - 5) Surveillance continue",
      key_learning_points: "1) Signes de gravité de l'asthme - 2) Traitement bronchodilatateur - 3) Corticothérapie - 4) Surveillance des gaz du sang",
      
      difficulty: "hard",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Asthme depuis l'enfance" },
        { category: "allergies", description: "Allergie aux acariens et pollens" },
        { category: "medications", description: "Ventoline, Flixotide" },
        { category: "social", description: "Exposition aux allergènes" }
      ]
    },
    
    {
      title: "Embolie pulmonaire",
      age: 45,
      sex: "Masculin",
      main_symptom: "Dyspnée aiguë et douleur thoracique",
      symptom_history: "Dyspnée aiguë depuis 2 heures, douleur thoracique pleurale, hémoptysie, antécédent de chirurgie récente.",
      symptom_onset: "Depuis 2 heures",
      pain_location: "Thoracique droite, pleurale",
      pain_intensity: 7,
      pain_character: "Douleur pleurale, aggravée par l'inspiration",
      
      blood_pressure_systolic: 100,
      blood_pressure_diastolic: 60,
      heart_rate: 110,
      respiratory_rate: 28,
      temperature_celsius: 37.8,
      spo2_percent: 92,
      
      physical_exam_findings: "Tachypnée, tachycardie, douleur pleurale, pas de signes d'insuffisance cardiaque droite.",
      general_appearance: "En détresse respiratoire, anxieux",
      cardiac_exam: "Tachycardie, B2 accentué",
      pulmonary_exam: "Douleur pleurale, râles crépitants fins",
      abdominal_exam: "Normal",
      neurological_exam: "Normal",
      skin_exam: "Pâle",
      
      white_blood_cell_count: 11000,
      sodium: 140,
      potassium: 4.1,
      creatinine: 0.9,
      
      chest_xray_findings: "Atelectasie segmentaire, épanchement pleural minime",
      ct_scan_findings: "Emboles pulmonaires bilatéraux",
      
      correct_diagnosis: "Embolie pulmonaire bilatérale",
      pathophysiology: "Migration d'un thrombus veineux vers les artères pulmonaires, obstruction vasculaire et hypoxie.",
      treatment_plan: "1) Héparine de bas poids moléculaire - 2) Anticoagulants oraux - 3) Oxygénothérapie - 4) Surveillance hémodynamique",
      key_learning_points: "1) Facteurs de risque de TVP/EP - 2) Diagnostic d'embolie pulmonaire - 3) Traitement anticoagulant - 4) Prévention des récidives",
      
      difficulty: "hard",
      validated: true,
      
      antecedents: [
        { category: "surgical", description: "Chirurgie orthopédique il y a 1 semaine" },
        { category: "medical", description: "Immobilisation prolongée" },
        { category: "social", description: "Tabagisme: 15 paquets-années" }
      ]
    },
    
    {
      title: "Exacerbation de BPCO",
      age: 65,
      sex: "Masculin",
      main_symptom: "Aggravation de la dyspnée et expectorations purulentes",
      symptom_history: "Aggravation de la dyspnée depuis 3 jours, expectorations purulentes, fièvre, asthénie chez un patient BPCO connu.",
      symptom_onset: "Depuis 3 jours",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      blood_pressure_systolic: 140,
      blood_pressure_diastolic: 85,
      heart_rate: 100,
      respiratory_rate: 26,
      temperature_celsius: 38.2,
      spo2_percent: 90,
      
      physical_exam_findings: "Tachypnée, sibilances, râles bronchiques, distension thoracique, cyanose.",
      general_appearance: "En détresse respiratoire, cyanosé",
      cardiac_exam: "Tachycardie, B2 accentué",
      pulmonary_exam: "Sibilances, râles bronchiques, distension thoracique",
      abdominal_exam: "Normal",
      neurological_exam: "Conscient, anxieux",
      skin_exam: "Cyanose",
      
      white_blood_cell_count: 13000,
      sodium: 140,
      potassium: 4.0,
      creatinine: 0.9,
      
      chest_xray_findings: "Distension thoracique, pas d'infiltrat nouveau",
      
      correct_diagnosis: "Exacerbation de BPCO avec surinfection",
      pathophysiology: "Aggravation de l'obstruction bronchique avec surinfection bactérienne, hypoxie et hypercapnie.",
      treatment_plan: "1) Bronchodilatateurs - 2) Corticostéroïdes - 3) Antibiothérapie - 4) Oxygénothérapie contrôlée - 5) Kinésithérapie",
      key_learning_points: "1) Exacerbation de BPCO - 2) Oxygénothérapie contrôlée - 3) Antibiothérapie - 4) Éducation du patient",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "BPCO sévère depuis 10 ans" },
        { category: "social", description: "Tabagisme: 40 paquets-années" },
        { category: "medications", description: "Spiriva, Symbicort" }
      ]
    }
  ],

  // GASTRO-ENTÉROLOGIE - 3 cas supplémentaires
  gastroenterology: [
    {
      title: "Hémorragie digestive haute",
      age: 55,
      sex: "Masculin",
      main_symptom: "Hématémèse et méléna",
      symptom_history: "Hématémèse de sang rouge depuis 2 heures, méléna, asthénie, sueurs, antécédent d'ulcère gastroduodénal.",
      symptom_onset: "Depuis 2 heures",
      pain_location: "Épigastrique",
      pain_intensity: 6,
      pain_character: "Brûlure épigastrique",
      
      blood_pressure_systolic: 90,
      blood_pressure_diastolic: 50,
      heart_rate: 120,
      respiratory_rate: 24,
      temperature_celsius: 36.5,
      spo2_percent: 96,
      
      physical_exam_findings: "Pâleur, sueurs, tachycardie, tension artérielle basse, abdomen souple.",
      general_appearance: "Pâle, en sueurs, anxieux",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Normal",
      abdominal_exam: "Abdomen souple, pas de défense",
      neurological_exam: "Conscient, anxieux",
      skin_exam: "Pâle, moite",
      
      hemoglobin: 8.5,
      white_blood_cell_count: 10000,
      platelet_count: 250000,
      sodium: 140,
      potassium: 4.0,
      creatinine: 0.9,
      
      correct_diagnosis: "Hémorragie digestive haute sur ulcère gastroduodénal",
      pathophysiology: "Saignement actif d'un ulcère gastroduodénal avec anémie aiguë et état de choc hémorragique.",
      treatment_plan: "1) Endoscopie digestive haute en urgence - 2) Hémostase endoscopique - 3) Transfusion si nécessaire - 4) Inhibiteur de la pompe à protons - 5) Surveillance hémodynamique",
      key_learning_points: "1) Signes d'hémorragie digestive - 2) Évaluation de la gravité - 3) Endoscopie en urgence - 4) Surveillance hémodynamique",
      
      difficulty: "hard",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Ulcère gastroduodénal" },
        { category: "medications", description: "AINS récents" },
        { category: "social", description: "Consommation d'alcool" }
      ]
    },
    
    {
      title: "Pancréatite aiguë",
      age: 42,
      sex: "Féminin",
      main_symptom: "Douleur abdominale épigastrique intense",
      symptom_history: "Douleur abdominale épigastrique intense depuis 8 heures, irradiant vers le dos, nausées, vomissements, fièvre.",
      symptom_onset: "Depuis 8 heures",
      pain_location: "Épigastrique, irradiant vers le dos",
      pain_intensity: 9,
      pain_character: "Douleur intense, constante",
      
      blood_pressure_systolic: 110,
      blood_pressure_diastolic: 70,
      heart_rate: 105,
      respiratory_rate: 22,
      temperature_celsius: 38.5,
      spo2_percent: 96,
      
      physical_exam_findings: "Douleur épigastrique intense, défense abdominale, signe de Murphy négatif, pas d'ictère.",
      general_appearance: "Douloureuse, fiévreuse",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Normal",
      abdominal_exam: "Défense épigastrique, douleur à la palpation",
      neurological_exam: "Normal",
      skin_exam: "Chaude",
      
      white_blood_cell_count: 15000,
      sodium: 140,
      potassium: 4.1,
      creatinine: 0.8,
      glucose: 180,
      
      correct_diagnosis: "Pancréatite aiguë biliaire",
      pathophysiology: "Inflammation aiguë du pancréas d'origine biliaire avec libération d'enzymes pancréatiques et risque de complications.",
      treatment_plan: "1) Jeûne strict - 2) Analgésiques (morphine) - 3) Réhydratation IV - 4) Surveillance biologique - 5) Cholécystectomie différée",
      key_learning_points: "1) Diagnostic de pancréatite - 2) Critères de gravité - 3) Prise en charge nutritionnelle - 4) Surveillance des complications",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Lithiase biliaire" },
        { category: "social", description: "Consommation d'alcool modérée" }
      ]
    },
    
    {
      title: "Maladie de Crohn",
      age: 25,
      sex: "Féminin",
      main_symptom: "Douleur abdominale et diarrhée chronique",
      symptom_history: "Douleur abdominale chronique depuis 6 mois, diarrhée avec glaires et sang, perte de poids, asthénie.",
      symptom_onset: "Depuis 6 mois",
      pain_location: "Fosse iliaque droite et péri-ombilicale",
      pain_intensity: 6,
      pain_character: "Douleur chronique, crampes",
      
      blood_pressure_systolic: 100,
      blood_pressure_diastolic: 60,
      heart_rate: 95,
      respiratory_rate: 18,
      temperature_celsius: 37.5,
      spo2_percent: 98,
      
      physical_exam_findings: "Amaigrissement, douleur à la palpation en fosse iliaque droite, pas de masse palpable.",
      general_appearance: "Amaigrie, fatiguée",
      cardiac_exam: "Normal",
      pulmonary_exam: "Normal",
      abdominal_exam: "Douleur FID, pas de défense",
      neurological_exam: "Normal",
      skin_exam: "Pâle",
      
      hemoglobin: 9.5,
      white_blood_cell_count: 12000,
      sodium: 140,
      potassium: 3.8,
      creatinine: 0.7,
      
      correct_diagnosis: "Maladie de Crohn iléale",
      pathophysiology: "Maladie inflammatoire chronique de l'intestin avec atteinte transmurale, ulcérations et sténoses.",
      treatment_plan: "1) Corticostéroïdes - 2) Immunosuppresseurs - 3) Anti-TNF - 4) Support nutritionnel - 5) Surveillance endoscopique",
      key_learning_points: "1) Maladies inflammatoires chroniques - 2) Diagnostic différentiel - 3) Traitement immunosuppresseur - 4) Éducation thérapeutique",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "family", description: "Antécédents familiaux de MICI" },
        { category: "social", description: "Étudiante, stress" }
      ]
    }
  ],

  // NEUROLOGIE - 3 cas supplémentaires
  neurology: [
    {
      title: "Crise d'épilepsie généralisée",
      age: 30,
      sex: "Masculin",
      main_symptom: "Crise convulsive généralisée",
      symptom_history: "Crise convulsive généralisée tonico-clonique de 3 minutes, perte de connaissance, morsure de langue, incontinence urinaire.",
      symptom_onset: "Il y a 30 minutes",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      blood_pressure_systolic: 140,
      blood_pressure_diastolic: 85,
      heart_rate: 100,
      respiratory_rate: 20,
      temperature_celsius: 37.2,
      spo2_percent: 95,
      
      physical_exam_findings: "Post-critique, confusion, morsure de langue, incontinence urinaire, pas de déficit focal.",
      general_appearance: "Confus, post-critique",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Confusion post-critique, pas de déficit focal, réflexes normaux",
      skin_exam: "Morsure de langue, incontinence urinaire",
      
      sodium: 140,
      potassium: 4.0,
      creatinine: 0.8,
      glucose: 95,
      
      correct_diagnosis: "Crise d'épilepsie généralisée tonico-clonique",
      pathophysiology: "Décharge électrique anormale synchronisée des neurones cérébraux entraînant une crise convulsive généralisée.",
      treatment_plan: "1) Surveillance neurologique - 2) EEG - 3) IRM cérébrale - 4) Traitement antiépileptique - 5) Éducation du patient",
      key_learning_points: "1) Prise en charge de crise d'épilepsie - 2) État post-critique - 3) Traitement antiépileptique - 4) Éducation thérapeutique",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Épilepsie connue" },
        { category: "medications", description: "Lévétiracétam 1000mg x2/j" },
        { category: "social", description: "Oubli de traitement" }
      ]
    },
    
    {
      title: "Maladie de Parkinson",
      age: 70,
      sex: "Masculin",
      main_symptom: "Tremblements et rigidité",
      symptom_history: "Tremblements de repos depuis 2 ans, rigidité, bradykinésie, troubles de la marche, chutes récentes.",
      symptom_onset: "Depuis 2 ans",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      blood_pressure_systolic: 120,
      blood_pressure_diastolic: 75,
      heart_rate: 80,
      respiratory_rate: 18,
      temperature_celsius: 36.8,
      spo2_percent: 98,
      
      physical_exam_findings: "Tremblements de repos, rigidité en roue dentée, bradykinésie, instabilité posturale, micrographie.",
      general_appearance: "Instable, tremblements",
      cardiac_exam: "Normal",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Tremblements, rigidité, bradykinésie, instabilité posturale",
      skin_exam: "Normal",
      
      correct_diagnosis: "Maladie de Parkinson",
      pathophysiology: "Dégénérescence des neurones dopaminergiques de la substance noire avec déficit en dopamine.",
      treatment_plan: "1) L-Dopa - 2) Agonistes dopaminergiques - 3) Kinésithérapie - 4) Ergothérapie - 5) Surveillance des complications",
      key_learning_points: "1) Signes de Parkinson - 2) Traitement dopaminergique - 3) Rééducation - 4) Complications motrices",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Maladie de Parkinson diagnostiquée" },
        { category: "medications", description: "L-Dopa, Ropinirole" },
        { category: "social", description: "Vie autonome" }
      ]
    },
    
    {
      title: "Poussée de sclérose en plaques",
      age: 35,
      sex: "Féminin",
      main_symptom: "Troubles visuels et faiblesse des membres",
      symptom_history: "Baisse d'acuité visuelle depuis 1 semaine, faiblesse des membres inférieurs, troubles de l'équilibre, fatigue intense.",
      symptom_onset: "Depuis 1 semaine",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      blood_pressure_systolic: 120,
      blood_pressure_diastolic: 75,
      heart_rate: 85,
      respiratory_rate: 18,
      temperature_celsius: 37.0,
      spo2_percent: 98,
      
      physical_exam_findings: "Baisse d'acuité visuelle, faiblesse des membres inférieurs, ataxie, réflexes vifs, signe de Babinski positif.",
      general_appearance: "Fatiguée, instable",
      cardiac_exam: "Normal",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Baisse d'acuité visuelle, faiblesse des MI, ataxie, réflexes vifs, Babinski positif",
      skin_exam: "Normal",
      
      correct_diagnosis: "Poussée de sclérose en plaques",
      pathophysiology: "Démyélinisation inflammatoire du système nerveux central avec lésions multiples dans le temps et l'espace.",
      treatment_plan: "1) Corticostéroïdes IV - 2) Traitement de fond (interféron) - 3) Rééducation - 4) Traitement symptomatique",
      key_learning_points: "1) Diagnostic de SEP - 2) Critères de McDonald - 3) Traitement des poussées - 4) Traitement de fond",
      
      difficulty: "hard",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "SEP diagnostiquée il y a 3 ans" },
        { category: "medications", description: "Interféron bêta-1a" },
        { category: "family", description: "Antécédents familiaux de SEP" }
      ]
    }
  ],

  // URGENCES - 3 cas supplémentaires
  emergency: [
    {
      title: "Choc anaphylactique",
      age: 25,
      sex: "Féminin",
      main_symptom: "Urticaire généralisée et détresse respiratoire",
      symptom_history: "Urticaire généralisée apparue 10 minutes après prise d'antibiotique, œdème facial, détresse respiratoire, malaise.",
      symptom_onset: "Il y a 10 minutes",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      blood_pressure_systolic: 80,
      blood_pressure_diastolic: 50,
      heart_rate: 130,
      respiratory_rate: 30,
      temperature_celsius: 37.0,
      spo2_percent: 88,
      
      physical_exam_findings: "Urticaire généralisée, œdème facial, détresse respiratoire, sibilances, état de choc.",
      general_appearance: "En détresse, œdème facial, urticaire",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Sibilances, détresse respiratoire",
      abdominal_exam: "Normal",
      neurological_exam: "Consciente mais anxieuse",
      skin_exam: "Urticaire généralisée, œdème facial",
      
      correct_diagnosis: "Choc anaphylactique",
      pathophysiology: "Réaction allergique systémique avec libération massive d'histamine, vasodilatation, bronchospasme et œdème.",
      treatment_plan: "1) Adrénaline IM - 2) Oxygénothérapie - 3) Antihistaminiques - 4) Corticostéroïdes - 5) Surveillance hémodynamique",
      key_learning_points: "1) Reconnaître l'anaphylaxie - 2) Adrénaline en première intention - 3) Surveillance des voies aériennes - 4) Prévention des récidives",
      
      difficulty: "hard",
      validated: true,
      
      antecedents: [
        { category: "allergies", description: "Allergie aux pénicillines" },
        { category: "medications", description: "Amoxicilline prise 10 min avant" },
        { category: "social", description: "Étudiante" }
      ]
    },
    
    {
      title: "Brûlure thermique",
      age: 40,
      sex: "Masculin",
      main_symptom: "Brûlure de la main et avant-bras",
      symptom_history: "Brûlure de la main et avant-bras droite par eau bouillante il y a 1 heure, douleur intense, cloques.",
      symptom_onset: "Il y a 1 heure",
      pain_location: "Main et avant-bras droit",
      pain_intensity: 8,
      pain_character: "Douleur intense, brûlure",
      
      blood_pressure_systolic: 120,
      blood_pressure_diastolic: 75,
      heart_rate: 95,
      respiratory_rate: 20,
      temperature_celsius: 37.2,
      spo2_percent: 98,
      
      physical_exam_findings: "Brûlure du 2ème degré superficiel de la main et avant-bras droit, cloques, érythème, douleur intense.",
      general_appearance: "Douloureux, anxieux",
      cardiac_exam: "Normal",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Normal",
      skin_exam: "Brûlure 2ème degré, cloques, érythème",
      
      correct_diagnosis: "Brûlure thermique du 2ème degré superficiel",
      pathophysiology: "Lésion cutanée par contact avec eau bouillante, destruction de l'épiderme et du derme superficiel.",
      treatment_plan: "1) Refroidissement immédiat - 2) Évaluation de la surface brûlée - 3) Antalgiques - 4) Pansement stérile - 5) Surveillance infectieuse",
      key_learning_points: "1) Classification des brûlures - 2) Calcul de surface brûlée - 3) Prise en charge initiale - 4) Prévention des infections",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "social", description: "Accident domestique" },
        { category: "medical", description: "Pas d'antécédent de brûlure" }
      ]
    },
    
    {
      title: "Traumatisme thoracique",
      age: 30,
      sex: "Masculin",
      main_symptom: "Douleur thoracique après accident de voiture",
      symptom_history: "Accident de voiture il y a 2 heures, douleur thoracique droite, dyspnée, hématome thoracique.",
      symptom_onset: "Il y a 2 heures",
      pain_location: "Thoracique droite",
      pain_intensity: 7,
      pain_character: "Douleur pleurale, aggravée par l'inspiration",
      
      blood_pressure_systolic: 110,
      blood_pressure_diastolic: 70,
      heart_rate: 105,
      respiratory_rate: 26,
      temperature_celsius: 37.0,
      spo2_percent: 94,
      
      physical_exam_findings: "Douleur thoracique droite, hématome, douleur à la palpation, diminution du murmure vésiculaire à droite.",
      general_appearance: "Douloureux, en détresse respiratoire modérée",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Diminution murmure vésiculaire droite, douleur pleurale",
      abdominal_exam: "Normal",
      neurological_exam: "Normal",
      skin_exam: "Hématome thoracique droit",
      
      chest_xray_findings: "Fracture de côte droite, épanchement pleural droit",
      ct_scan_findings: "Fracture de côte, contusion pulmonaire, épanchement pleural",
      
      correct_diagnosis: "Traumatisme thoracique avec fracture de côte et contusion pulmonaire",
      pathophysiology: "Traumatisme thoracique fermé avec fracture de côte, contusion pulmonaire et épanchement pleural.",
      treatment_plan: "1) Antalgiques - 2) Kinésithérapie respiratoire - 3) Surveillance respiratoire - 4) Drainage pleural si nécessaire",
      key_learning_points: "1) Traumatisme thoracique - 2) Fractures de côtes - 3) Contusion pulmonaire - 4) Kinésithérapie respiratoire",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "social", description: "Accident de voiture" },
        { category: "medical", description: "Pas d'antécédent pulmonaire" }
      ]
    }
  ],

  // PÉDIATRIE - 2 cas supplémentaires
  pediatrics: [
    {
      title: "Convulsions fébriles",
      age: 18, // mois
      sex: "Masculin",
      main_symptom: "Crise convulsive avec fièvre",
      symptom_history: "Crise convulsive généralisée de 2 minutes avec fièvre à 39°C, perte de connaissance, retour à la conscience progressive.",
      symptom_onset: "Il y a 30 minutes",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      weight_kg: 12.0,
      height_cm: 82,
      head_circumference_cm: 47.5,
      
      heart_rate: 140,
      respiratory_rate: 30,
      temperature_celsius: 39.2,
      spo2_percent: 96,
      
      physical_exam_findings: "Post-critique, légèrement somnolent, fièvre, pas de signes neurologiques focaux, pas de raideur de nuque.",
      general_appearance: "Somnolent, fiévreux",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Somnolent mais réactif, pas de signes focaux",
      skin_exam: "Chaud, moite",
      
      correct_diagnosis: "Convulsions fébriles simples",
      pathophysiology: "Crise convulsive survenant lors d'une fièvre chez un enfant de 6 mois à 5 ans, sans lésion cérébrale sous-jacente.",
      treatment_plan: "1) Antipyrétiques - 2) Surveillance neurologique - 3) Recherche de foyer infectieux - 4) Éducation des parents",
      key_learning_points: "1) Convulsions fébriles - 2) Diagnostic différentiel - 3) Éducation des parents - 4) Prévention des récidives",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Infection virale en cours" },
        { category: "family", description: "Antécédents familiaux de convulsions fébriles" },
        { category: "social", description: "Crèche" }
      ]
    },
    
    {
      title: "Déshydratation sévère",
      age: 8, // mois
      sex: "Féminin",
      main_symptom: "Léthargie et refus alimentaire",
      symptom_history: "Diarrhée depuis 3 jours, vomissements, refus alimentaire, léthargie, perte de poids, yeux creux.",
      symptom_onset: "Depuis 3 jours",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      weight_kg: 7.5,
      height_cm: 70,
      head_circumference_cm: 44.0,
      
      heart_rate: 150,
      respiratory_rate: 35,
      temperature_celsius: 37.8,
      spo2_percent: 97,
      
      physical_exam_findings: "Signes de déshydratation sévère: pli cutané prolongé, yeux creux, fontanelle déprimée, muqueuses sèches, léthargie.",
      general_appearance: "Léthargique, déshydratée",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Normal",
      abdominal_exam: "Abdomen souple",
      neurological_exam: "Léthargique mais réactive",
      skin_exam: "Pli cutané prolongé, yeux creux",
      
      sodium: 130,
      potassium: 3.5,
      creatinine: 0.3,
      
      correct_diagnosis: "Gastro-entérite aiguë avec déshydratation sévère",
      pathophysiology: "Perte hydro-électrolytique importante par diarrhée et vomissements, déshydratation sévère avec risque de choc hypovolémique.",
      treatment_plan: "1) Réhydratation IV urgente - 2) Correction des troubles électrolytiques - 3) Surveillance hémodynamique - 4) Réintroduction alimentaire progressive",
      key_learning_points: "1) Évaluation de la déshydratation - 2) Réhydratation IV - 3) Surveillance des signes vitaux - 4) Prévention",
      
      difficulty: "hard",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Vaccination à jour" },
        { category: "social", description: "Crèche" }
      ]
    }
  ],

  // GÉRIATRIE - 2 cas supplémentaires
  geriatrics: [
    {
      title: "Syndrome confusionnel aigu",
      age: 85,
      sex: "Féminin",
      main_symptom: "Confusion et désorientation",
      symptom_history: "Confusion apparue depuis 2 jours, désorientation temporo-spatiale, hallucinations, agitation nocturne, infection urinaire récente.",
      symptom_onset: "Depuis 2 jours",
      pain_location: null,
      pain_intensity: null,
      pain_character: null,
      
      blood_pressure_systolic: 140,
      blood_pressure_diastolic: 80,
      heart_rate: 95,
      respiratory_rate: 20,
      temperature_celsius: 38.0,
      spo2_percent: 96,
      
      physical_exam_findings: "Confusion, désorientation, agitation, pas de signes neurologiques focaux, signes d'infection urinaire.",
      general_appearance: "Confuse, agitée",
      cardiac_exam: "Normal",
      pulmonary_exam: "Normal",
      abdominal_exam: "Douleur à la palpation sus-pubienne",
      neurological_exam: "Confusion, désorientation, pas de signes focaux",
      skin_exam: "Normal",
      
      white_blood_cell_count: 13000,
      sodium: 140,
      potassium: 4.0,
      creatinine: 1.2,
      
      correct_diagnosis: "Syndrome confusionnel aigu sur infection urinaire",
      pathophysiology: "Trouble aigu de la conscience d'origine infectieuse (infection urinaire) chez une personne âgée, réversible avec le traitement.",
      treatment_plan: "1) Antibiothérapie - 2) Réhydratation - 3) Surveillance neurologique - 4) Prévention des complications - 5) Réorientation",
      key_learning_points: "1) Syndrome confusionnel - 2) Causes infectieuses - 3) Prise en charge globale - 4) Prévention des complications",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Démence légère" },
        { category: "medications", description: "Mémantine 10mg/j" },
        { category: "social", description: "Vie en EHPAD" }
      ]
    },
    
    {
      title: "Chute avec fracture du col du fémur",
      age: 78,
      sex: "Masculin",
      main_symptom: "Douleur de hanche et impossibilité de marcher",
      symptom_history: "Chute de sa hauteur il y a 4 heures, douleur de hanche droite, impossibilité de marcher, raccourcissement et rotation externe du membre.",
      symptom_onset: "Il y a 4 heures",
      pain_location: "Hanche droite",
      pain_intensity: 8,
      pain_character: "Douleur intense, aggravée par la mobilisation",
      
      blood_pressure_systolic: 130,
      blood_pressure_diastolic: 75,
      heart_rate: 90,
      respiratory_rate: 18,
      temperature_celsius: 37.0,
      spo2_percent: 96,
      
      physical_exam_findings: "Raccourcissement et rotation externe du membre inférieur droit, douleur à la mobilisation, pas de signes neurologiques.",
      general_appearance: "Douloureux, anxieux",
      cardiac_exam: "Normal",
      pulmonary_exam: "Normal",
      abdominal_exam: "Normal",
      neurological_exam: "Normal",
      skin_exam: "Normal",
      
      correct_diagnosis: "Fracture du col du fémur droit",
      pathophysiology: "Fracture du col fémoral suite à une chute, fréquente chez la personne âgée, nécessitant une prise en charge chirurgicale.",
      treatment_plan: "1) Analgésiques - 2) Ostéosynthèse ou prothèse de hanche - 3) Prévention des complications - 4) Rééducation précoce - 5) Prévention des récidives",
      key_learning_points: "1) Fracture du col du fémur - 2) Prise en charge chirurgicale - 3) Prévention des complications - 4) Rééducation",
      
      difficulty: "medium",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Ostéoporose" },
        { category: "medications", description: "Calcium, vitamine D" },
        { category: "social", description: "Vie autonome" }
      ]
    }
  ],

  // PSYCHIATRIE - 1 cas supplémentaire
  psychiatry: [
    {
      title: "Crise d'angoisse aiguë",
      age: 32,
      sex: "Féminin",
      main_symptom: "Crise d'angoisse avec palpitations",
      symptom_history: "Crise d'angoisse aiguë depuis 1 heure, palpitations, dyspnée, sueurs, tremblements, sensation de mort imminente, contexte de stress professionnel.",
      symptom_onset: "Depuis 1 heure",
      pain_location: "Thoracique (oppression)",
      pain_intensity: 7,
      pain_character: "Oppression thoracique",
      
      blood_pressure_systolic: 140,
      blood_pressure_diastolic: 85,
      heart_rate: 120,
      respiratory_rate: 28,
      temperature_celsius: 36.8,
      spo2_percent: 98,
      
      physical_exam_findings: "Anxiété majeure, tachycardie, tachypnée, tremblements, pas de signes organiques, conscience claire.",
      general_appearance: "Anxieuse, agitée, tremblante",
      cardiac_exam: "Tachycardie",
      pulmonary_exam: "Tachypnée",
      abdominal_exam: "Normal",
      neurological_exam: "Conscience claire, anxieuse",
      skin_exam: "Sueurs, tremblements",
      
      correct_diagnosis: "Crise d'angoisse aiguë (attaque de panique)",
      pathophysiology: "Épisode aigu d'anxiété intense avec symptômes somatiques, déclenché par un facteur de stress, réversible.",
      treatment_plan: "1) Rassurer le patient - 2) Techniques de relaxation - 3) Anxiolytiques si nécessaire - 4) Psychothérapie - 5) Prévention des récidives",
      key_learning_points: "1) Reconnaître la crise d'angoisse - 2) Techniques de relaxation - 3) Prise en charge non médicamenteuse - 4) Orientation vers soins spécialisés",
      
      difficulty: "easy",
      validated: true,
      
      antecedents: [
        { category: "medical", description: "Troubles anxieux" },
        { category: "social", description: "Stress professionnel intense" },
        { category: "family", description: "Antécédents familiaux d'anxiété" }
      ]
    }
  ]
};
