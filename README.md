# LifeOS — PWA Next.js v2

Application de gestion de vie personnelle : tâches récurrentes, calendrier, statistiques, 5 thèmes, installable sur Android/iOS.

## Stack technique

| Technologie | Rôle |
|-------------|------|
| Next.js 14  | Framework React (App Router) |
| TypeScript  | Typage complet |
| Zustand     | State management + localStorage |
| Tailwind CSS| Styles utilitaires |
| Recharts    | Graphiques statistiques |
| next-pwa    | Service Worker + manifest PWA |
| date-fns    | Manipulation des dates (fr) |

## Installation

```bash
# 1. Créer le projet
npx create-next-app@14 lifeos --typescript --tailwind --app --src-dir=no --import-alias="@/*"
cd lifeos

# 2. Copier tous les fichiers fournis dans le dossier

# 3. Installer les dépendances supplémentaires
npm install zustand date-fns recharts uuid next-pwa clsx framer-motion
npm install -D @types/uuid

# 4. Lancer en développement
npm run dev

# 5. Build de production (active le PWA)
npm run build
npm start
```

## Structure des fichiers

```
lifeos/
├── app/
│   ├── layout.tsx          ← Layout racine + PWA meta
│   ├── globals.css         ← Variables CSS + 5 thèmes
│   ├── page.tsx            ← Dashboard (accueil)
│   ├── tasks/page.tsx      ← Toutes les tâches
│   ├── calendar/page.tsx   ← Vue calendrier mensuel
│   ├── stats/page.tsx      ← Statistiques + graphiques
│   ├── notes/page.tsx      ← Bloc-notes
│   └── settings/page.tsx   ← Réglages + thèmes
├── components/
│   ├── layout/
│   │   ├── ClientLayout.tsx ← Theme + focus overlay
│   │   └── BottomNav.tsx    ← Navigation bas
│   ├── tasks/
│   │   ├── TaskCard.tsx     ← Carte de tâche
│   │   └── AddTaskModal.tsx ← Modal ajout tâche
│   └── ui/
│       └── PageHeader.tsx   ← Header de page réutilisable
├── store/
│   └── useStore.ts          ← Zustand store (tout l'état)
└── public/
    └── manifest.json        ← PWA manifest
```

## Fonctionnalités

### 📅 Calendrier mensuel
- Navigation mois précédent/suivant
- Marqueurs dorés sur les jours avec tâches (vert si tout complété)
- Détail des tâches du jour sélectionné

### 🔁 Tâches récurrentes
6 modes : `none`, `daily`, `weekly`, `weekdays`, `weekend`, `monthly`
- Date de fin optionnelle
- Icône ↺ visible sur la carte
- Apparaissent automatiquement dans le calendrier

### 📊 Statistiques
- Taux de complétion global, meilleur jour, tâches du jour
- Graphique à barres (7 jours) avec Recharts
- Camembert par catégorie
- Streak de productivité 🔥
- Compteur total historique

### 🎨 5 Thèmes
Sélecteur visuel dans Réglages :
- ✦ Minuit Doré (défaut dark)
- 🌊 Océan Profond
- 🌿 Forêt Sombre
- 🌸 Rose Velours
- ☀️ Lumière Pure (clair)

Thème persisté dans localStorage via Zustand.

### ⌚ PWA installable
```json
// public/manifest.json déjà configuré
```
Sur Android Chrome : "Ajouter à l'écran d'accueil"
Sur iOS Safari : Partager → "Sur l'écran d'accueil"

## Ajouter des icônes PWA

Crée des images 192×192 et 512×512 pixels :
```bash
mkdir public/icons
# Copie tes icônes :
# public/icons/icon-192.png
# public/icons/icon-512.png
```

## Données

Toutes les données sont stockées dans `localStorage` via Zustand `persist`.
Aucun backend nécessaire — l'app fonctionne 100% hors ligne.

## Déploiement

```bash
# Vercel (recommandé)
npx vercel

# Ou Netlify, Railway, etc.
npm run build
```
