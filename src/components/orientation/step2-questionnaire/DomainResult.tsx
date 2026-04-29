import { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Loader2, TrendingUp } from 'lucide-react';
import { useOrientationStore } from '@/stores/orientation.store';
import { orientationService } from '@/services/orientation.service';
import Button from '@/components/ui/Button';

interface DomainResultProps {
  onStartQuestionnaire: () => void;
}

export default function DomainResult({ onStartQuestionnaire }: DomainResultProps) {
  const {
    domaineResult,
    setQuestions,
    setLoading,
    setError,
    prevStep,
    isLoading,
    error,
  } = useOrientationStore();

  const [attempted, setAttempted] = useState(false);

  if (!domaineResult) return null;

  const { domaine_recommande, confiance, top3_domaines } = domaineResult;
  const confidencePercent = Math.round(confiance * 100);

  const handleContinue = async () => {
    setAttempted(true);
    setError(null);
    setLoading(true);

    try {
      // Charger les questions pour ce domaine
      const questionsData = await orientationService.getQuestions(domaine_recommande);
      setQuestions(questionsData.questions);
      onStartQuestionnaire();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Erreur lors du chargement des questions.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 mb-4">
          <Sparkles size={28} />
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800">
          Ton domaine identifié
        </h2>
        <p className="mt-2 text-gray-500 text-sm">
          Voici le résultat de l'analyse de ton profil académique.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-soft mb-5">
        {/* Domaine principal */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 rounded-full px-4 py-1.5 text-xs font-semibold mb-4">
            <TrendingUp size={14} />
            Meilleure correspondance
          </div>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-gray-800 capitalize">
            {domaine_recommande}
          </h3>

          {/* Gauge */}
          <div className="mt-6 max-w-xs mx-auto">
            <div className="flex justify-between text-xs text-gray-400 mb-1.5">
              <span>Correspondance</span>
              <span className="font-bold text-emerald-600">{confidencePercent}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${confidencePercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Top 3 */}
        {top3_domaines && top3_domaines.length > 1 && (
          <div className="border-t border-gray-100 pt-6">
            <h4 className="text-sm font-semibold text-gray-600 mb-3">
              Autres domaines possibles
            </h4>
            <div className="space-y-2.5">
              {top3_domaines
                .filter((d) => d.domaine !== domaine_recommande)
                .map((d, i) => {
                  const pct = Math.round(d.confiance * 100);
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-sm text-gray-600 capitalize w-32 truncate">
                        {d.domaine}
                      </span>
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gold-400 rounded-full transition-all duration-700"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-gray-500 w-10 text-right">
                        {pct}%
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-5">
        <p className="text-sm text-emerald-700">
          <strong>Prochaine étape :</strong> Nous allons te poser quelques questions sur tes centres d'intérêt 
          et ta personnalité pour affiner la recommandation de filières dans le domaine <strong className="capitalize">{domaine_recommande}</strong>.
        </p>
      </div>

      {/* Erreur */}
      {error && attempted && (
        <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="ghost" onClick={prevStep} className="flex-1">
          <ArrowLeft size={16} />
          Modifier mon profil
        </Button>
        <Button
          onClick={handleContinue}
          disabled={isLoading}
          size="lg"
          className="flex-[2]"
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Chargement des questions...
            </>
          ) : (
            <>
              Continuer le questionnaire
              <ArrowRight size={18} />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
