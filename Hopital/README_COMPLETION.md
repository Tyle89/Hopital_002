# Complément réalisé — Clinique Saint-Lucas

## Ce qui a été complété

- Centralisation des appels API dans `src/services/api.ts`.
- Authentification via `POST /api/patients/login`.
- Stockage du Bearer token et de l'utilisateur dans `localStorage`.
- Ajout automatique du header `Authorization: Bearer <token>` sur les routes protégées.
- Page d'accueil capable de charger `/api/homepage`.
- Page Services dynamique via `/api/services`.
- Page Équipe dynamique avec filtre via `/api/team`.
- Page Actualités dynamique via `/api/news`.
- Formulaire Contact branché sur `POST /api/contact`.
- Nouvelle page Rendez-vous branchée sur `POST /api/appointments`.
- Dashboard patient avec déconnexion.
- Correction du composant `Header.vue` et des routes.
- Ajout du shim TypeScript Vue pour éviter l'erreur de type-check.

## Identifiants API de test

Email : `patient@clinique.be`
Mot de passe : `Patient2026!`

## Lancer l'API

Dans le dossier API :

```bash
dotnet run
```

L'API doit répondre sur : `http://localhost:5150`.

## Lancer le frontend

Dans ce dossier projet :

```bash
npm install
npm run dev
```

Puis ouvrir l'URL Vite affichée dans le terminal.

## Validation

Le build frontend a été testé avec :

```bash
npm run build
```

Résultat : build OK.
