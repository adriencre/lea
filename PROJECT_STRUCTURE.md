# 📁 Project Structure

Complete overview of the nursing education app codebase.

## Directory Tree

```
App_lea/
│
├── 📦 backend/                    # Node.js + Express Backend
│   ├── prisma/
│   │   └── schema.prisma         # Database schema (Cases, Users, Progress)
│   │
│   ├── src/
│   │   ├── index.ts              # Express server entry point
│   │   ├── groq-nlu.ts           # Groq NLU integration & data mapping
│   │   ├── seed.ts               # Database seeding script
│   │   │
│   │   └── routes/
│   │       ├── cases.ts          # Case endpoints (list, get, diagnose)
│   │       ├── chat.ts           # Chat endpoints (ask, progress)
│   │       └── users.ts          # User endpoints (register, login)
│   │
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example              # Environment template
│   └── README.md                 # Backend documentation
│
├── 📱 Lea/                        # React Native + Expo Frontend
│   ├── app/
│   │   ├── _layout.tsx           # Root layout with AuthProvider
│   │   │
│   │   ├── (tabs)/               # Tab navigation
│   │   │   ├── _layout.tsx       # Tabs layout
│   │   │   ├── index.tsx         # Cases list screen ✨
│   │   │   └── explore.tsx       # Explore tab
│   │   │
│   │   ├── case/
│   │   │   └── [id].tsx          # Chat investigation screen ✨
│   │   │
│   │   └── modal.tsx
│   │
│   ├── components/               # Reusable UI components
│   │   ├── themed-text.tsx
│   │   ├── themed-view.tsx
│   │   └── ui/
│   │
│   ├── services/
│   │   └── api.ts                # API client (axios) ✨
│   │
│   ├── contexts/
│   │   └── AuthContext.tsx       # Authentication context ✨
│   │
│   ├── types/
│   │   └── index.ts              # TypeScript types ✨
│   │
│   ├── constants/
│   │   └── theme.ts              # Theme constants
│   │
│   ├── hooks/
│   │   └── use-color-scheme.ts
│   │
│   ├── assets/                   # Images, fonts
│   │
│   ├── package.json
│   └── tsconfig.json
│
├── 📄 Configuration Files
│   ├── package.json              # Monorepo root config
│   ├── pnpm-workspace.yaml       # PNPM workspace config
│   ├── .gitignore
│   │
│   └── 📚 Documentation
│       ├── README.md             # Main documentation
│       ├── SETUP.md              # Quick setup guide
│       └── PROJECT_STRUCTURE.md  # This file
```

## Key Files Explained

### Backend

#### `prisma/schema.prisma`
Complete database schema with:
- `Case`: Clinical scenarios with granular data fields
- `Antecedent`: Patient medical history
- `Media`: Images, ECG, X-rays
- `Question`: MCQ questions
- `User`: Students and instructors
- `UserProgress`: Tracks revealed data and chat history
- `Specialty`: Medical specialties

#### `src/groq-nlu.ts`
- `DATA_KEY_MAP`: Maps database fields to natural language terms
- `interpretQuestion()`: Uses Groq to understand user questions
- `getDataValue()`: Retrieves actual data from case

#### `src/routes/chat.ts`
- `POST /ask`: Main chat endpoint
  1. Receives user question
  2. Calls Groq NLU to interpret
  3. Fetches data from database
  4. Updates user progress
  5. Returns formatted response

### Frontend

#### `app/(tabs)/index.tsx` - Cases List
- Fetches all validated cases from API
- Displays case cards with metadata
- Navigates to chat screen on tap

#### `app/case/[id].tsx` - Chat Investigation
- Loads initial minimal case info
- Manages chat messages state
- Sends questions to backend
- Displays responses
- Allows diagnosis submission

#### `services/api.ts`
- Axios client configured for backend
- API functions for cases, chat, users
- Base URL configuration for different environments

#### `contexts/AuthContext.tsx`
- Manages user authentication state
- Persists user data to AsyncStorage
- Provides login/logout/register functions

## Data Flow

### Case Investigation Flow

```
1. User selects case
   └─> GET /api/cases/:id/initial
       └─> Minimal case info displayed

2. User asks question: "Quel est son pouls ?"
   └─> POST /api/chat/ask
       ├─> Groq NLU interprets → "heart_rate"
       ├─> Fetch value from Case table
       ├─> Update UserProgress.revealed_data
       └─> Return "FC: 98 bpm"

3. User submits diagnosis
   └─> POST /api/cases/:id/diagnosis
       ├─> Compare with correct_diagnosis
       └─> Return feedback + learning points
```

### NLU Processing

```
User Question: "Quelles sont ses constantes ?"
       ↓
Groq LLM (llama-3.3-70b-versatile)
       ↓
Datakey: "vital_signs"
       ↓
Backend retrieves:
  - blood_pressure
  - heart_rate
  - respiratory_rate
  - temperature
  - spo2
       ↓
Formatted Response sent to user
```

## Database Schema Overview

### Case (Clinical Scenario)
- Patient info: age, sex
- Symptoms: main_symptom, history, onset, pain details
- Vital signs: BP, HR, RR, temp, SpO2
- Physical exam: cardiac, pulmonary, neuro, etc.
- Labs: CBC, electrolytes, troponin, etc.
- Imaging: X-ray, ECG, CT findings
- Diagnosis: correct_diagnosis, pathophysiology, treatment

### UserProgress (Tracking)
```json
{
  "revealed_data": ["age", "heart_rate", "blood_pressure"],
  "messages": [
    {
      "timestamp": "2025-10-01T10:30:00Z",
      "question": "Quel est son pouls ?",
      "response": "FC: 98 bpm",
      "datakey": "heart_rate"
    }
  ]
}
```

## API Endpoints

### Cases
- `GET /api/cases` → List all cases
- `GET /api/cases/:id/initial` → Minimal case info
- `GET /api/cases/:id/full` → Complete case (for review)
- `POST /api/cases/:id/diagnosis` → Submit diagnosis

### Chat
- `POST /api/chat/ask` → Ask question
  ```json
  {
    "caseId": 1,
    "userId": 1,
    "question": "Quel est son pouls ?",
    "revealedData": ["age", "sex"]
  }
  ```
- `GET /api/chat/progress/:userId/:caseId` → Get progress

### Users
- `POST /api/users/register` → Register
- `POST /api/users/login` → Login
- `GET /api/users/:id/progress` → All user progress

## Technology Choices

### Why Groq?
- **Fast**: Optimized inference for real-time chat
- **Accurate**: Llama 3.1 70B for reliable NLU
- **Cost-effective**: Free tier for development

### Why Prisma?
- **Type-safe**: Auto-generated TypeScript types
- **Migrations**: Easy schema evolution
- **Studio**: Built-in database GUI

### Why Expo?
- **Fast development**: Hot reload, easy setup
- **Cross-platform**: iOS, Android, Web
- **OTA updates**: Update app without app store

### Why PNPM Workspaces?
- **Faster**: Efficient package management
- **Monorepo**: Share code between backend/frontend
- **Disk efficient**: Symlinked node_modules

## Adding Features

### Add a New Data Field

1. **Update Schema** (`backend/prisma/schema.prisma`):
   ```prisma
   model Case {
     // ... existing fields
     new_field String?
   }
   ```

2. **Migrate**: `pnpm --filter backend db:migrate`

3. **Update NLU Map** (`backend/src/groq-nlu.ts`):
   ```typescript
   export const DATA_KEY_MAP = {
     // ... existing
     'new_field': 'new field, nouveau champ',
   };
   ```

4. **Update Seed** (`backend/src/seed.ts`):
   Add sample data for new_field

### Add a New Screen

1. Create file: `Lea/app/new-screen.tsx`
2. Add to navigation: `Lea/app/_layout.tsx`
3. Link from existing screen: `<Link href="/new-screen">`

## Security Considerations

### Current (MVP)
- ❌ Plain text passwords
- ❌ No JWT tokens
- ❌ No rate limiting
- ❌ No input validation

### Production Requirements
- ✅ Bcrypt password hashing
- ✅ JWT authentication
- ✅ Rate limiting (express-rate-limit)
- ✅ Input validation (Zod)
- ✅ CORS configuration
- ✅ HTTPS only
- ✅ SQL injection protection (Prisma handles this)
- ✅ XSS protection

## Performance Optimization

### Backend
- Use database indexes on frequently queried fields
- Implement caching (Redis) for case data
- Use connection pooling for database
- Compress API responses

### Frontend
- Lazy load screens
- Optimize images (use expo-image)
- Cache API responses
- Implement virtual lists for long content

## Testing Strategy

### Backend Tests (TODO)
- Unit tests for NLU interpretation
- Integration tests for API endpoints
- Test Groq fallback logic

### Frontend Tests (TODO)
- Component tests with Jest
- E2E tests with Detox
- Snapshot tests for UI

## Deployment

### Backend
- Deploy to Railway, Render, or Heroku
- Use managed PostgreSQL (Supabase, Neon)
- Set environment variables
- Enable HTTPS

### Frontend
- Build: `pnpm --filter Lea build`
- Submit to App Store / Play Store
- Or use Expo EAS for OTA updates

---

**Last Updated**: October 2025

