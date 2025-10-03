# 🚀 You're Almost Ready!

## ✅ What's Done

- ✅ Monorepo structure created
- ✅ All dependencies installed
- ✅ PostgreSQL database created
- ✅ Database schema migrated
- ✅ Sample data seeded (1 case + test user)

## 🔑 Last Step: Add Your Groq API Key

### 1. Get a FREE Groq API Key

1. Go to: **https://console.groq.com**
2. Sign up (it's free!)
3. Click "Create API Key"
4. Copy the key (starts with `gsk_...`)

### 2. Add the Key to Your Project

Edit this file: `backend/.env`

Replace this line:
```
GROQ_API_KEY="your_groq_api_key_here"
```

With your actual key:
```
GROQ_API_KEY="gsk_abc123yourActualKey456xyz"
```

Save the file.

## 🎬 Start the App

### Option 1: Use the Start Script (Easiest)
```bash
./start.sh
```

### Option 2: Manual (Two Terminals)

**Terminal 1 - Backend:**
```bash
cd backend
pnpm dev
```

**Terminal 2 - Frontend:**
```bash
cd Lea
pnpm start
```

## 📱 Test on Your Phone

1. Make sure your phone and computer are on the **same WiFi**
2. Open **Expo Go** app on your phone
3. Scan the QR code from the terminal
4. App will load!

## 🧪 Test Login

- Username: `student`
- Password: `password123`

## 💬 Try These Questions

Once you open a case, try asking:
- "Quelles sont ses constantes ?"
- "A-t-il des antécédents ?"
- "Quel est son pouls ?"
- "Montre-moi l'ECG"

## 🐛 Troubleshooting

### Backend won't start?
- Check your Groq API key is in `backend/.env`
- Make sure PostgreSQL is running: `brew services list | grep postgresql`

### Frontend can't connect to backend?
- Check backend is running on port 3000
- For Android emulator, update `Lea/services/api.ts`:
  ```typescript
  const API_BASE_URL = 'http://10.0.2.2:3000/api'
  ```
- For physical device, use your computer's IP:
  ```typescript
  const API_BASE_URL = 'http://YOUR_IP:3000/api'  // e.g., http://192.168.1.100:3000/api
  ```

## 📚 Documentation

- [README.md](README.md) - Full project docs
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Commands cheat sheet
- [ARCHITECTURE.md](ARCHITECTURE.md) - How it all works

---

**You're ready to go! Just add your Groq API key and run the app!** 🎉

