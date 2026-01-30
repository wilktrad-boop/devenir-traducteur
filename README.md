# Devenir Traducteur

Site de contenu pédagogique en français pour celles et ceux qui souhaitent devenir traducteur ou traductrice professionnel.

## Structure du site

Le site est organisé en deux sections principales de contenu :

### Section 1 - Se former
- Page pilier : `/se-former`
- Pages filles :
  - Découvrir le métier
  - Formations possibles
  - Choisir sa spécialisation
  - Compétences clés
  - Outils du traducteur

### Section 2 - Développer son activité
- Page pilier : `/developper-son-activite`
- Pages filles :
  - Fixer ses tarifs
  - Comprendre la rentabilité
  - Trouver ses premiers clients
  - Visibilité en ligne
  - Organisation et gestion du quotidien

### Section Portraits
- Page d'introduction : `/portraits`
- Portraits individuels de traducteurs

## Technologies utilisées

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React**

## Installation

1. Installer les dépendances :
```bash
npm install
```

2. Lancer le serveur de développement :
```bash
npm run dev
```

3. Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur

## Build de production

```bash
npm run build
npm start
```

## Structure du projet

```
app/
  ├── page.tsx                    # Page d'accueil
  ├── layout.tsx                  # Layout principal
  ├── globals.css                 # Styles globaux
  ├── se-former/                  # Section formation
  │   ├── page.tsx
  │   └── [pages filles]/
  ├── developper-son-activite/    # Section développement
  │   ├── page.tsx
  │   └── [pages filles]/
  └── portraits/                  # Section portraits
      ├── page.tsx
      └── [portraits individuels]/

components/
  ├── Navigation.tsx              # Navigation principale
  └── Footer.tsx                 # Footer
```

## Maillage interne (Cocon sémantique)

Le site implémente un maillage interne cohérent :
- Liens forts entre les pages d'une même section
- Liens contextuels entre les sections quand pertinent
- Liens depuis les portraits vers les sections principales
- Navigation claire avec breadcrumbs

## Contenu

Tout le contenu est en français (FR-FR) et se présente comme une ressource pédagogique, sans référence à des offres commerciales ou des marques externes.




