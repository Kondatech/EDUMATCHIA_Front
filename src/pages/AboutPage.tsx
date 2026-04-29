import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Heart,
  Cpu,
  Globe,
  Users,
  Target,
  Zap,
  ShieldCheck,
  Mail,
  MapPin,
} from 'lucide-react';
import { ROUTES } from '@/config/routes.config';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';

/* ─── Section mission ─── */
function Mission() {
  const values = [
    {
      icon: Heart,
      title: 'Accessibilité',
      desc: "L'orientation de qualité ne doit pas être un luxe. EduMatch est gratuit et accessible à tous les bacheliers.",
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      icon: Target,
      title: 'Précision',
      desc: 'Nos recommandations reposent sur des modèles entraînés avec des données réelles du système éducatif burkinabè.',
      color: 'bg-gold-50 text-gold-600',
    },
    {
      icon: ShieldCheck,
      title: 'Confidentialité',
      desc: 'Tes données ne sont ni stockées ni partagées. Ton profil est analysé en temps réel puis oublié.',
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      icon: Globe,
      title: 'Impact local',
      desc: 'Conçu au Burkina Faso, pour le Burkina Faso. Nous connaissons les réalités du terrain et les besoins des étudiants.',
      color: 'bg-gold-50 text-gold-600',
    },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="text-center mb-12">
        <Badge>Nos valeurs</Badge>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800 mt-3">
          Ce qui nous <span className="text-emerald-600">anime</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {values.map((v, i) => {
          const Icon = v.icon;
          return (
            <Card key={i} hover>
              <div className="flex gap-4">
                <div className={`w-11 h-11 rounded-xl ${v.color} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-[15px] text-gray-800 mb-1">{v.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

/* ─── Section tech ─── */
function TechStack() {
  const techs = [
    {
      icon: Cpu,
      title: 'Machine Learning',
      desc: 'Modèles de classification entraînés spécifiquement pour chaque série du bac burkinabè. Prédiction du domaine avec score de confiance.',
    },
    {
      icon: Zap,
      title: 'RAG + Llama 3',
      desc: 'Système de Retrieval Augmented Generation basé sur Llama 3 pour recommander les filières avec une compréhension fine du profil étudiant.',
    },
    {
      icon: Globe,
      title: 'FastAPI + React',
      desc: 'Backend Python performant avec FastAPI. Frontend moderne en React, TypeScript et Tailwind CSS pour une expérience fluide.',
    },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="text-center mb-12">
        <Badge variant="gold">Notre technologie</Badge>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800 mt-3">
          La tech derrière <span className="text-emerald-600">EduMatch</span>
        </h2>
        <p className="mt-3 text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
          EduMatch combine plusieurs technologies d'intelligence artificielle pour offrir des recommandations précises et personnalisées.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {techs.map((t, i) => {
          const Icon = t.icon;
          return (
            <Card key={i} hover>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                i % 2 === 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-gold-50 text-gold-600'
              }`}>
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-[15px] text-gray-800 mb-1.5">{t.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{t.desc}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

/* ─── Section contact ─── */
function Contact() {
  return (
    <section className="py-16 md:py-20">
      <div className="text-center mb-12">
        <Badge>Contact</Badge>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800 mt-3">
          Une question ? <span className="text-emerald-600">Écrivez-nous</span>
        </h2>
      </div>

      <div className="max-w-md mx-auto">
        <Card>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-medium">Email</div>
                <div className="text-sm font-semibold text-gray-800">contact@edumatch.bf</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center flex-shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-medium">Adresse</div>
                <div className="text-sm font-semibold text-gray-800">Ouagadougou, Burkina Faso</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

/* ─── PAGE PRINCIPALE ─── */
export default function AboutPage() {
  return (
    <div className="pt-[68px] min-h-screen bg-cream">
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-600 to-emerald-700 py-16 md:py-20 px-5 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }} />
        <div className="relative z-10 max-w-2xl mx-auto">
          <Badge className="bg-white/15 text-white border-0 mb-5">À propos</Badge>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            L'orientation accessible à tous
          </h1>
          <p className="mt-4 text-emerald-100 text-base md:text-lg leading-relaxed max-w-lg mx-auto">
            EduMatch est une plateforme intelligente d'aide à l'orientation académique, conçue pour accompagner les bacheliers burkinabè dans le choix de leur filière d'étude.
          </p>
        </div>
      </section>

      {/* Le problème */}
      <div className="max-w-4xl mx-auto px-5">
        <section className="py-16 md:py-20">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-soft">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <Badge variant="gold" className="mb-4">Le constat</Badge>
                <h2 className="font-display text-xl md:text-2xl font-bold text-gray-800 leading-tight">
                  Trop d'étudiants font le <span className="text-gold-600">mauvais choix</span>
                </h2>
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                  Au Burkina Faso, le nombre de conseillers d'orientation reste très limité face au nombre croissant de bacheliers chaque année. Beaucoup de nouveaux étudiants choisissent leur filière par défaut, par influence ou par manque d'information.
                </p>
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                  Le résultat : des abandons en cours de cursus, des réorientations tardives et des étudiants qui ne s'épanouissent pas dans leur formation.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { stat: '60%+', label: "des étudiants changent de filière au moins une fois" },
                  { stat: 'Peu', label: "de conseillers d'orientation pour des milliers de bacheliers" },
                  { stat: '1 an', label: "perdu en moyenne lors d'une réorientation" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-warm">
                    <span className="font-display text-xl font-bold text-emerald-600 min-w-[60px]">
                      {item.stat}
                    </span>
                    <span className="text-sm text-gray-600">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Notre solution */}
        <section className="pb-10">
          <div className="text-center mb-10">
            <Badge>Notre solution</Badge>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800 mt-3">
              EduMatch : <span className="text-emerald-600">ton conseiller IA</span>
            </h2>
            <p className="mt-3 text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
              Nous avons développé une plateforme qui reproduit le raisonnement d'un conseiller d'orientation grâce à l'intelligence artificielle. En analysant ton profil académique et tes centres d'intérêt, EduMatch identifie les filières qui te correspondent vraiment.
            </p>
          </div>
        </section>

        <hr className="border-gray-200" />
        <Mission />
        <hr className="border-gray-200" />
        <TechStack />
        <hr className="border-gray-200" />
        <Contact />
      </div>

      {/* CTA final */}
      <section className="bg-emerald-600 py-14 px-5 text-center mt-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
            Teste EduMatch maintenant
          </h2>
          <p className="mt-2 text-emerald-100 text-sm">
            Gratuit, en 5 minutes, propulsé par l'intelligence artificielle.
          </p>
          <Link to={ROUTES.ORIENTATION} className="inline-block mt-6">
            <button className="inline-flex items-center gap-2 bg-white text-emerald-600 px-7 py-3.5 rounded-xl text-[15px] font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-300">
              Commencer mon test d'orientation
              <ArrowRight size={18} />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
