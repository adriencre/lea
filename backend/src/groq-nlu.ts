import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

/**
 * Data key mapping - maps database fields to user-friendly descriptions
 * This helps the NLU understand what data the user is asking for
 */
export const DATA_KEY_MAP: Record<string, string> = {
  // Vital signs
  'blood_pressure': 'blood pressure, tension artérielle, TA, tension, pression, il a quelle tension, quelle tension',
  'blood_pressure_systolic': 'systolic blood pressure, pression systolique, PAS',
  'blood_pressure_diastolic': 'diastolic blood pressure, pression diastolique, PAD',
  'heart_rate': 'heart rate, pulse, fréquence cardiaque, pouls, FC, quel est son pouls, il a quel pouls, battement du cœur',
  'respiratory_rate': 'respiratory rate, fréquence respiratoire, FR, il respire à combien, combien de respirations',
  'temperature': 'temperature, température, temp, fièvre, il fait de la fièvre, il a de la fièvre, fébrile',
  'spo2': 'oxygen saturation, SpO2, saturation, sat, il est saturé à combien, saturation en oxygène',
  
  // Patient info
  'age': 'age, âge, il a quel âge, quel âge, combien d\'années, il est né quand, quand il est né, date de naissance, année de naissance',
  'sex': 'sex, gender, sexe, genre, c\'est un garçon ou une fille, masculin ou féminin',
  'symptom_history': 'history, histoire, anamnèse, symptom history, il a quoi comme symptômes, quels symptômes',
  'symptom_onset': 'onset, début des symptômes, when did it start, depuis quand, quand ça a commencé',
  'pain_location': 'pain location, localisation de la douleur, où, mal au, douleur au, douleur dans, il a mal quelque part, où il a mal',
  'pain_intensity': 'pain intensity, intensité, échelle de douleur, scale, combien ça fait mal, niveau de douleur',
  'pain_character': 'pain character, type de douleur, description, comment ça fait mal, quel type de douleur',
  
  // Pediatric specific
  'weight': 'poids, weight, masse, il a combien de kilos, combien il pèse, quel est son poids',
  'height': 'taille, height, stature, c\'est quoi sa taille, il fait combien, quelle taille',
  'head_circumference': 'périmètre crânien, tour de tête, head circumference, tour de crâne',
  
  // Specific pain locations
  'back_pain': 'mal au dos, douleur au dos, douleur dorsale, lombalgie, dorsalgie, mal de dos',
  'chest_pain': 'mal à la poitrine, douleur thoracique, douleur au thorax, mal au thorax',
  'abdominal_pain': 'mal au ventre, douleur abdominale, douleur au ventre, mal abdominal',
  'head_pain': 'mal de tête, céphalée, migraine, douleur à la tête',
  'neck_pain': 'mal au cou, douleur cervicale, douleur au cou, cervicalgie',
  
  // Physical exam
  'general_appearance': 'general appearance, apparence générale, état général, comment il va, son état',
  'cardiac_exam': 'cardiac exam, examen cardiaque, auscultation cardiaque, heart sounds, il a des problèmes de cœur, cœur',
  'pulmonary_exam': 'pulmonary exam, lung exam, examen pulmonaire, auscultation pulmonaire, il respire comment, poumons, respiration',
  'abdominal_exam': 'abdominal exam, examen abdominal, abdomen, ventre, il a mal au ventre',
  'neurological_exam': 'neurological exam, examen neurologique, neuro, neurologie, système nerveux',
  'skin_exam': 'skin exam, examen cutané, peau, cutané, dermatologie',
  
  // Lab results
  'hemoglobin': 'hemoglobin, hémoglobine, Hb',
  'white_blood_cell_count': 'white blood cells, WBC, leucocytes, globules blancs',
  'platelet_count': 'platelets, plaquettes',
  'sodium': 'sodium, Na',
  'potassium': 'potassium, K',
  'creatinine': 'creatinine, créatinine',
  'glucose': 'glucose, glycémie, blood sugar',
  'troponin': 'troponin, troponine',
  
  // Imaging
  'chest_xray': 'chest x-ray, radiographie thoracique, radio thorax',
  'ecg': 'ECG, EKG, electrocardiogram, électrocardiogramme',
  'ct_scan': 'CT scan, scanner, tomodensitométrie',
  
  // Medical history
  'antecedents': 'medical history, antécédents, past medical history, ATCD, il prend des médicaments, il a des allergies, il a eu des opérations, il fume, antécédents familiaux',
  'medications': 'medications, médicaments, traitements, il prend quoi, quels médicaments',
  'allergies': 'allergies, allergies, il est allergique à quoi, quelles allergies',
  
  // Diagnosis and treatment
  'correct_diagnosis': 'diagnostic, diagnosis, il a quel diagnostic, quel diagnostic, c\'est quoi sa maladie',
  'treatment_plan': 'traitement, treatment, comment le traiter, plan de traitement, thérapeutique',
  'pathophysiology': 'physiopathologie, pourquoi il est malade, cause de la maladie, mécanisme',
  'key_learning_points': 'points clés, apprentissage, ce qu\'il faut retenir, points importants',
};

interface NLUResponse {
  datakey: string;
  confidence: number;
  raw_response?: string;
}

/**
 * Direct question mapping system - no AI needed
 */
export async function interpretQuestion(
  userQuestion: string,
  context: { revealedData: string[], caseData: any }
): Promise<NLUResponse> {
  
  console.log('🔍 NLU - Question reçue:', userQuestion);
  console.log('📊 NLU - Données déjà révélées:', context.revealedData);
  
  const question = userQuestion.toLowerCase().trim();
  const caseData = context.caseData;
  
  // Direct question mapping
  let response = '';
  let datakey = 'direct_answer';
  
  // Constantes vitales
  if (question.includes('constantes') || question.includes('vitales') || question.includes('signes vitaux') || question.includes('tension') || question.includes('pouls') || question.includes('température') || question.includes('temperature')) {
    response = formatVitalSigns(caseData);
    datakey = 'vital_signs';
  }
  // Examen cardiaque
  else if (question.includes('examen cardiaque') || question.includes('cardiaque') || question.includes('cœur') || question.includes('coeur')) {
    response = formatCardiacExam(caseData);
    datakey = 'cardiac_exam';
  }
  // Examen pulmonaire
  else if (question.includes('examen pulmonaire') || question.includes('pulmonaire') || question.includes('poumons') || question.includes('respiratoire')) {
    response = formatPulmonaryExam(caseData);
    datakey = 'pulmonary_exam';
  }
  // Examen abdominal
  else if (question.includes('examen abdominal') || question.includes('abdominal') || question.includes('ventre') || question.includes('abdomen')) {
    response = formatAbdominalExam(caseData);
    datakey = 'abdominal_exam';
  }
  // Examen neurologique
  else if (question.includes('examen neurologique') || question.includes('neurologique') || question.includes('neuro')) {
    response = formatNeurologicalExam(caseData);
    datakey = 'neurological_exam';
  }
  // Antécédents
  else if (question.includes('antécédents') || question.includes('antecedents') || question.includes('histoire') || question.includes('médical') || question.includes('medical') || question.includes('passé') || question.includes('passe')) {
    response = formatMedicalHistory(caseData);
    datakey = 'antecedents';
  }
  // Âge
  else if (question.includes('âge') || question.includes('age') || question.includes('ans')) {
    response = `Le patient a ${caseData.age} ans.`;
    datakey = 'age';
  }
  // Sexe
  else if (question.includes('sexe') || question.includes('genre') || question.includes('homme') || question.includes('femme')) {
    response = `Le patient est de sexe ${caseData.sex.toLowerCase()}.`;
    datakey = 'sex';
  }
  // Symptômes
  else if (question.includes('symptômes') || question.includes('symptomes') || question.includes('symptôme') || question.includes('symptome')) {
    response = formatSymptoms(caseData);
    datakey = 'symptoms';
  }
  // Localisation des douleurs
  else if (question.includes('douleur') || question.includes('douleurs') || question.includes('mal') || question.includes('ou') || question.includes('où') || question.includes('localisation') || question.includes('localise')) {
    response = formatPainLocation(caseData);
    datakey = 'pain_location';
  }
  // ECG
  else if (question.includes('ecg') || question.includes('électrocardiogramme') || question.includes('electrocardiogramme')) {
    response = formatECG(caseData);
    datakey = 'ecg';
  }
  // Radiographie
  else if (question.includes('radio') || question.includes('radiographie') || question.includes('x-ray') || question.includes('thoracique')) {
    response = formatChestXray(caseData);
    datakey = 'chest_xray';
  }
  // Scanner
  else if (question.includes('scanner') || question.includes('ct') || question.includes('tomodensitométrie')) {
    response = formatCTScan(caseData);
    datakey = 'ct_scan';
  }
  // Diagnostic
  else if (question.includes('diagnostic') || question.includes('diagnosis')) {
    response = `Le diagnostic est : ${caseData.correct_diagnosis}.`;
    datakey = 'correct_diagnosis';
  }
  // Traitement
  else if (question.includes('traitement') || question.includes('treatment') || question.includes('thérapeutique') || question.includes('therapeutique')) {
    response = `Le plan de traitement est : ${caseData.treatment_plan}`;
    datakey = 'treatment_plan';
  }
  // Physiopathologie
  else if (question.includes('physiopathologie') || question.includes('pathophysiologie') || question.includes('mécanisme') || question.includes('mecanisme')) {
    response = `La physiopathologie : ${caseData.pathophysiology}`;
    datakey = 'pathophysiology';
  }
  // Points clés
  else if (question.includes('points clés') || question.includes('points cles') || question.includes('apprentissage') || question.includes('important')) {
    response = `Points clés d'apprentissage : ${caseData.key_learning_points}`;
    datakey = 'key_learning_points';
  }
  // Réponse par défaut
  else {
    response = 'Je n\'ai pas recueilli cette information lors de l\'examen.';
    datakey = 'unknown';
  }
  
  console.log('📝 NLU - Réponse générée:', response);
  
  return {
    datakey: datakey,
    confidence: 0.95,
    raw_response: response
  };
}

/**
 * Format vital signs response
 */
function formatVitalSigns(caseData: any): string {
  const parts = [];
  
  if (caseData.blood_pressure_systolic && caseData.blood_pressure_diastolic) {
    parts.push(`Tension artérielle : ${caseData.blood_pressure_systolic}/${caseData.blood_pressure_diastolic} mmHg`);
  }
  if (caseData.heart_rate) {
    parts.push(`Fréquence cardiaque : ${caseData.heart_rate} battements par minute`);
  }
  if (caseData.respiratory_rate) {
    parts.push(`Fréquence respiratoire : ${caseData.respiratory_rate} cycles par minute`);
  }
  if (caseData.temperature_celsius) {
    parts.push(`Température : ${caseData.temperature_celsius}°C`);
  }
  if (caseData.spo2_percent) {
    parts.push(`Saturation en oxygène : ${caseData.spo2_percent}%`);
  }
  
  return parts.length > 0 ? parts.join(', ') + '.' : 'Les constantes vitales n\'ont pas été mesurées.';
}

/**
 * Format cardiac exam response
 */
function formatCardiacExam(caseData: any): string {
  if (caseData.cardiac_exam) {
    return `L'auscultation cardiaque révèle : ${caseData.cardiac_exam}.`;
  }
  return 'L\'examen cardiaque n\'a pas été réalisé.';
}

/**
 * Format pulmonary exam response
 */
function formatPulmonaryExam(caseData: any): string {
  if (caseData.pulmonary_exam) {
    return `L'auscultation pulmonaire révèle : ${caseData.pulmonary_exam}.`;
  }
  return 'L\'examen pulmonaire n\'a pas été réalisé.';
}

/**
 * Format abdominal exam response
 */
function formatAbdominalExam(caseData: any): string {
  if (caseData.abdominal_exam) {
    return `L'examen abdominal révèle : ${caseData.abdominal_exam}.`;
  }
  return 'L\'examen abdominal n\'a pas été réalisé.';
}

/**
 * Format neurological exam response
 */
function formatNeurologicalExam(caseData: any): string {
  if (caseData.neurological_exam) {
    return `L'examen neurologique révèle : ${caseData.neurological_exam}.`;
  }
  return 'L\'examen neurologique n\'a pas été réalisé.';
}

/**
 * Format medical history response
 */
function formatMedicalHistory(caseData: any): string {
  if (caseData.antecedents && caseData.antecedents.length > 0) {
    const antecedents = caseData.antecedents.map((a: any) => a.description).join(', ');
    return `Le patient a les antécédents suivants : ${antecedents}.`;
  }
  return 'Le patient n\'a pas d\'antécédents médicaux significatifs.';
}

/**
 * Format symptoms response
 */
function formatSymptoms(caseData: any): string {
  const parts = [];
  
  if (caseData.main_symptom) {
    parts.push(`Symptôme principal : ${caseData.main_symptom}`);
  }
  if (caseData.symptom_history) {
    parts.push(`Histoire de la maladie : ${caseData.symptom_history}`);
  }
  if (caseData.pain_location) {
    parts.push(`Localisation de la douleur : ${caseData.pain_location}`);
  }
  
  return parts.length > 0 ? parts.join('. ') + '.' : 'Les symptômes n\'ont pas été détaillés.';
}

/**
 * Format pain location response
 */
function formatPainLocation(caseData: any): string {
  if (caseData.pain_location) {
    return `La douleur est localisée : ${caseData.pain_location}.`;
  }
  if (caseData.main_symptom) {
    return `Le symptôme principal est : ${caseData.main_symptom}.`;
  }
  return 'La localisation de la douleur n\'a pas été précisée.';
}

/**
 * Format ECG response
 */
function formatECG(caseData: any): string {
  if (caseData.ecg_findings) {
    return `L'électrocardiogramme révèle : ${caseData.ecg_findings}.`;
  }
  return 'L\'électrocardiogramme n\'a pas été réalisé.';
}

/**
 * Format chest X-ray response
 */
function formatChestXray(caseData: any): string {
  if (caseData.chest_xray_findings) {
    return `La radiographie thoracique révèle : ${caseData.chest_xray_findings}.`;
  }
  return 'La radiographie thoracique n\'a pas été réalisée.';
}

/**
 * Format CT scan response
 */
function formatCTScan(caseData: any): string {
  if (caseData.ct_scan_findings) {
    return `Le scanner révèle : ${caseData.ct_scan_findings}.`;
  }
  return 'Le scanner n\'a pas été réalisé.';
}


/**
 * Gets the actual data value from the case based on the data key
 */
export function getDataValue(caseData: any, datakey: string): any {
  // Handle special cases
  if (datakey === 'vital_signs') {
    return {
      blood_pressure: `${caseData.blood_pressure_systolic}/${caseData.blood_pressure_diastolic} mmHg`,
      heart_rate: `${caseData.heart_rate} bpm`,
      respiratory_rate: `${caseData.respiratory_rate} /min`,
      temperature: `${caseData.temperature_celsius}°C`,
      spo2: `${caseData.spo2_percent}%`,
    };
  }
  
  if (datakey === 'blood_pressure') {
    return `${caseData.blood_pressure_systolic}/${caseData.blood_pressure_diastolic} mmHg`;
  }
  
  if (datakey === 'temperature') {
    return caseData.temperature_celsius ? `${caseData.temperature_celsius}°C` : null;
  }
  
  if (datakey === 'spo2') {
    return caseData.spo2_percent ? `${caseData.spo2_percent}%` : null;
  }
  
  // Handle pediatric measurements
  if (datakey === 'weight') {
    return caseData.weight_kg || null;
  }
  
  if (datakey === 'height') {
    return caseData.height_cm || null;
  }
  
  if (datakey === 'head_circumference') {
    return caseData.head_circumference_cm || null;
  }
  
  // Handle specific pain location queries
  if (datakey === 'back_pain' || datakey === 'chest_pain' || datakey === 'abdominal_pain' || 
      datakey === 'head_pain' || datakey === 'neck_pain') {
    return caseData.pain_location || null;
  }
  
  // Direct field access
  return caseData[datakey] || null;
}

