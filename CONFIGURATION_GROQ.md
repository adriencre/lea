# 🔑 Configuration de la clé Groq API

## ⚠️ PROBLÈME ACTUEL

Le chat ne fonctionne pas car la clé Groq API n'est pas configurée !

**Symptôme :** 
- Vous posez "Quelles sont ses constantes ?"
- L'app répond : "Je ne suis pas sûr de comprendre votre question"

## ✅ SOLUTION EN 3 MINUTES

### 1️⃣ Obtenir une clé Groq API (GRATUIT)

1. **Allez sur** : https://console.groq.com
2. **Créez un compte** (c'est gratuit !)
3. **Connectez-vous**
4. **Cliquez sur "API Keys"** dans le menu
5. **Cliquez sur "Create API Key"**
6. **Copiez la clé** (commence par `gsk_...`)

### 2️⃣ Configurer la clé dans le backend

**Option A : Éditer directement le fichier .env**

1. Ouvrez le fichier : `backend/.env`
2. Trouvez la ligne :
   ```
   GROQ_API_KEY="VOTRE_CLE_GROQ_ICI"
   ```
3. Remplacez par votre vraie clé :
   ```
   GROQ_API_KEY="gsk_abc123votreCleIci456"
   ```
4. Sauvegardez

**Option B : En ligne de commande**

```bash
cd backend
echo 'GROQ_API_KEY="gsk_VOTRE_CLE_ICI"' >> .env
```

### 3️⃣ Redémarrer le backend

**Dans le terminal où tourne le backend :**
1. Appuyez sur `Ctrl+C` pour arrêter
2. Relancez : `pnpm dev`

Vous devriez voir :
```
🚀 Server running on http://localhost:3000
📊 Environment: development
```

### 4️⃣ Tester !

Dans l'app, posez maintenant :
- "Quelles sont ses constantes ?"
- "A-t-il des antécédents ?"

**Ça devrait marcher !** ✅

## 🆘 Si ça ne marche toujours pas

### Vérifier que la clé est bien configurée

```bash
cd backend
cat .env | grep GROQ
```

Vous devriez voir :
```
GROQ_API_KEY="gsk_..."
```

### Vérifier les logs du backend

Dans le terminal du backend, vous devriez voir les requêtes arriver.
S'il y a une erreur Groq, elle s'affichera là.

### Tester directement l'API Groq

```bash
curl https://api.groq.com/openai/v1/models \
  -H "Authorization: Bearer VOTRE_CLE_GROQ"
```

Si ça fonctionne, vous verrez une liste de modèles.

## 📝 Notes importantes

- **Gratuit** : Groq offre un tier gratuit généreux
- **Rapide** : Très rapide pour l'inférence
- **Sécurité** : Ne committez JAMAIS la clé dans Git (`.env` est dans `.gitignore`)
- **Rotation** : Vous pouvez créer plusieurs clés et les rotation

## 🎯 Limites du tier gratuit

- ~14,400 requêtes par jour
- Largement suffisant pour le développement et les tests
- Pour la production, considérez un plan payant

---

**Une fois configuré, l'app fonctionnera parfaitement !** 🚀


