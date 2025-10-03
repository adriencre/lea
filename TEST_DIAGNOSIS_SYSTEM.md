# 🧪 Système de Test du Diagnostic

Ce document explique comment tester le système de diagnostic de l'application Lea pour vérifier que :

1. **Un cas ne peut être complété qu'une seule fois** par utilisateur
2. **Les statistiques se mettent à jour correctement** (points, niveau, badges)
3. **Les tentatives échouées sont comptabilisées** dans les statistiques
4. **Le système de gamification fonctionne** (badges, succès, niveaux)

## 🚀 Comment exécuter les tests

### Prérequis

1. **Backend en cours d'exécution** :
   ```bash
   cd backend
   npm run dev
   ```

2. **Base de données accessible** (PostgreSQL)

### Exécution des tests

#### Option 1 : Script automatisé (Recommandé)
```bash
./test-diagnosis.sh
```

#### Option 2 : Exécution manuelle
```bash
cd backend
npx ts-node src/test-diagnosis-system.ts
```

## 📋 Tests effectués

### 1. Limitation à une tentative par cas
- ✅ Vérifie qu'un utilisateur ne peut pas soumettre un diagnostic plusieurs fois pour le même cas
- ✅ Retourne une erreur 400 avec le message "Case already completed"

### 2. Diagnostic réussi
- ✅ Teste qu'un diagnostic correct attribue des points
- ✅ Vérifie que le système de gamification fonctionne

### 3. Diagnostic échoué
- ✅ Teste qu'un diagnostic incorrect est comptabilisé comme échec
- ✅ Vérifie que les statistiques `failed_cases` et `total_attempts` sont mises à jour

### 4. Mise à jour des statistiques
- ✅ Vérifie que les points, niveau, et tentatives sont correctement mis à jour
- ✅ Teste le calcul du taux de réussite

### 5. Soumission en double
- ✅ Confirme qu'une deuxième soumission est rejetée
- ✅ Vérifie que les statistiques ne sont pas dupliquées

### 6. Système de gamification
- ✅ Teste l'attribution de badges et succès
- ✅ Vérifie les notifications de niveau supérieur

## 📊 Nouvelles statistiques ajoutées

Le système affiche maintenant :

- **Cas réussis** : Nombre de diagnostics corrects
- **Cas échoués** : Nombre de diagnostics incorrects (en rouge)
- **Total tentatives** : Nombre total de cas complétés
- **Taux de réussite** : Pourcentage de réussite (en vert)
- **Série** : Nombre de jours consécutifs d'activité
- **Badges** : Nombre de badges obtenus
- **Succès** : Nombre d'achievements débloqués

## 🔧 Modifications apportées

### Backend

1. **`/backend/src/routes/cases.ts`** :
   - Ajout de la vérification de cas déjà complété
   - Utilisation d'`upsert` pour gérer les progressions utilisateur
   - Passage du statut de réussite au service de gamification

2. **`/backend/src/gamification.ts`** :
   - Ajout du paramètre `isCorrect` pour distinguer succès/échec
   - Mise à jour des statistiques `cases_completed`, `cases_failed`, `total_attempts`
   - Calcul du taux de réussite

3. **`/backend/prisma/schema.prisma`** :
   - Ajout des champs `cases_completed`, `cases_failed`, `total_attempts` au modèle User

### Frontend

1. **`/Lea/types/index.ts`** :
   - Mise à jour de l'interface `UserStats` avec les nouvelles statistiques

2. **`/Lea/components/UserStats.tsx`** :
   - Affichage des nouvelles statistiques avec couleurs appropriées
   - Cas échoués en rouge, taux de réussite en vert

3. **`/Lea/app/case/[id].tsx`** :
   - Gestion de l'erreur "Case already completed"
   - Message d'alerte informatif pour l'utilisateur

## 🎯 Résultats attendus

Après exécution des tests, vous devriez voir :

```
📋 RÉSULTATS DES TESTS
==================================================
Tests réussis: 6/6
Taux de réussite: 100%

✅ Case Completion Limit: Limitation correctement appliquée
✅ Successful Diagnosis: Points attribués correctement
✅ Failed Diagnosis: Statistiques d'échec correctement mises à jour
✅ Statistics Update: Statistiques mises à jour correctement
✅ Duplicate Submission: Soumission en double correctement rejetée
✅ Gamification System: Système de gamification fonctionnel

🎉 Tous les tests sont passés ! Le système de diagnostic fonctionne correctement.
```

## 🐛 Dépannage

### Erreur "Backend not accessible"
- Vérifiez que le backend est démarré sur le port 3000
- Vérifiez la connexion à la base de données

### Erreur de migration
```bash
cd backend
npx prisma migrate dev
```

### Erreur de types TypeScript
```bash
cd backend
npx prisma generate
```

## 📝 Notes importantes

- Les tests créent des utilisateurs temporaires qui sont automatiquement supprimés
- Chaque test utilise un cas différent pour éviter les conflits
- Les tests vérifient à la fois le backend et la logique métier
- Le système empêche maintenant la triche en limitant les tentatives

## 🔄 Prochaines améliorations

- [ ] Tests d'intégration avec l'interface utilisateur
- [ ] Tests de performance pour de nombreux utilisateurs
- [ ] Tests de sécurité (injection SQL, etc.)
- [ ] Tests de régression automatisés
