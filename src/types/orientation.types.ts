// ═══════════════════════════════════════
// POST /predict-domain
// ═══════════════════════════════════════

export type SerieBac = 'A4' | 'C' | 'D' | 'F' | 'G';

export interface DomaineRequest {
  serie_bac: SerieBac;
  mention_bac?: string;
  math?: number;
  physique?: number;
  svt?: number;
  francais?: number;
  anglais?: number;
  philosophie?: number;
  histoire_geo?: number;
}

export interface DomaineTop3 {
  domaine: string;
  confiance: number;
}

export interface DomaineResponse {
  domaine_recommande: string;
  confiance: number;
  top3_domaines: DomaineTop3[];
  modele_utilise: string;
}

// ═══════════════════════════════════════
// GET /questions/{domaine}
// ═══════════════════════════════════════

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  text: string;
  type: 'single_choice' | 'multiple_choice';
  options: QuestionOption[];
}

export interface QuestionsResponse {
  domaine: string;
  questions: Question[];
}

// ═══════════════════════════════════════
// POST /predict-filieres
// ═══════════════════════════════════════

export interface ReponseQuestionnaire {
  question: string;
  reponse: string;
}

export interface FiliereRequest {
  serie_bac: SerieBac;
  domaine: string;
  math?: number;
  physique?: number;
  svt?: number;
  francais?: number;
  anglais?: number;
  reponses_questionnaire: ReponseQuestionnaire[];
}

export interface FiliereResponse {
  recommendation: string;
}

// ═══════════════════════════════════════
// GET /health
// ═══════════════════════════════════════

export interface HealthResponse {
  status: string;
  models_available: Record<string, boolean>;
  rag_available: boolean;
  domaines_disponibles: string[];
}

// ═══════════════════════════════════════
// Types internes
// ═══════════════════════════════════════

export type OrientationStep = 1 | 2 | 3;