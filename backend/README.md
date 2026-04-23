# Backend Setup

## 1. Créer la base de données

```sql
CREATE DATABASE IF NOT EXISTS eclat_ambition;
USE eclat_ambition;
```

## 2. Importer le schéma

```bash
mysql -u root -p eclat_ambition < backend/schema.sql
```

## 3. Configurer les variables d'environnement

Créer un fichier `.env.local` à la racine du projet :

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=eclat_ambition
```

Si tu utilises Laragon, remplis ces valeurs avec les paramètres de ta configuration MySQL/MariaDB. Par exemple :

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=eclat_ambition
```

## 4. Installer les dépendances

```bash
npm install mysql2
```

## 5. Utiliser la BD

Les fonctions de base de données se trouvent dans `backend/db.ts`

- `getUserByEmail(email)` - Récupérer un utilisateur par email
- `getAllUsers()` - Récupérer tous les utilisateurs
- `createUser(email, password, name)` - Créer un nouvel utilisateur
- `deleteUser(id)` - Supprimer un utilisateur
