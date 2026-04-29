# EduMatch Frontend

Plateforme intelligente d'orientation académique pour les bacheliers burkinabè.

## Stack technique

- **React 18** + **TypeScript**
- **Vite 6** (build tool)
- **Tailwind CSS 3** (styling)
- **React Router 6** (navigation)
- **Zustand** (state management)
- **Axios** (appels API)
- **Framer Motion** (animations)
- **Lucide React** (icônes)

## Installation

```bash
# 1. Aller dans le dossier du projet
cd edumatch-frontend

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur **http://localhost:5173**

## Configuration

Le fichier `.env` contient l'URL de votre API FastAPI :

```
VITE_API_URL=http://localhost:8000
```

Modifiez-le si votre backend tourne sur un autre port.

## Structure du projet

```
src/
├── components/
│   ├── ui/           → Composants réutilisables (Button, Card, Badge...)
│   ├── layout/       → Header, Footer, RootLayout
│   ├── landing/      → Sections de la page d'accueil
│   ├── orientation/  → Composants du test (step1, step2, step3)
│   ├── guide/        → Composants de la page Guide
│   └── about/        → Composants de la page À propos
├── pages/            → Pages (LandingPage, OrientationPage, etc.)
├── config/           → Configuration (routes, API, constantes)
├── types/            → Types TypeScript
├── services/         → Appels API (orientation.service.ts)
├── stores/           → État global Zustand
├── hooks/            → Hooks personnalisés
├── lib/              → Utilitaires (cn, validators)
└── assets/           → Images, fonts
```

## Endpoints API connectés

| Méthode | Endpoint           | Description                    |
|---------|--------------------|--------------------------------|
| POST    | /predict-domain    | Prédiction du domaine d'étude  |
| POST    | /predict-filieres  | Recommandation de filières     |
| GET     | /health            | État des modèles               |

## Pages

| Route         | Page              | Description                     |
|---------------|-------------------|---------------------------------|
| /             | LandingPage       | Page d'accueil                  |
| /orientation  | OrientationPage   | Test d'orientation (3 étapes)   |
| /guide        | GuidePage         | Guide du système universitaire  |
| /a-propos     | AboutPage         | Présentation du projet          |

## Palette de couleurs

- **Émeraude (#059669)** — Couleur principale
- **Or (#D97706)** — Accent secondaire
- **Crème (#FAFAF7)** — Fond général

## Prochaines étapes

1. ✅ Fondation (config, routing, types, services, store)
2. 🔲 Landing page (hero carousel, features, how it works)
3. 🔲 Page Orientation (étapes 1, 2, 3)
4. 🔲 Page Guide
5. 🔲 Page À propos
6. 🔲 Animations et polish
