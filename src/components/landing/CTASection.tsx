import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/config/routes.config';

export default function CTASection() {
  return (
    <section className="bg-emerald-600 py-16 md:py-20 px-5 text-center relative overflow-hidden">
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 max-w-xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
          Prêt à découvrir ta voie ?
        </h2>
        <p className="mt-3 text-white/80 text-base leading-relaxed">
          Gratuit, en 5 minutes, propulsé par l'intelligence artificielle.
        </p>
        <Link
          to={ROUTES.ORIENTATION}
          className="inline-flex items-center gap-2.5 bg-white text-emerald-600 px-8 py-4 rounded-xl text-[15px] font-bold mt-8 shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-300"
        >
          Commencer mon test d'orientation
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
