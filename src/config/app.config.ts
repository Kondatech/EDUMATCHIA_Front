export const APP_CONFIG = {
  name: 'EduMatch',
  tagline: 'Ton orientation intelligente',
  description: 'Plateforme intelligente d\'orientation académique pour les bacheliers burkinabè.',
  
  // Séries du bac supportées
  SERIES: [
    { code: 'A4' as const, name: 'Série A4', desc: 'Lettres et philosophie' },
    { code: 'C' as const, name: 'Série C', desc: 'Mathématiques et sciences physiques' },
    { code: 'D' as const, name: 'Série D', desc: 'Sciences de la vie et de la terre' },
    { code: 'F' as const, name: 'Série F', desc: 'Techniques industrielles' },
    { code: 'G' as const, name: 'Série G', desc: 'Techniques de gestion' },
  ],

  // Matières par série (pour adapter le formulaire)
  MATIERES_PAR_SERIE: {
    A4: ['francais', 'philosophie', 'anglais', 'histoire_geo'],
    C: ['math', 'physique', 'svt', 'francais', 'anglais', 'philosophie'],
    D: ['svt', 'math', 'physique', 'francais', 'anglais', 'philosophie'],
    F: ['math', 'physique', 'francais', 'anglais'],
    G: ['math', 'francais', 'anglais'],
  } as Record<string, string[]>,

  // Labels français pour les matières
  MATIERE_LABELS: {
    math: 'Mathématiques',
    physique: 'Physique-Chimie',
    svt: 'SVT',
    francais: 'Français',
    anglais: 'Anglais',
    philosophie: 'Philosophie',
    histoire_geo: 'Histoire-Géographie',
  } as Record<string, string>,

  // Mentions du bac
  MENTIONS: [
    { value: 'passable', label: 'Passable' },
    { value: 'assez_bien', label: 'Assez Bien' },
    { value: 'bien', label: 'Bien' },
    { value: 'tres_bien', label: 'Très Bien' },
  ],
} as const;
