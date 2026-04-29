import { Link } from 'react-router-dom';
import {
  BookOpen,
  GraduationCap,
  Lightbulb,
  Building2,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Target,
  ChevronDown,
  RotateCcw,
  Briefcase,
  Brain,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { ROUTES } from '@/config/routes.config';
import Badge from '@/components/ui/Badge';

/* ═══════════════════════════════════════════════
   DONNÉES DES SÉRIES — Domaines + 3 filières chacun
   ═══════════════════════════════════════════════ */

interface FiliereInfo {
  nom: string;
  desc: string;
  debouches: string;
}

interface DomaineInfo {
  nom: string;
  filieres: FiliereInfo[];
}

interface SerieData {
  code: string;
  name: string;
  matieres: string;
  domaines: DomaineInfo[];
}

const SERIES_DATA: SerieData[] = [
  {
    code: 'A4',
    name: 'Lettres et Philosophie',
    matieres: 'Français, Philosophie, Anglais, Histoire-Géo',
    domaines: [
      {
        nom: 'Littérature',
        filieres: [
          { nom: 'Lettres Modernes', desc: 'Étude approfondie de la langue française, littérature et analyse critique.', debouches: 'Enseignant, Journaliste, Écrivain' },
          { nom: 'Communication', desc: 'Techniques de communication, médias, relations publiques.', debouches: 'Chargé de communication, Attaché de presse' },
          { nom: 'Journalisme', desc: 'Rédaction, investigation, traitement de l\'information.', debouches: 'Reporter, Rédacteur, Présentateur' },
        ],
      },
      {
        nom: 'Éducation',
        filieres: [
          { nom: 'Sciences de l\'Éducation', desc: 'Pédagogie, psychologie de l\'apprentissage, didactique.', debouches: 'Enseignant, Conseiller pédagogique, Inspecteur' },
          { nom: 'Langues Étrangères', desc: 'Maîtrise de l\'anglais et autres langues, traduction.', debouches: 'Traducteur, Interprète, Prof de langues' },
          { nom: 'Histoire-Géographie', desc: 'Étude des civilisations, du territoire et des sociétés.', debouches: 'Enseignant, Chercheur, Archiviste' },
        ],
      },
    ],
  },
  {
    code: 'C',
    name: 'Maths et Sciences Physiques',
    matieres: 'Mathématiques, Physique-Chimie, SVT',
    domaines: [
      {
        nom: 'Technologie',
        filieres: [
          { nom: 'Génie Logiciel', desc: 'Conception et développement d\'applications et systèmes informatiques.', debouches: 'Développeur, Architecte logiciel, CTO' },
          { nom: 'Réseaux & Télécoms', desc: 'Administration des réseaux, cybersécurité, infrastructures.', debouches: 'Admin réseau, Expert cybersécurité' },
          { nom: 'Data Science', desc: 'Analyse de données massives, intelligence artificielle, statistiques.', debouches: 'Data analyst, Data scientist, Ingénieur IA' },
        ],
      },
      {
        nom: 'Science',
        filieres: [
          { nom: 'Mathématiques', desc: 'Maths pures et appliquées, modélisation, statistiques avancées.', debouches: 'Chercheur, Actuaire, Enseignant' },
          { nom: 'Physique', desc: 'Mécanique, optique, électromagnétisme, physique nucléaire.', debouches: 'Ingénieur R&D, Chercheur, Enseignant' },
          { nom: 'Chimie', desc: 'Chimie organique, minérale, biochimie, sciences des matériaux.', debouches: 'Chimiste industriel, Chercheur, Pharmacien' },
        ],
      },
    ],
  },
  {
    code: 'D',
    name: 'Sciences de la Vie et de la Terre',
    matieres: 'SVT, Mathématiques, Physique-Chimie',
    domaines: [
      {
        nom: 'Santé',
        filieres: [
          { nom: 'Médecine', desc: 'Formation médicale complète : anatomie, pathologie, clinique.', debouches: 'Médecin généraliste, Spécialiste, Chirurgien' },
          { nom: 'Pharmacie', desc: 'Sciences pharmaceutiques, chimie des médicaments.', debouches: 'Pharmacien, Chercheur pharma, Biologiste' },
          { nom: 'Sciences Infirmières', desc: 'Soins de santé, gestion des patients, santé communautaire.', debouches: 'Infirmier, Sage-femme, Cadre de santé' },
        ],
      },
      {
        nom: 'Science',
        filieres: [
          { nom: 'Agronomie', desc: 'Sciences agricoles, production végétale et animale, agro-industrie.', debouches: 'Ingénieur agronome, Conseiller agricole' },
          { nom: 'Biologie', desc: 'Biologie cellulaire, génétique, écologie, microbiologie.', debouches: 'Biologiste, Chercheur, Environnementaliste' },
          { nom: 'Environnement', desc: 'Gestion des ressources naturelles, développement durable.', debouches: 'Expert environnement, Chargé d\'études' },
        ],
      },
    ],
  },
  {
    code: 'F',
    name: 'Techniques Industrielles',
    matieres: 'Mathématiques, Physique, Techniques industrielles',
    domaines: [
      {
        nom: 'Technique',
        filieres: [
          { nom: 'Génie Civil', desc: 'Construction, structures, bâtiments, ouvrages d\'art.', debouches: 'Ingénieur BTP, Chef de chantier, Architecte' },
          { nom: 'Génie Électrique', desc: 'Électricité industrielle, automatisme, énergies renouvelables.', debouches: 'Électricien industriel, Ingénieur énergie' },
          { nom: 'Génie Mécanique', desc: 'Conception mécanique, usinage, maintenance industrielle.', debouches: 'Ingénieur mécanique, Technicien maintenance' },
        ],
      },
      {
        nom: 'Technologie',
        filieres: [
          { nom: 'Électronique', desc: 'Circuits, systèmes embarqués, télécommunications.', debouches: 'Technicien électronique, Ingénieur télécoms' },
          { nom: 'Informatique Industrielle', desc: 'Programmation d\'automates, supervision, IoT.', debouches: 'Automaticien, Ingénieur systèmes embarqués' },
          { nom: 'Énergie Renouvelable', desc: 'Solaire, éolien, biomasse, efficacité énergétique.', debouches: 'Ingénieur solaire, Conseiller énergie' },
        ],
      },
    ],
  },
  {
    code: 'G',
    name: 'Techniques de Gestion',
    matieres: 'Gestion, Comptabilité, Mathématiques, Français',
    domaines: [
      {
        nom: 'Finance',
        filieres: [
          { nom: 'Comptabilité & Audit', desc: 'Tenue des comptes, contrôle financier, audit interne et externe.', debouches: 'Comptable, Auditeur, Expert-comptable' },
          { nom: 'Finance & Banque', desc: 'Gestion financière, marchés financiers, crédit bancaire.', debouches: 'Analyste financier, Banquier, Gestionnaire' },
          { nom: 'Marketing & Commerce', desc: 'Stratégie commerciale, vente, études de marché.', debouches: 'Responsable marketing, Commercial, Brand manager' },
        ],
      },
      {
        nom: 'Administratifs',
        filieres: [
          { nom: 'Gestion des RH', desc: 'Recrutement, formation, gestion du personnel.', debouches: 'DRH, Chargé de recrutement, Formateur' },
          { nom: 'Management', desc: 'Gestion d\'entreprise, stratégie, leadership organisationnel.', debouches: 'Manager, Chef d\'entreprise, Consultant' },
          { nom: 'Logistique & Transport', desc: 'Supply chain, gestion des stocks, transport international.', debouches: 'Logisticien, Responsable supply chain' },
        ],
      },
    ],
  },
];

/* ═══════════════════════════════════════════════
   FLIP CARD — Style simple (ancien design)
   ═══════════════════════════════════════════════ */

function FlipCard({ serie, index }: { serie: SerieData; index: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="cursor-pointer"
      style={{ perspective: '1000px' }}
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className="relative w-full transition-transform duration-700"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* ── FACE AVANT — Ancien style simple ── */}
        <div
          className="rounded-xl border border-gray-200 bg-white hover:border-emerald-200 hover:shadow-soft transition-all"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="p-5 md:p-6">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-extrabold text-lg flex-shrink-0 ${
                index % 2 === 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-gold-50 text-gold-600'
              }`}>
                {serie.code}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-base text-gray-800">{serie.name}</h3>
                <div className="mt-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Matières principales</span>
                  <p className="text-sm text-gray-600 mt-0.5">{serie.matieres}</p>
                </div>
                <div className="mt-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Domaines</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {serie.domaines.map((d) => (
                      <span key={d.nom} className="text-[11px] font-medium bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full">
                        {d.nom}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Hint */}
            <div className="flex items-center justify-center gap-1.5 text-gray-400 text-xs mt-4 pt-3 border-t border-gray-100">
              <RotateCcw size={11} />
              <span>Clique pour voir les filières et débouchés</span>
            </div>
          </div>
        </div>

        {/* ── FACE ARRIÈRE — Domaines avec 3 filières chacun ── */}
        <div
          className="absolute inset-0 rounded-xl border border-gray-200 bg-white overflow-y-auto"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="p-5 md:p-6">
            {/* Header */}
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${
                index % 2 === 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-gold-50 text-gold-600'
              }`}>
                {serie.code}
              </div>
              <div>
                <div className="font-bold text-sm text-gray-800">Série {serie.code}</div>
                <div className="text-[11px] text-gray-400">Filières et débouchés</div>
              </div>
            </div>

            {/* Domaines */}
            {serie.domaines.map((domaine, di) => (
              <div key={domaine.nom} className={di > 0 ? 'mt-5' : ''}>
                {/* Nom du domaine */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-4 bg-emerald-500 rounded-full" />
                  <span className="font-bold text-sm text-gray-800">{domaine.nom}</span>
                </div>

                {/* 3 filières */}
                <div className="space-y-2 ml-3.5">
                  {domaine.filieres.map((filiere, fi) => (
                    <div key={fi} className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                      <div className="font-semibold text-xs text-gray-800">{filiere.nom}</div>
                      <p className="text-[11px] text-gray-500 leading-relaxed mt-0.5">{filiere.desc}</p>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <Briefcase size={10} className="text-gold-500" />
                        <span className="text-[10px] text-gold-600 font-medium">{filiere.debouches}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Hint retour */}
            <div className="flex items-center justify-center gap-1.5 text-gray-400 text-xs mt-4 pt-3 border-t border-gray-100">
              <RotateCcw size={11} />
              <span>Clique pour retourner</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Section : Comment fonctionne EduMatch
   ═══════════════════════════════════════════════ */

function HowEduMatchWorks() {
  const steps = [
    { icon: BookOpen, num: '01', title: 'Tu renseignes ton profil', desc: 'Ta série du bac, tes notes dans les matières clés et ta mention.', color: 'bg-emerald-600' },
    { icon: Brain, num: '02', title: "L'IA identifie ton domaine", desc: 'Notre modèle de machine learning prédit le domaine qui correspond à ton profil.', color: 'bg-gold-600' },
    { icon: Target, num: '03', title: 'Tu réponds aux questions', desc: 'Des questions sur tes centres d\'intérêt et ta personnalité pour affiner.', color: 'bg-emerald-600' },
    { icon: GraduationCap, num: '04', title: 'Tu reçois tes filières', desc: 'Des filières recommandées par notre système RAG basé sur Llama 3.', color: 'bg-gold-600' },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="text-center mb-12">
        <Badge>Comment fonctionne EduMatch ?</Badge>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800 mt-3">
          Un processus <span className="text-emerald-600">simple et précis</span>
        </h2>
      </div>

      <div className="relative max-w-2xl mx-auto">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block" />
        <div className="space-y-5">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="flex gap-4 items-start">
                <div className={`w-12 h-12 rounded-xl ${step.color} text-white flex items-center justify-center flex-shrink-0 relative z-10 shadow-md`}>
                  <Icon size={20} />
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-4 flex-1 hover:border-emerald-200 hover:shadow-soft transition-all duration-300">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Étape {step.num}</span>
                  <h3 className="font-bold text-sm text-gray-800 mt-0.5">{step.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   Section : Pourquoi bien s'orienter
   ═══════════════════════════════════════════════ */

function WhyOrientation() {
  const items = [
    { icon: CheckCircle2, title: 'Éviter les abandons', desc: 'Un mauvais choix est la première cause d\'abandon universitaire.', positive: true },
    { icon: Clock, title: 'Gagner du temps', desc: 'Changer de filière = une année perdue. Bien s\'orienter c\'est avancer plus vite.', positive: true },
    { icon: Lightbulb, title: 'Découvrir tes forces', desc: 'L\'IA peut révéler des domaines auxquels tu n\'avais pas pensé.', positive: true },
    { icon: AlertTriangle, title: 'Éviter le choix par défaut', desc: '"Tout le monde y va" n\'est pas une raison. Ton profil est unique.', positive: false },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="text-center mb-12">
        <Badge variant="gold">Pourquoi c'est important</Badge>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800 mt-3">
          L'importance de <span className="text-emerald-600">bien s'orienter</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 hover:border-emerald-200 hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                item.positive ? 'bg-emerald-50 text-emerald-600' : 'bg-gold-50 text-gold-600'
              }`}>
                <Icon size={20} />
              </div>
              <h3 className="font-bold text-sm text-gray-800 mb-1">{item.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   Section : Séries du bac — FLIP CARDS (style ancien)
   ═══════════════════════════════════════════════ */

function SeriesExplained() {
  return (
    <section className="py-16 md:py-20">
      <div className="text-center mb-12">
        <Badge>Les séries du bac</Badge>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800 mt-3">
          Comprendre <span className="text-emerald-600">ta série</span>
        </h2>
        <p className="mt-3 text-gray-500 text-sm max-w-lg mx-auto">
          Clique sur une carte pour découvrir les domaines, filières et débouchés de chaque série.
        </p>
      </div>
      <div className="space-y-4 max-w-3xl mx-auto">
        {SERIES_DATA.map((serie, i) => (
          <FlipCard key={serie.code} serie={serie} index={i} />
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   Section : Universités
   ═══════════════════════════════════════════════ */

function UniversitySystem() {
  const universities = [
    { name: 'Université Joseph Ki-Zerbo', city: 'Ouagadougou', desc: 'La plus grande du pays. Sciences, lettres, droit, économie, santé.', color: 'bg-emerald-50 text-emerald-600' },
    { name: 'Université Nazi Boni', city: 'Bobo-Dioulasso', desc: 'Agronomie, santé et sciences appliquées.', color: 'bg-gold-50 text-gold-600' },
    { name: 'Université Thomas Sankara', city: 'Ouagadougou', desc: 'Sciences juridiques, politiques et économiques.', color: 'bg-emerald-50 text-emerald-600' },
    { name: 'Université Norbert Zongo', city: 'Koudougou', desc: 'Sciences de l\'éducation, lettres et sciences humaines.', color: 'bg-gold-50 text-gold-600' },
    { name: 'Institut 2IE', city: 'Ouagadougou', desc: 'Excellence en ingénierie de l\'eau et de l\'environnement.', color: 'bg-emerald-50 text-emerald-600' },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="text-center mb-12">
        <Badge>Système universitaire</Badge>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800 mt-3">
          Les universités du <span className="text-emerald-600">Burkina Faso</span>
        </h2>
      </div>
      <div className="space-y-3 max-w-3xl mx-auto">
        {universities.map((uni, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 flex items-start gap-3 hover:border-emerald-200 hover:shadow-soft transition-all duration-300">
            <div className={`w-10 h-10 rounded-xl ${uni.color} flex items-center justify-center flex-shrink-0`}>
              <Building2 size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-sm text-gray-800">{uni.name}</h3>
                <span className="text-[10px] font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{uni.city}</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{uni.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   Section : FAQ
   ═══════════════════════════════════════════════ */

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = [
    { q: 'Est-ce que EduMatch est gratuit ?', a: 'Oui, entièrement gratuit. Notre mission est de rendre l\'orientation accessible à tous.' },
    { q: 'Comment l\'IA connaît mon orientation idéale ?', a: 'Notre modèle est entraîné sur des données réelles d\'étudiants burkinabè pour identifier les domaines où tu as le plus de chances de réussir.' },
    { q: 'Le résultat est-il fiable à 100% ?', a: 'L\'IA est un outil d\'aide. Discute des résultats avec tes parents, professeurs et conseillers.' },
    { q: 'Quelles séries sont supportées ?', a: 'Toutes : A4, C, D, F et G. Chaque série a son propre modèle.' },
    { q: 'Mes données sont-elles protégées ?', a: 'Oui. Rien n\'est stocké ni partagé. L\'analyse est en temps réel.' },
    { q: 'Je peux refaire le test ?', a: 'Autant de fois que tu veux !' },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="text-center mb-12">
        <Badge>FAQ</Badge>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800 mt-3">
          Questions <span className="text-emerald-600">fréquentes</span>
        </h2>
      </div>
      <div className="max-w-2xl mx-auto space-y-2.5">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-emerald-200 transition-all">
              <button onClick={() => setOpenIndex(isOpen ? null : i)} className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50/50 transition-colors">
                <span className="font-semibold text-sm text-gray-800 pr-4">{faq.q}</span>
                <ChevronDown size={16} className={`text-gray-400 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-emerald-500' : ''}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="px-4 pb-4 text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PAGE PRINCIPALE
   ═══════════════════════════════════════════════ */

export default function GuidePage() {
  return (
    <div className="pt-[68px] min-h-screen bg-cream">
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-600 to-emerald-700 py-16 md:py-20 px-5 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }} />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-white/15 rounded-full px-3.5 py-1 mb-5">
            <Sparkles size={14} className="text-emerald-200" />
            <span className="text-emerald-100 text-xs font-semibold">Guide d'orientation</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Tout savoir pour bien s'orienter
          </h1>
          <p className="mt-4 text-emerald-100 text-base md:text-lg leading-relaxed max-w-lg mx-auto">
            Comprends le système universitaire burkinabè, découvre les séries du bac et fais le meilleur choix pour ton avenir.
          </p>
          <Link to={ROUTES.ORIENTATION} className="inline-block mt-8">
            <button className="inline-flex items-center gap-2.5 bg-white text-emerald-600 px-7 py-3.5 rounded-xl text-[15px] font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
              Commencer mon test
              <ArrowRight size={18} />
            </button>
          </Link>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5">
        <HowEduMatchWorks />
        <div className="border-t border-gray-200" />
        <WhyOrientation />
        <div className="border-t border-gray-200" />
        <SeriesExplained />
        <div className="border-t border-gray-200" />
        <UniversitySystem />
        <div className="border-t border-gray-200" />
        <FAQ />
      </div>

      {/* CTA */}
      <section className="bg-emerald-600 py-14 px-5 text-center mt-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Prêt à découvrir ta voie ?</h2>
          <p className="mt-2 text-emerald-100 text-sm">Gratuit, en 5 minutes, propulsé par l'IA.</p>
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
