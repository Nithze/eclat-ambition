# Migration vers Supabase

## 📋 Prérequis

1. **Créer un projet Supabase** : https://supabase.com/dashboard
2. **Récupérer les clés** depuis Settings > API :
   - Project URL
   - Anon Key
   - Service Role Key

## 🚀 Étapes de migration

### 1. Configuration des variables d'environnement

Ajoutez ces variables dans votre projet Vercel :

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SESSION_SECRET=
```

### 2. Exécution du schéma Supabase

Dans votre dashboard Supabase > SQL Editor, exécutez le contenu du fichier :
`supabase/migrations/001_initial_schema.sql`

### 3. Migration des données

Exécutez le script de migration :

```bash
node migrate-to-supabase.js
```

Suivez les instructions pour créer votre premier utilisateur admin.

### 4. Déploiement

Votre app utilisera automatiquement Supabase en production et MySQL en développement.

## 🔧 Structure des fichiers

- `lib/supabase.ts` - Configuration des clients Supabase
- `backend/supabase-db.ts` - Fonctions de base de données Supabase
- `backend/index.ts` - Abstraction entre MySQL et Supabase
- `supabase/migrations/` - Scripts de migration SQL

## 🔒 Sécurité

- **RLS activé** sur toutes les tables
- **Politiques d'accès** restrictives
- **Clés séparées** pour client et serveur
- **Variables d'environnement** sécurisées