import { useState } from 'react';
import { ArrowRight, ArrowLeft, Loader2, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useOrientationStore } from '@/stores/orientation.store';
import { orientationService } from '@/services/orientation.service';
import Button from '@/components/ui/Button';
import type { FiliereRequest } from '@/types/orientation.types';

interface QuestionnaireProps {
  onBack: () => void;
}

export default function Questionnaire({ onBack }: QuestionnaireProps) {
  const {
    questions,
    answers,
    currentQuestionIndex,
    serieBac,
    notes,
    domaineResult,
    setAnswer,
    nextQuestion,
    prevQuestion,
    setFiliereResult,
    setLoading,
    setError,
    nextStep,
    isLoading,
    error,
  } = useOrientationStore();

  const [submitted, setSubmitted] = useState(false);

  if (!questions.length || !domaineResult || !serieBac) return null;

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === totalQuestions;
  const isLast = currentQuestionIndex === totalQuestions - 1;
  const currentAnswer = answers[currentQuestion.id];
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleOptionSelect = (optionId: string) => {
    setAnswer(currentQuestion.id, optionId);
  };

  const handleNext = () => {
    if (!isLast) {
      nextQuestion();
    }
  };

  const handleSubmit = async () => {
    setSubmitted(true);
    setError(null);
    setLoading(true);

    try {
      const formattedAnswers = useOrientationStore.getState().getFormattedAnswers();

      const request: FiliereRequest = {
        serie_bac: serieBac,
        domaine: domaineResult.domaine_recommande,
        reponses_questionnaire: formattedAnswers,
        ...notes,
      };

      const result = await orientationService.predictFilieres(request);
      setFiliereResult(result.recommendation);
      nextStep();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Erreur lors de la recommandation.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 mb-4">
          <MessageCircle size={28} />
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800">
          Centres d'intérêt
        </h2>
        <p className="mt-2 text-gray-500 text-sm">
          Domaine : <span className="font-semibold text-emerald-600 capitalize">{domaineResult.domaine_recommande}</span>
        </p>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span>Question {currentQuestionIndex + 1} sur {totalQuestions}</span>
          <span>{answeredCount}/{totalQuestions} répondue{answeredCount > 1 ? 's' : ''}</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-soft mb-6">
        {/* Question text */}
        <h3 className="text-lg font-bold text-gray-800 mb-6">
          {currentQuestion.text}
        </h3>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((option) => {
            const isSelected = currentAnswer === option.id;
            return (
              <button
                key={option.id}
                onClick={() => handleOptionSelect(option.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-200 hover:bg-emerald-50/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Radio circle */}
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                  <span className="text-sm font-medium">{option.text}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Question dots */}
      <div className="flex justify-center gap-1.5 mb-6">
        {questions.map((q, i) => {
          const isAnswered = !!answers[q.id];
          const isCurrent = i === currentQuestionIndex;
          return (
            <div
              key={q.id}
              className={`h-2 rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'w-6 bg-emerald-500'
                  : isAnswered
                  ? 'w-2 bg-emerald-300'
                  : 'w-2 bg-gray-200'
              }`}
            />
          );
        })}
      </div>

      {/* Erreur */}
      {error && submitted && (
        <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
          {error}
        </div>
      )}

      {/* Navigation */}
      <div className="flex gap-3">
        <Button
          variant="ghost"
          onClick={currentQuestionIndex === 0 ? onBack : prevQuestion}
          className="flex-1"
        >
          <ArrowLeft size={16} />
          {currentQuestionIndex === 0 ? 'Retour au domaine' : 'Précédent'}
        </Button>

        {isLast && allAnswered ? (
          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            size="lg"
            className="flex-[2]"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Analyse en cours...
              </>
            ) : (
              <>
                <CheckCircle2 size={18} />
                Découvrir mes filières
              </>
            )}
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            disabled={!currentAnswer}
            size="lg"
            className="flex-[2]"
          >
            Suivant
            <ArrowRight size={18} />
          </Button>
        )}
      </div>
    </div>
  );
}
