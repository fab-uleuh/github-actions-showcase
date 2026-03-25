# GitHub Actions Showcase

[![CI Principal](https://github.com/<OWNER>/<REPO>/actions/workflows/ci.yml/badge.svg)](https://github.com/<OWNER>/<REPO>/actions/workflows/ci.yml)
[![Analyses de Securite](https://github.com/<OWNER>/<REPO>/actions/workflows/security.yml/badge.svg)](https://github.com/<OWNER>/<REPO>/actions/workflows/security.yml)
[![Deploiement](https://github.com/<OWNER>/<REPO>/actions/workflows/deploy.yml/badge.svg)](https://github.com/<OWNER>/<REPO>/actions/workflows/deploy.yml)

> **Remplacez `<OWNER>/<REPO>` par votre nom d'utilisateur et le nom du repository pour que les badges fonctionnent.**

## Table des matieres

- [Presentation du projet](#presentation-du-projet)
- [Demarrage rapide](#demarrage-rapide)
- [Guide detaille des workflows](#guide-detaille-des-workflows)
  - [CI Principal](#1-ci-principal-ciyml)
  - [Demo UI](#2-demo-ui-ui-demoyml)
  - [Workflow Interactif](#3-workflow-interactif-interactiveyml)
  - [Deploiement](#4-deploiement-deployyml)
  - [Workflow Reutilisable](#5-workflow-reutilisable-reusable-buildyml--reusable-calleryml)
  - [Action Composite](#6-action-composite-setup-and-build)
  - [Securite](#7-securite-securityyml)
  - [Release](#8-release-releaseyml)
  - [Verifications PR](#9-verifications-pr-pr-checksyml)
  - [Rollback](#10-rollback-rollbackyml)
- [Configuration necessaire](#configuration-necessaire)
- [Structure du projet](#structure-du-projet)
- [Licence](#licence)

## Presentation du projet

Ce projet est une **demonstration pedagogique complete** de toutes les fonctionnalites de GitHub Actions. Il est concu pour que vous puissiez le forker, le pousser sur GitHub et observer chaque fonctionnalite de l'interface CI/CD en action.

L'application elle-meme est une API REST simple construite avec **Node.js**, **TypeScript**, **Express** et **PostgreSQL**. Elle sert de pretexte pour demontrer les capacites de GitHub Actions.

### Fonctionnalites demonstrees

- Builds matriciels (Node 18/20/22 x Ubuntu/macOS)
- Services conteneurises (PostgreSQL)
- Artefacts (upload/download entre jobs)
- Groupes de concurrence
- Dependances entre jobs (`needs`)
- Job Summaries avec Markdown riche (tableaux, Mermaid, sections depliables)
- Annotations sur les fichiers (erreurs, avertissements, notices)
- Groupes de logs
- Masquage de valeurs sensibles
- Tous les types d'inputs `workflow_dispatch` (string, boolean, choice, number, environment)
- Environnements de deploiement avec approbation
- Workflows reutilisables (caller/callee)
- Actions composites locales
- Analyse de securite (CodeQL, Dependency Review, OSSF Scorecard)
- Releases automatiques avec changelog
- Publication d'images Docker sur GHCR
- Auto-labelling des PRs
- Commentaires sticky sur les PRs
- Dependabot pour les mises a jour automatiques
- CODEOWNERS pour l'assignation automatique de reviewers

## Demarrage rapide

### 1. Forker le repository

Cliquez sur le bouton **Fork** en haut a droite de la page du repository.

### 2. Cloner votre fork

```bash
git clone https://github.com/VOTRE-UTILISATEUR/github-actions-showcase.git
cd github-actions-showcase
```

### 3. Configurer les environnements

Dans votre fork, allez dans **Settings > Environments** et creez:

1. **staging** - Sans protection (deploiement automatique)
2. **production** - Avec **Required reviewers** active (ajoutez-vous comme reviewer)

### 4. Pousser et observer

```bash
# Le premier push vers main declenchera plusieurs workflows
git push origin main
```

Allez dans l'onglet **Actions** de votre repository pour observer les workflows en action!

### 5. Tester les workflows manuels

- **Demo UI**: Allez dans Actions > "Demo UI GitHub Actions" > "Run workflow"
- **Workflow Interactif**: Actions > "Workflow Interactif" > "Run workflow" (remplissez le formulaire)
- **Rollback**: Actions > "Rollback" > "Run workflow"

### 6. Tester les PR checks

```bash
git checkout -b feature/ma-branche
echo "// modification" >> src/utils/math.ts
git add .
git commit -m "feat: test des PR checks"
git push origin feature/ma-branche
```

Puis creez une Pull Request depuis l'interface GitHub.

### 7. Tester une release

```bash
git tag v1.0.0
git push origin v1.0.0
```

## Guide detaille des workflows

### 1. CI Principal (`ci.yml`)

Le workflow principal d'integration continue.

**Ce que vous verrez dans l'UI:**
- Un graphe avec 4 niveaux de jobs:
  1. **Lint et Format** - Verification du style de code
  2. **Build et Tests** - 6 jobs en parallele (matrice 3 versions Node x 2 OS)
  3. **Tests d'integration** - Avec service PostgreSQL
  4. **Resume CI** - Tableau recapitulatif

**Fonctionnalites demonstrees:**
- Matrice de build (`strategy.matrix`)
- Mise en cache npm (`actions/setup-node` avec `cache: 'npm'`)
- Services conteneurises (PostgreSQL)
- Artefacts (`upload-artifact` / `download-artifact`)
- Concurrence (`concurrency`)
- Job Summary avec Markdown

---

### 2. Demo UI (`ui-demo.yml`)

Demonstration de toutes les fonctionnalites visuelles.

**Ce que vous verrez dans l'UI:**
- **Job Summary**: Tableaux, diagrammes Mermaid, sections `<details>`, blocs de code, badges
- **Annotations**: Erreurs (rouges), avertissements (jaunes), notices (bleues) sur les fichiers
- **Groupes de logs**: Sections depliables dans les logs
- **Masquage**: Valeurs remplacees par `***` dans les logs

---

### 3. Workflow Interactif (`interactive.yml`)

Demonstration des 5 types d'inputs.

**Ce que vous verrez dans l'UI:**
- Un formulaire avec:
  - Champ texte (string)
  - Case a cocher (boolean)
  - Menu deroulant (choice)
  - Champ numerique (number)
  - Selecteur d'environnement (environment)
- Jobs conditionnels (le job de tests est ignore si la case est decochee)

---

### 4. Deploiement (`deploy.yml`)

Pipeline de deploiement complet staging -> production.

**Ce que vous verrez dans l'UI:**
- 5 jobs en chaine: build -> staging -> smoke tests -> production -> smoke tests
- Badges d'environnement sur les jobs de deploiement
- **Approbation manuelle** avant le deploiement en production (si configure)
- Un bandeau "Waiting for review" avec bouton d'approbation

---

### 5. Workflow Reutilisable (`reusable-build.yml` + `reusable-caller.yml`)

Demonstration du patron caller/callee.

**Ce que vous verrez dans l'UI:**
- Le caller appelle le callee qui apparait comme un sous-job
- Les outputs sont passes entre les deux workflows
- Les artefacts sont partages via upload/download

---

### 6. Action Composite (`setup-and-build`)

Action locale dans `.github/actions/setup-and-build/`.

**Ce que vous verrez dans l'UI:**
- Une seule etape dans le workflow appelant
- Les sous-etapes sont depliables en cliquant
- L'output `build-time` est accessible par le workflow

---

### 7. Securite (`security.yml`)

Analyses de securite automatisees.

**Ce que vous verrez dans l'UI:**
- **CodeQL**: Resultats dans Security > Code scanning alerts
- **Dependency Review**: Bloque les PRs avec des dependances vulnerables
- **OSSF Scorecard**: Score de securite du projet

---

### 8. Release (`release.yml`)

Publication automatique de releases.

**Ce que vous verrez dans l'UI:**
- Declenche par un tag `v*.*.*`
- Cree une Release GitHub dans l'onglet Releases
- Publie une image Docker sur GHCR (onglet Packages)
- Genere un changelog automatique

---

### 9. Verifications PR (`pr-checks.yml`)

Verifications automatiques sur les Pull Requests.

**Ce que vous verrez dans l'UI:**
- Verification de la taille du PR (avertissement si > 500 lignes)
- Labels automatiques selon les fichiers modifies
- Commentaire "sticky" mis a jour a chaque push
- Resultats de lint et tests dans l'onglet Checks

---

### 10. Rollback (`rollback.yml`)

Workflow de rollback de deploiement.

**Ce que vous verrez dans l'UI:**
- Formulaire avec environnement, version et raison du rollback
- Resume detaille avec tableau d'audit
- Protection de l'environnement (approbation si necessaire)

## Configuration necessaire

### Environnements

Creez les environnements suivants dans **Settings > Environments**:

| Environnement | Protection | Description |
|---------------|------------|-------------|
| `staging` | Aucune | Deploiement automatique |
| `production` | Required reviewers | Approbation avant deploiement |

### Secrets (optionnels)

| Secret | Description |
|--------|-------------|
| `NPM_TOKEN` | Token NPM pour packages prives (optionnel) |

### Fonctionnalites a activer

1. **Dependabot**: Settings > Security > Dependabot > Enable
2. **Code scanning**: Settings > Security > Code scanning > Set up
3. **Branch protection**: Settings > Branches > Add rule pour `main`
   - Require pull request reviews
   - Require status checks (selectionnez "Resume CI")

## Structure du projet

```
github-actions-showcase/
├── .github/
│   ├── actions/
│   │   └── setup-and-build/    # Action composite locale
│   │       └── action.yml
│   ├── workflows/
│   │   ├── ci.yml              # CI principal (matrice, services, artefacts)
│   │   ├── ui-demo.yml         # Demo des fonctionnalites UI
│   │   ├── interactive.yml     # Workflow avec inputs interactifs
│   │   ├── deploy.yml          # Pipeline de deploiement
│   │   ├── reusable-build.yml  # Workflow reutilisable (callee)
│   │   ├── reusable-caller.yml # Workflow appelant (caller)
│   │   ├── security.yml        # Analyses de securite
│   │   ├── release.yml         # Publication de releases
│   │   ├── pr-checks.yml       # Verifications de PR
│   │   └── rollback.yml        # Rollback de deploiement
│   ├── labeler.yml             # Configuration auto-labelling
│   ├── dependabot.yml          # Mise a jour automatique des dependances
│   ├── PULL_REQUEST_TEMPLATE.md # Template de PR
│   └── CODEOWNERS              # Responsables du code
├── src/
│   ├── index.ts                # Point d'entree de l'application
│   ├── routes/
│   │   ├── health.ts           # Endpoint de sante
│   │   └── users.ts            # CRUD utilisateurs
│   ├── db/
│   │   ├── connection.ts       # Pool de connexions PostgreSQL
│   │   └── migrations/
│   │       └── 001_create_users.sql
│   └── utils/
│       ├── math.ts             # Fonctions mathematiques
│       └── format.ts           # Fonctions de formatage
├── tests/
│   ├── unit/
│   │   ├── math.test.ts        # Tests unitaires math
│   │   └── format.test.ts      # Tests unitaires format
│   └── integration/
│       └── users.test.ts       # Tests d'integration PostgreSQL
├── package.json
├── tsconfig.json
├── jest.config.ts
├── .eslintrc.json
├── .prettierrc
├── Dockerfile
├── docker-compose.yml
├── LICENSE
└── README.md
```

## Licence

Ce projet est distribue sous la licence MIT. Consultez le fichier [LICENSE](LICENSE) pour plus de details.
