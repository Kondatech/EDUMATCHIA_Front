import { Brain, Percent, Target, Clock, FileText, BookOpen } from 'lucide-react';
import Card from '@/components/ui/Card';
import SectionHeading from '@/components/ui/SectionHeading';

const FEATURES = [
  {
    icon: Brain,
    title: 'Intelligence artificielle',
    desc: 'Notre IA analyse tes notes et ta série de bac pour des recommandations précises et personnalisées.',
    accent: 'emerald' as const,
  },
  {
    icon: Percent,
    title: 'Score de correspondance',
    desc: 'Chaque filière recommandée vient avec un pourcentage précis. Plus le score est haut, plus elle te correspond.',
    accent: 'gold' as const,
  },
  {
    icon: Target,
    title: 'Domaine + filières',
    desc: "D'abord ton domaine d'étude, puis les filières spécifiques. Une orientation en deux niveaux de précision.",
    accent: 'emerald' as const,
  },
  {
    icon: Clock,
    title: 'Résultat en 5 minutes',
    desc: 'Réponds aux questions et découvre ton orientation idéale en quelques minutes. Simple et rapide.',
    accent: 'gold' as const,
  },
  {
    icon: FileText,
    title: 'Rapport PDF complet',
    desc: 'Télécharge un rapport détaillé à montrer à tes parents avec toutes tes recommandations et statistiques.',
    accent: 'emerald' as const,
  },
  {
    icon: BookOpen,
    title: 'Adapté au Burkina Faso',
    desc: 'Conçu pour le système éducatif burkinabè : séries A4, C, D, F, G et toutes les universités du pays.',
    accent: 'gold' as const,
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-white py-20 md:py-24 px-5">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="Pourquoi EduMatch ?"
          title="L'orientation"
          highlight="réinventée"
          subtitle="Fini les choix à l'aveugle. Notre plateforme combine IA et données réelles pour te guider."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            const isEmerald = feature.accent === 'emerald';

            return (
              <Card key={i} hover>
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                    isEmerald
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-gold-50 text-gold-600'
                  }`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="font-body text-[16px] font-bold text-gray-800 mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
