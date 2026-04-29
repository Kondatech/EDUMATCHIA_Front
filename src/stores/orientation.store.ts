import { create } from 'zustand';
import type {
  OrientationStep,
  SerieBac,
  DomaineResponse,
  Question,
  ReponseQuestionnaire,
} from '@/types/orientation.types';

interface OrientationState {
  // Navigation
  currentStep: OrientationStep;

  // Étape 1 — Profil
  serieBac: SerieBac | null;
  mentionBac: string | null;
  notes: Record<string, number>;

  // Résultat étape 1
  domaineResult: DomaineResponse | null;

  // Étape 2 — Questionnaire
  questions: Question[];
  answers: Record<string, string>; // question_id → option_id
  currentQuestionIndex: number;

  // Résultat étape 3
  filiereResult: string | null;

  // Loading
  isLoading: boolean;
  error: string | null;

  // Actions
  setStep: (step: OrientationStep) => void;
  nextStep: () => void;
  prevStep: () => void;
  setSerieBac: (serie: SerieBac) => void;
  setMentionBac: (mention: string) => void;
  setNote: (matiere: string, note: number) => void;
  setNotes: (notes: Record<string, number>) => void;
  setDomaineResult: (result: DomaineResponse) => void;
  setQuestions: (questions: Question[]) => void;
  setAnswer: (questionId: string, optionId: string) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  setFiliereResult: (result: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  getFormattedAnswers: () => ReponseQuestionnaire[];
  reset: () => void;
}

const initialState = {
  currentStep: 1 as OrientationStep,
  serieBac: null,
  mentionBac: null,
  notes: {},
  domaineResult: null,
  questions: [],
  answers: {},
  currentQuestionIndex: 0,
  filiereResult: null,
  isLoading: false,
  error: null,
};

export const useOrientationStore = create<OrientationState>((set, get) => ({
  ...initialState,

  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((s) => ({ currentStep: Math.min(s.currentStep + 1, 3) as OrientationStep })),
  prevStep: () => set((s) => ({ currentStep: Math.max(s.currentStep - 1, 1) as OrientationStep })),

  setSerieBac: (serie) => set({ serieBac: serie, notes: {} }),
  setMentionBac: (mention) => set({ mentionBac: mention }),
  setNote: (matiere, note) => set((s) => ({ notes: { ...s.notes, [matiere]: note } })),
  setNotes: (notes) => set({ notes }),

  setDomaineResult: (result) => set({ domaineResult: result }),

  setQuestions: (questions) => set({ questions, answers: {}, currentQuestionIndex: 0 }),
  setAnswer: (questionId, optionId) =>
    set((s) => ({ answers: { ...s.answers, [questionId]: optionId } })),
  nextQuestion: () =>
    set((s) => ({
      currentQuestionIndex: Math.min(s.currentQuestionIndex + 1, s.questions.length - 1),
    })),
  prevQuestion: () =>
    set((s) => ({
      currentQuestionIndex: Math.max(s.currentQuestionIndex - 1, 0),
    })),

  setFiliereResult: (result) => set({ filiereResult: result }),

  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  // Formater les réponses pour l'envoi au backend
  getFormattedAnswers: () => {
    const { questions, answers } = get();
    return questions
      .filter((q) => answers[q.id])
      .map((q) => {
        const selectedOption = q.options.find((o) => o.id === answers[q.id]);
        return {
          question: q.text,
          reponse: selectedOption?.text || '',
        };
      });
  },

  reset: () => set(initialState),
}));
