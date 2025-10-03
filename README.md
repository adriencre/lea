# 🏥 Nursing Education App - MVP

An interactive educational app for nursing students featuring AI-powered case investigations. Students ask questions in natural language to uncover clinical data piece by piece and solve medical cases.

## 🎯 Core Features

- **Interactive Investigation**: Chat-based interface where students actively question to reveal case data
- **AI-Powered NLU**: Groq API interprets questions and maps them to specific data points
- **Progressive Disclosure**: Clinical information revealed incrementally based on student inquiry
- **Validated Cases**: Curated medical scenarios with detailed clinical data
- **Diagnosis Validation**: Submit diagnosis and receive detailed feedback

## 🏗️ Architecture

### Monorepo Structure
```
App_lea/
├── backend/          # Node.js + Express + Prisma
│   ├── src/
│   │   ├── routes/   # API endpoints
│   │   ├── groq-nlu.ts  # Groq NLU integration
│   │   └── seed.ts   # Database seeding
│   └── prisma/
│       └── schema.prisma  # Database schema
├── Lea/              # React Native + Expo
│   ├── app/          # Screens
│   ├── components/   # UI components
│   ├── services/     # API client
│   └── contexts/     # React contexts
└── package.json      # Monorepo config
```

### Tech Stack

**Backend:**
- Node.js & Express
- TypeScript
- Prisma (ORM)
- PostgreSQL
- Groq SDK (NLU)

**Frontend:**
- React Native
- Expo
- TypeScript
- Axios

**Monorepo:**
- PNPM Workspaces

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and PNPM installed
- PostgreSQL database
- Groq API key ([Get one here](https://console.groq.com))
- Expo Go app (for mobile testing)

### Installation

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Configure backend environment:**
   ```bash
   cd backend
   cp .env.example .env
   ```
   
   Edit `backend/.env` with your credentials:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/nursing_app"
   GROQ_API_KEY="your_groq_api_key"
   PORT=3000
   ```

3. **Set up database:**
   ```bash
   cd backend
   pnpm db:migrate
   pnpm db:seed
   ```

4. **Update frontend API URL:**
   
   Edit `Lea/services/api.ts` and update the `API_BASE_URL`:
   - iOS Simulator: `http://localhost:3000/api`
   - Android Emulator: `http://10.0.2.2:3000/api`
   - Physical Device: `http://YOUR_COMPUTER_IP:3000/api`

### Running the App

**Option 1: Run both (recommended):**
```bash
# From root directory
pnpm run backend &
pnpm run mobile
```

**Option 2: Run separately:**
```bash
# Terminal 1 - Backend
cd backend
pnpm dev

# Terminal 2 - Frontend
cd Lea
pnpm start
```

Then:
- Scan QR code with Expo Go (mobile)
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Press `w` for web

## 📱 Using the App

### Test User
- Username: `student`
- Password: `password123`

### Workflow

1. **Browse Cases**: View available clinical cases
2. **Start Investigation**: Select a case to begin
3. **Ask Questions**: Type natural language questions:
   - "Quelles sont ses constantes ?"
   - "A-t-il des antécédents ?"
   - "Quel est son pouls ?"
   - "Montre-moi l'ECG"
4. **Collect Data**: Information is revealed progressively
5. **Submit Diagnosis**: When ready, submit your diagnosis
6. **Learn**: Receive feedback with pathophysiology and treatment plan

## 🤖 How the NLU Works

The Groq API acts as an intelligent router:

1. **Student asks**: "Quel est son pouls ?"
2. **Groq interprets**: Returns `{"datakey": "heart_rate"}`
3. **Backend retrieves**: Fetches actual value from database
4. **Student receives**: "FC: 98 bpm"

This ensures:
- ✅ **Medical accuracy** (data from curated database, not AI-generated)
- ✅ **Natural interaction** (students use their own words)
- ✅ **Progressive disclosure** (data revealed piece by piece)

## 📊 Database Schema

Key models:
- `Case`: Clinical scenarios with detailed fields
- `Antecedent`: Patient medical history
- `UserProgress`: Tracks revealed data and chat history
- `Question`: MCQ questions for assessment
- `Specialty`: Medical specialties

## 🔧 Development

### Backend Commands
```bash
cd backend

# Run dev server with hot reload
pnpm dev

# Database migrations
pnpm db:migrate

# Seed sample data
pnpm db:seed

# Open Prisma Studio (DB GUI)
pnpm db:studio

# Generate Prisma Client
pnpm db:generate
```

### Frontend Commands
```bash
cd Lea

# Start Expo dev server
pnpm start

# Run on specific platform
pnpm ios
pnpm android
pnpm web

# Lint code
pnpm lint
```

## 🎓 Adding New Cases

1. Use Prisma Studio: `pnpm --filter backend db:studio`
2. Create a new Case with all required fields
3. Add related Antecedents
4. Add Questions with Options
5. Set `validated: true` when ready

Or edit `backend/src/seed.ts` and run `pnpm --filter backend db:seed`

## 🔐 Security Notes (Production TODO)

⚠️ **This is an MVP**. For production:

- [ ] Implement proper password hashing (bcrypt)
- [ ] Add JWT authentication
- [ ] Add rate limiting
- [ ] Add input validation (Zod schemas)
- [ ] Secure API endpoints
- [ ] Add HTTPS
- [ ] Environment-based configuration
- [ ] Add logging (Winston/Pino)
- [ ] Add error monitoring (Sentry)

## 📝 API Endpoints

### Cases
- `GET /api/cases` - List all cases
- `GET /api/cases/:id/initial` - Get minimal case info
- `GET /api/cases/:id/full` - Get complete case data
- `POST /api/cases/:id/diagnosis` - Submit diagnosis

### Chat
- `POST /api/chat/ask` - Ask question about case
- `GET /api/chat/progress/:userId/:caseId` - Get progress

### Users
- `POST /api/users/register` - Register
- `POST /api/users/login` - Login
- `GET /api/users/:id/progress` - User progress

## 🐛 Troubleshooting

**Backend won't start:**
- Check PostgreSQL is running
- Verify DATABASE_URL in `.env`
- Run migrations: `pnpm db:migrate`

**Frontend can't connect:**
- Check backend is running on port 3000
- Update API_BASE_URL in `Lea/services/api.ts`
- For Android emulator, use `10.0.2.2` instead of `localhost`

**Groq API errors:**
- Verify GROQ_API_KEY in `.env`
- Check API key is valid at console.groq.com
- Check rate limits

## 📚 Learning Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Groq Documentation](https://console.groq.com/docs)
- [React Native Documentation](https://reactnative.dev/)

## 🤝 Contributing

This is an MVP. Future enhancements could include:
- User authentication with JWT
- Image upload for cases
- Audio/video support
- Offline mode
- Analytics dashboard
- Gamification (points, badges)
- Peer collaboration
- Multi-language support

## 📄 License

MIT

---

**Built with ❤️ for nursing education**


