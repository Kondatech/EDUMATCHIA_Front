import Card from '@/components/ui/Card';
import SectionHeading from '@/components/ui/SectionHeading';

const TESTIMONIALS = [
  {
    name: 'Amina O.',
    context: 'Série D — Ouagadougou',
    text: "Grâce à EduMatch, j'ai découvert que les sciences de l'environnement me correspondaient mieux que la médecine. Je suis maintenant en 2ème année et je ne regrette rien !",
  },
  {
    name: 'Ibrahim K.',
    context: 'Série C — Bobo-Dioulasso',
    text: "Le test m'a recommandé le Génie Logiciel à 89%. J'étais sceptique au début mais j'ai tenté, et aujourd'hui c'est ma passion.",
  },
  {
    name: 'Fatima S.',
    context: 'Série G — Koudougou',
    text: "En 5 minutes j'avais mes résultats. Le rapport PDF m'a aidé à convaincre mes parents de me laisser choisir la gestion des ressources humaines.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-warm py-20 md:py-24 px-5">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="Témoignages"
          title="Ils ont trouvé"
          highlight="leur voie"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <Card key={i}>
              {/* Quote mark */}
              <span className="absolute top-3 right-5 font-display text-5xl text-emerald-100 leading-none select-none">
                "
              </span>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className="text-gold-400 text-sm">&#9733;</span>
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-gray-700 leading-relaxed italic mb-5">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="border-t border-gray-100 pt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-bold text-[13px] text-gray-800">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.context}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
