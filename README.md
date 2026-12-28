# DailyGrowth

Application mobile de développement personnel : habitudes, objectifs, tâches et progression.

React Native, Expo SDK 58, TypeScript et Expo Router.

## Démarrer

Node.js 24 est requis (voir `.nvmrc`).

```bash
npm install
npm start
```

Scanne ensuite le QR code avec l'application Expo Go.

## Vérifier le code

```bash
npm run typecheck
npm run lint
```

## Structure

- `src/app` : routes (un fichier = une route)
- `src/screens` : contenu des écrans
- `src/components` : composants réutilisables
- `src/store` : données partagées entre les écrans (Zustand)
- `src/theme` : couleurs, espacements, arrondis
- `docs/maquettes` : maquettes de référence
