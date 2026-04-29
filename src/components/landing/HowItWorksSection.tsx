import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/config/routes.config';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const STEPS = [
  {
    num: '1',
    title: 'Remplis ton profil',
    desc: 'Indique ta série du bac (A4, C, D, F, G) et tes notes dans les matières clés.',
    color: 'bg-emerald-600',
  },
  {
    num: '2',
    title: "L'IA prédit ton domaine",
    desc: "Notre modèle analyse ton profil et identifie le domaine d'étude qui te correspond.",
    color: 'bg-gold-600',
  },
  {
    num: '3',
    title: 'Réponds aux questions',
    desc: 'Des questions sur tes intérêts et ta personnalité pour affiner la recommandation.',
    color: 'bg-emerald-600',
  },
  {
    num: '4',
    title: 'Découvre tes filières',
    desc: 'Reçois tes filières avec un pourcentage de correspondance. La meilleure est en tête !',
    color: 'bg-gold-600',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-warm py-20 md:py-24 px-5">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="Comment ça marche ?"
          title="4 étapes vers"
          highlight="ton avenir"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-200 p-7 relative group transition-all duration-300 hover:-translate-y-1 hover:shadow-hover hover:border-emerald-200"
            >
              {/* Step number */}
              <div
                className={`w-10 h-10 rounded-xl ${step.color} text-white flex items-center justify-center font-display font-bold text-lg mb-5`}
              >
                {step.num}
              </div>

              <h3 className="font-body text-[16px] font-bold text-gray-800 mb-1.5">
                {step.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>

              {/* Connector line (hidden on last + mobile) */}
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-gray-300 z-10">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to={ROUTES.ORIENTATION}>
            <Button size="lg">
              Commencer maintenant
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
