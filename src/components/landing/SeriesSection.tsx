import { Check, ChevronRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { APP_CONFIG } from '@/config/app.config';

const CHECK_ITEMS = [
  "Modèles d'IA spécialisés par série",
  'Prise en compte de la mention au bac',
  'Universités burkinabè référencées',
];

export default function SeriesSection() {
  return (
    <section className="bg-white py-20 md:py-24 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text */}
          <div>
            <SectionHeading
              badge="Couverture complète"
              title="Toutes les séries du"
              highlight="bac burkinabè"
              subtitle="Chaque série possède son propre modèle d'IA entraîné spécifiquement. Tes notes sont pondérées selon les critères réels de chaque filière."
              center={false}
            />

            <div className="flex flex-col gap-3 mt-8">
              {CHECK_ITEMS.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Check size={13} strokeWidth={3} />
                  </div>
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Series cards */}
          <div className="flex flex-col gap-2.5">
            {APP_CONFIG.SERIES.map((serie, i) => (
              <div
                key={serie.code}
                className="flex items-center gap-3.5 p-4 rounded-xl bg-warm border border-transparent hover:border-emerald-200 hover:translate-x-1 transition-all duration-250 cursor-default"
              >
                {/* Badge */}
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center font-extrabold text-sm ${
                    i % 2 === 0
                      ? 'bg-emerald-100 text-emerald-600'
                      : 'bg-gold-100 text-gold-600'
                  }`}
                >
                  {serie.code}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm text-gray-800">{serie.name}</div>
                  <div className="text-xs text-gray-500 truncate">{serie.desc}</div>
                </div>

                <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
