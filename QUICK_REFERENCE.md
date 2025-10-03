# ⚡ Quick Reference

Essential commands and info for the nursing education app.

## 🚀 Quick Start

```bash
# 1. Setup (first time only)
createdb nursing_app
cd backend && cp .env.example .env
# Edit .env with your Groq API key

# 2. Install & Initialize
pnpm install
cd backend && pnpm db:migrate && pnpm db:seed && cd ..

# 3. Run
./start.sh
# Or manually:
cd backend && pnpm dev          # Terminal 1
cd Lea && pnpm start            # Terminal 2
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `backend/prisma/schema.prisma` | Database schema |
| `backend/src/groq-nlu.ts` | NLU logic |
| `backend/src/routes/chat.ts` | Chat endpoint |
| `Lea/app/(tabs)/index.tsx` | Cases list screen |
| `Lea/app/case/[id].tsx` | Chat screen |
| `Lea/services/api.ts` | API client |

## 🔧 Common Commands

### Backend
```bash
cd backend

pnpm dev                  # Start dev server
pnpm db:migrate          # Run migrations
pnpm db:seed             # Seed database
pnpm db:studio           # Open DB GUI
pnpm db:generate         # Generate Prisma client
```

### Frontend
```bash
cd Lea

pnpm start               # Start Expo
pnpm ios                 # Run on iOS
pnpm android             # Run on Android
pnpm web                 # Run on web
```

### Root
```bash
pnpm install             # Install all dependencies
./start.sh               # Start everything
```

## 🔑 Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/nursing_app"
GROQ_API_KEY="gsk_..."
PORT=3000
NODE_ENV=development
```

### Frontend (services/api.ts)
```typescript
// iOS Simulator / Android Emulator
const API_BASE_URL = 'http://localhost:3000/api'

// Physical device (replace with your IP)
const API_BASE_URL = 'http://192.168.1.100:3000/api'
```

## 🧪 Test Data

### User
- Username: `student`
- Password: `password123`

### Sample Case
- Title: "Douleur thoracique aiguë"
- Patient: Homme, 62 ans
- Diagnosis: Infarctus du myocarde inférieur

## 💬 Sample Questions to Try

French:
- "Quelles sont ses constantes ?"
- "A-t-il des antécédents ?"
- "Quel est son pouls ?"
- "Quelle est sa tension ?"
- "Montre-moi l'ECG"
- "Quel est l'examen cardiaque ?"
- "A-t-il du diabète ?"

English:
- "What are the vital signs?"
- "What is the heart rate?"
- "Show me the ECG"
- "Does he have medical history?"

## 📊 API Endpoints

### Cases
```
GET    /api/cases                    # List all
GET    /api/cases/:id/initial        # Get minimal info
GET    /api/cases/:id/full           # Get complete case
POST   /api/cases/:id/diagnosis      # Submit diagnosis
```

### Chat
```
POST   /api/chat/ask                 # Ask question
GET    /api/chat/progress/:userId/:caseId
```

### Users
```
POST   /api/users/register
POST   /api/users/login
GET    /api/users/:id/progress
```

## 🗂️ Database Tables

- `cases` - Clinical scenarios
- `antecedents` - Medical history
- `media` - Images, ECG, X-rays
- `questions` - MCQ questions
- `options` - Answer choices
- `users` - Students/instructors
- `user_progress` - Tracking data
- `specialties` - Medical fields

## 🔍 Debugging

### Backend not starting?
```bash
# Check PostgreSQL
pg_isready

# Check port 3000
lsof -i :3000

# View logs
tail -f backend.log
```

### Frontend can't connect?
```bash
# Check backend is running
curl http://localhost:3000/health

# For Android, use this in api.ts:
http://10.0.2.2:3000/api

# Check your IP (for physical device)
ifconfig | grep inet
```

### Groq API errors?
```bash
# Verify key in backend/.env
cat backend/.env | grep GROQ

# Test API key at console.groq.com
```

## 📱 Mobile Testing

### iOS Simulator (macOS only)
```bash
cd Lea && pnpm ios
```

### Android Emulator
```bash
# Start emulator first
cd Lea && pnpm android
```

### Physical Device
1. Install Expo Go app
2. Connect to same WiFi as computer
3. Scan QR code from terminal
4. Update API_BASE_URL to computer's IP

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| "Module not found" | `pnpm install` |
| "Database connection failed" | Check DATABASE_URL, ensure PostgreSQL running |
| "Port already in use" | `lsof -ti:3000 \| xargs kill -9` |
| "Groq API error" | Check GROQ_API_KEY in .env |
| "Network request failed" | Check API_BASE_URL, ensure backend running |
| "Cannot find case" | Run `pnpm --filter backend db:seed` |

## 📝 Adding New Data

### New Case
```bash
cd backend
pnpm db:studio
# Create in GUI, or edit src/seed.ts
```

### New Data Field
1. Edit `prisma/schema.prisma`
2. Run `pnpm db:migrate`
3. Update `groq-nlu.ts` DATA_KEY_MAP
4. Update seed data

### New User
```bash
# Use API or Prisma Studio
```

## 🔐 Security Checklist

For production:
- [ ] Hash passwords (bcrypt)
- [ ] Use JWT tokens
- [ ] Add rate limiting
- [ ] Validate inputs (Zod)
- [ ] Enable HTTPS only
- [ ] Set CORS properly
- [ ] Rotate API keys

## 📚 Documentation

- [Full README](README.md)
- [Setup Guide](SETUP.md)
- [Architecture](ARCHITECTURE.md)
- [Next Steps](NEXT_STEPS.md)
- [Project Structure](PROJECT_STRUCTURE.md)

## 🆘 Get Help

1. Check backend logs: `tail -f backend.log`
2. Check Expo logs in terminal
3. Open Prisma Studio: `pnpm --filter backend db:studio`
4. Test API: `curl http://localhost:3000/health`
5. Review documentation files

## 🎯 Quick Goals

- [ ] Get app running locally
- [ ] Ask a question and get response
- [ ] Add a new case
- [ ] Deploy to production
- [ ] Add more features

---

**Pro Tip:** Keep this file open while developing! 🚀


