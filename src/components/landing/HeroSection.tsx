import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { ROUTES } from '@/config/routes.config';

// Remplacez par vos vraies images
const SLIDES = [
  {
    img: 'src/assets/images/image_1.jpg',
    tag: 'Orientation intelligente',
    title: 'Trouve ta voie,',
    highlight: 'construis ton avenir',
    sub: 'Notre intelligence artificielle analyse ton profil académique et te recommande les filières universitaires qui te correspondent vraiment.',
  },
  {
    img: 'src/assets/images/image_2.jpg',
    tag: 'Résultats précis',
    title: 'Plus de 50 filières',
    highlight: 'analysées pour toi',
    sub: 'Informatique, droit, gestion, sciences… Notre système couvre tout le paysage universitaire burkinabè.',
  },
  {
    img: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=1400&q=80',
    tag: 'Rapide et gratuit',
    title: 'Ton résultat en',
    highlight: '5 minutes',
    sub: 'Réponds à quelques questions et découvre les filières faites pour toi avec un pourcentage de correspondance.',
  },
];

const STATS = [
  { value: '500+', label: 'Étudiants orientés' },
  { value: '95%', label: 'Satisfaction' },
  { value: '5 min', label: 'Pour ton résultat' },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning]);

  const next = useCallback(() => {
    goTo((current + 1) % SLIDES.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + SLIDES.length) % SLIDES.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
      {/* ── Image layers ── */}
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 bg-cover bg-center transition-all duration-[1200ms] ease-out"
          style={{
            backgroundImage: `url(${slide.img})`,
            opacity: i === current ? 1 : 0,
            transform: i === current ? 'scale(1)' : 'scale(1.08)',
            transitionProperty: 'opacity, transform',
            transitionDuration: '1200ms, 6000ms',
          }}
        />
      ))}

      {/* ── Overlay central (plus sombre au centre pour lisibilité) ── */}
      <div className="absolute inset-0 bg-black/50" />

      {/* ── Content — CENTRÉ ── */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 h-full flex items-center justify-center">
        <div className="text-center">
          {/* Slide content */}
          <div className="relative min-h-[260px] md:min-h-[240px]">
            {SLIDES.map((slide, i) => (
              <div
                key={i}
                className="transition-all duration-700 ease-out"
                style={{
                  position: i === 0 ? 'relative' : 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  opacity: i === current ? 1 : 0,
                  transform: i === current ? 'translateY(0)' : 'translateY(24px)',
                  pointerEvents: i === current ? 'auto' : 'none',
                }}
              >
                {/* Tag */}
                <div className="inline-flex items-center gap-1.5 bg-emerald-600/20 border border-emerald-500/30 rounded-full px-3.5 py-1 mb-6">
                  <Sparkles size={14} className="text-emerald-400" />
                  <span className="text-emerald-400 text-xs font-semibold tracking-wide">
                    {slide.tag}
                  </span>
                </div>

                {/* Title */}
                <h1 className="font-display text-4xl md:text-5xl lg:text-[60px] font-bold text-white leading-[1.1]">
                  {slide.title}
                  <br />
                  <span className="text-emerald-400">{slide.highlight}</span>
                </h1>

                {/* Subtitle */}
                <p className="mt-5 text-white/75 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                  {slide.sub}
                </p>
              </div>
            ))}
          </div>

          {/* CTA buttons — centrés */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link
              to={ROUTES.ORIENTATION}
              className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white px-7 py-3.5 rounded-xl text-[15px] font-semibold shadow-emerald hover:shadow-hover transition-all duration-300 hover:-translate-y-0.5"
            >
              Tester mon orientation
              <ArrowRight size={18} />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3.5 rounded-xl text-[15px] font-medium border border-white/15 backdrop-blur-sm transition-all duration-300"
            >
              <Play size={16} fill="currentColor" />
              Comment ça marche
            </a>
          </div>

          {/* Stats — centrées */}
          <div className="flex flex-wrap justify-center gap-10 mt-12">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl md:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-white/50 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Navigation arrows ── */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-200"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-200"
      >
        <ChevronRight size={22} />
      </button>

      {/* ── Dots ── */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all duration-400 ${
              i === current
                ? 'w-7 bg-emerald-400'
                : 'w-2 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
