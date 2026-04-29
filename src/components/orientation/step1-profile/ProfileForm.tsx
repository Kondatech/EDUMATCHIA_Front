import { useState } from 'react';
import { BookOpen, ArrowRight, Loader2 } from 'lucide-react';
import { useOrientationStore } from '@/stores/orientation.store';
import { orientationService } from '@/services/orientation.service';
import { APP_CONFIG } from '@/config/app.config';
import Button from '@/components/ui/Button';
import type { SerieBac, DomaineRequest } from '@/types/orientation.types';

export default function ProfileForm() {
  const {
    serieBac,
    mentionBac,
    notes,
    setSerieBac,
    setMentionBac,
    setNote,
    setDomaineResult,
    setLoading,
    setError,
    nextStep,
    isLoading,
    error,
  } = useOrientationStore();

  const [localError, setLocalError] = useState<string | null>(null);

  // Matières dynamiques selon la série sélectionnée
  const matieres = serieBac
    ? APP_CONFIG.MATIERES_PAR_SERIE[serieBac] || []
    : [];

  const handleSubmit = async () => {
    // Validation
    if (!serieBac) {
      setLocalError('Veuillez sélectionner votre série du bac.');
      return;
    }

    // Vérifier que au moins une note est remplie
    const hasNotes = Object.values(notes).some((n) => n > 0);
    if (!hasNotes) {
      setLocalError('Veuillez renseigner au moins une note.');
      return;
    }

    setLocalError(null);
    setError(null);
    setLoading(true);

    try {
      const request: DomaineRequest = {
        serie_bac: serieBac,
        mention_bac: mentionBac || undefined,
        ...notes,
      };

      const result = await orientationService.predictDomain(request);
      setDomaineResult(result);
      nextStep();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Erreur lors de l'analyse. Veuillez réessayer.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Titre */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 mb-4">
          <BookOpen size={28} />
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800">
          Ton profil académique
        </h2>
        <p className="mt-2 text-gray-500 text-sm">
          Indique ta série du bac et tes notes pour que notre IA analyse ton profil.
        </p>
      </div>

      {/* Formulaire */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-soft">
        {/* Série du bac */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Quelle est ta série du bac ? <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
            {APP_CONFIG.SERIES.map((serie) => (
              <button
                key={serie.code}
                onClick={() => setSerieBac(serie.code as SerieBac)}
                className={`relative p-3 rounded-xl border-2 text-center transition-all duration-200 ${
                  serieBac === serie.code
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-200 hover:bg-emerald-50/50'
                }`}
              >
                <div className="font-bold text-lg">{serie.code}</div>
                <div className="text-[10px] mt-0.5 leading-tight opacity-70">
                  {serie.desc.split(' ').slice(0, 2).join(' ')}
                </div>
                {serieBac === serie.code && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Mention */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Mention obtenue <span className="text-gray-400 font-normal">(optionnel)</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {APP_CONFIG.MENTIONS.map((mention) => (
              <button
                key={mention.value}
                onClick={() => setMentionBac(mention.value)}
                className={`py-2.5 px-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                  mentionBac === mention.value
                    ? 'border-gold-500 bg-gold-50 text-gold-700'
                    : 'border-gray-200 text-gray-500 hover:border-gold-200'
                }`}
              >
                {mention.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notes dynamiques */}
        {serieBac && matieres.length > 0 && (
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Tes notes au bac <span className="text-red-400">*</span>
            </label>
            <p className="text-xs text-gray-400 mb-4">
              Renseigne tes moyennes sur 20. Les matières affichées correspondent à ta série {serieBac}.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {matieres.map((matiere) => (
                <div key={matiere} className="relative">
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">
                    {APP_CONFIG.MATIERE_LABELS[matiere] || matiere}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min={0}
                      max={20}
                      step={0.5}
                      value={notes[matiere] || ''}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        if (!isNaN(val) && val >= 0 && val <= 20) {
                          setNote(matiere, val);
                        } else if (e.target.value === '') {
                          setNote(matiere, 0);
                        }
                      }}
                      placeholder="0"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-800 text-sm font-medium placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                      /20
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Erreurs */}
        {(localError || error) && (
          <div className="mb-6 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
            {localError || error}
          </div>
        )}

        {/* Submit */}
        <Button
          onClick={handleSubmit}
          disabled={isLoading || !serieBac}
          isLoading={isLoading}
          size="lg"
          className="w-full"
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Analyse en cours...
            </>
          ) : (
            <>
              Analyser mon profil
              <ArrowRight size={18} />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
