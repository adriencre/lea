# 🏗️ Architecture Overview

Visual guide to how the nursing education app works.

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        User's Phone                             │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │              React Native App (Expo)                       │ │
│  │                                                            │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │ │
│  │  │  Cases List  │  │  Chat Screen │  │  Auth Screen │    │ │
│  │  │              │  │              │  │              │    │ │
│  │  │  - Browse    │  │  - Ask Qs    │  │  - Login     │    │ │
│  │  │  - Select    │  │  - View Data │  │  - Register  │    │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘    │ │
│  │           │                │                  │           │ │
│  │           └────────────────┴──────────────────┘           │ │
│  │                          │                                │ │
│  │                   ┌──────▼──────┐                        │ │
│  │                   │   API Client │                        │ │
│  │                   │   (Axios)    │                        │ │
│  │                   └──────┬──────┘                        │ │
│  └────────────────────────────┬────────────────────────────┘ │
└────────────────────────────────┼────────────────────────────┘
                                 │ HTTP/HTTPS
                                 │
                    ┌────────────▼────────────┐
                    │   Express REST API      │
                    │   (Node.js + TypeScript)│
                    │                         │
                    │  ┌─────────────────┐   │
                    │  │  Routes         │   │
                    │  │  - /cases       │   │
                    │  │  - /chat        │   │
                    │  │  - /users       │   │
                    │  └────┬────────────┘   │
                    │       │                 │
                    │  ┌────▼────────┐       │
                    │  │  Groq NLU   │       │
                    │  │  Interpreter│       │
                    │  └────┬────────┘       │
                    │       │                 │
                    │  ┌────▼────────┐       │
                    │  │   Prisma    │       │
                    │  │    ORM      │       │
                    │  └────┬────────┘       │
                    └───────┼─────────────────┘
                            │
                    ┌───────▼─────────┐
                    │   PostgreSQL    │
                    │                 │
                    │  ┌───────────┐  │
                    │  │  Cases    │  │
                    │  │  Users    │  │
                    │  │  Progress │  │
                    │  └───────────┘  │
                    └─────────────────┘
                            │
                    ┌───────▼─────────┐
                    │   Groq Cloud    │
                    │  (LLM Service)  │
                    │                 │
                    │  Llama 3.1 70B  │
                    └─────────────────┘
```

## Data Flow: Asking a Question

```
┌─────────────┐
│    USER     │
│ "Quel est   │
│  son pouls?"│
└──────┬──────┘
       │
       │ 1. User types question
       ▼
┌─────────────────────────────────┐
│     FRONTEND (Chat Screen)      │
│                                 │
│  const response = await         │
│  chatAPI.ask(caseId, question)  │
└──────┬──────────────────────────┘
       │
       │ 2. POST /api/chat/ask
       │    {
       │      caseId: 1,
       │      question: "Quel est son pouls?",
       │      revealedData: ["age", "sex"]
       │    }
       ▼
┌─────────────────────────────────┐
│     BACKEND (chat.ts route)     │
│                                 │
│  1. Receive question            │
│  2. Load case from database     │
│  3. Call Groq NLU ──────────────┼──┐
│  4. Get data value              │  │
│  5. Update user progress        │  │
│  6. Return formatted response   │  │
└──────┬──────────────────────────┘  │
       │                              │
       │                              │ 3. interpretQuestion()
       │                              ▼
       │                    ┌─────────────────────┐
       │                    │   GROQ NLU ENGINE   │
       │                    │                     │
       │                    │  System Prompt:     │
       │                    │  "Map question to   │
       │                    │   datakey"          │
       │                    │                     │
       │                    │  Available keys:    │
       │                    │  - heart_rate       │
       │                    │  - blood_pressure   │
       │                    │  - ...              │
       │                    └──────┬──────────────┘
       │                           │
       │ 4. Response:              │
       │    "heart_rate"           │
       │    ◄──────────────────────┘
       │
       │ 5. Get value from Case table
       │    case.heart_rate = 98
       │
       │ 6. Format response:
       │    "FC: 98 bpm"
       │
       │ 7. Update UserProgress.revealed_data
       │    [..., "heart_rate"]
       │
       │ 8. Return JSON
       ▼
┌─────────────────────────────────┐
│     FRONTEND (Chat Screen)      │
│                                 │
│  Display message:               │
│  ┌──────────────────────┐      │
│  │  User: Quel est son  │      │
│  │        pouls ?       │      │
│  └──────────────────────┘      │
│  ┌──────────────────────┐      │
│  │  Bot: FC: 98 bpm     │      │
│  └──────────────────────┘      │
└─────────────────────────────────┘
       │
       │ 9. User sees answer
       ▼
┌─────────────┐
│    USER     │
│   Reads:    │
│  "FC: 98"   │
└─────────────┘
```

## NLU Processing Detail

```
┌──────────────────────────────────────────────────────────────┐
│                    Groq NLU Processing                       │
└──────────────────────────────────────────────────────────────┘

INPUT: User's question in natural language
  ↓
┌─────────────────────────────────────────────────────────────┐
│  "Quelles sont ses constantes ?"                            │
│  "What is the pulse?"                                       │
│  "Montre-moi l'ECG"                                         │
│  "A-t-il des antécédents de diabète ?"                     │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│               System Prompt + Context                       │
│                                                             │
│  "You are an NLU system. Map the question to a datakey."   │
│                                                             │
│  Available datakeys (not yet revealed):                     │
│  - heart_rate: heart rate, pulse, pouls, FC                │
│  - blood_pressure: TA, tension, blood pressure             │
│  - ecg: ECG, EKG, electrocardiogram                        │
│  - antecedents: history, antécédents, ATCD                 │
│  ...                                                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              Groq Cloud (Llama 3.1 70B)                     │
│                                                             │
│  Processing...                                              │
│  - Semantic understanding                                   │
│  - Multilingual support (FR/EN)                            │
│  - Medical terminology mapping                              │
│  - Context awareness                                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                     NLU Response                            │
│                                                             │
│  "heart_rate"      ← matched to database field             │
│  "vital_signs"     ← special aggregated key                │
│  "unknown"         ← couldn't match                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              Backend Data Retrieval                         │
│                                                             │
│  if (datakey === 'heart_rate'):                            │
│    return case.heart_rate + " bpm"                         │
│                                                             │
│  if (datakey === 'vital_signs'):                           │
│    return {                                                 │
│      blood_pressure: "145/92 mmHg",                        │
│      heart_rate: "98 bpm",                                 │
│      ...                                                    │
│    }                                                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   Formatted Response                        │
│                                                             │
│  {                                                          │
│    "type": "data",                                         │
│    "datakey": "heart_rate",                                │
│    "value": 98,                                            │
│    "message": "FC: 98 bpm",                                │
│    "confidence": 0.9                                       │
│  }                                                          │
└─────────────────────────────────────────────────────────────┘
```

## Database Schema Relationships

```
┌─────────────┐
│  Specialty  │
│             │
│  specialty  │
│  _id (PK)   │
│  name       │
└──────┬──────┘
       │
       │ 1:N
       │
┌──────▼───────────────────────────────────────────┐
│                 Case                             │
│                                                  │
│  case_id (PK)                                   │
│  title, age, sex, main_symptom                  │
│  blood_pressure_systolic, heart_rate, ...       │
│  correct_diagnosis, pathophysiology, ...        │
│  specialty_id (FK)                              │
└──┬────────┬─────────┬───────────────────────────┘
   │        │         │
   │ 1:N    │ 1:N     │ 1:N
   │        │         │
   ▼        ▼         ▼
┌────────┐ ┌──────┐  ┌──────────┐
│Antece- │ │Media │  │Question  │
│dent    │ │      │  │          │
│        │ │type  │  │text      │
│category│ │url   │  │order     │
│descrip-│ └──────┘  └─────┬────┘
│tion    │                 │
└────────┘                 │ 1:N
                           │
                           ▼
                      ┌─────────┐
                      │ Option  │
                      │         │
                      │ text    │
                      │ correct │
                      └─────────┘

┌──────────────┐
│    User      │
│              │
│  user_id(PK) │
│  username    │
│  email       │
│  password    │
└──────┬───────┘
       │
       │ 1:N
       │
┌──────▼──────────────────────┐
│      UserProgress           │
│                             │
│  progress_id (PK)           │
│  user_id (FK)               │
│  case_id (FK)               │
│  revealed_data (JSON)       │◄─── ["age", "heart_rate", ...]
│  messages (JSON)            │◄─── [{question, response}, ...]
│  diagnosis_attempt          │
│  is_correct                 │
└─────────────────────────────┘
```

## State Management Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend State                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────┐
│  AuthContext    │  ← Global user state
│                 │
│  - user         │  ← Persisted to AsyncStorage
│  - login()      │
│  - logout()     │
└────────┬────────┘
         │
         │ Provides user to all screens
         │
┌────────▼─────────────────────────────────────────────────┐
│                    App Screens                           │
└──────────────────────────────────────────────────────────┘

Cases List Screen              Chat Screen
┌─────────────────┐            ┌─────────────────────────┐
│ State:          │            │ State:                  │
│ - cases[]       │            │ - caseData             │
│ - loading       │            │ - messages[]            │
│ - error         │            │ - inputText             │
│                 │            │ - revealedData[]        │
│ Effects:        │            │ - sending               │
│ - Load cases    │            │                         │
│   on mount      │            │ Effects:                │
└─────────────────┘            │ - Load case on mount    │
                               │                         │
                               │ Functions:              │
                               │ - sendMessage()         │
                               │ - submitDiagnosis()     │
                               └─────────────────────────┘
```

## Performance Considerations

### Backend Optimization
```
Request → Rate Limiter → Cache Check → Database → Response
                              ↓
                          If cached:
                          Return immediately
                              ↓
                          If not:
                          Query DB → Cache result → Return
```

### Frontend Optimization
```
Component Render
      ↓
React.memo checks
      ↓
Props changed? ──No──→ Skip render
      ↓ Yes
Render component
      ↓
Virtual DOM diff
      ↓
Update real DOM
```

## Security Layers

```
┌────────────────────────────────────────────────┐
│              Security Flow                     │
└────────────────────────────────────────────────┘

Request
  ↓
HTTPS/TLS Encryption
  ↓
CORS Check
  ↓
Rate Limiting
  ↓
JWT Validation (TODO)
  ↓
Input Validation (TODO)
  ↓
SQL Injection Protection (Prisma)
  ↓
Business Logic
  ↓
Database (Encrypted at rest)
```

## Deployment Architecture (Production)

```
┌─────────────────────────────────────────────────────────┐
│                      USERS                              │
└──────────────────────┬──────────────────────────────────┘
                       │
                ┌──────▼──────┐
                │   CDN       │ ← Static assets
                │  (Cloudflare)│
                └──────┬──────┘
                       │
                ┌──────▼──────────────┐
                │  Load Balancer      │
                └──────┬──────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
┌───────▼──────┐ ┌────▼──────┐ ┌─────▼──────┐
│  Backend     │ │  Backend  │ │  Backend   │ ← Auto-scaling
│  Instance 1  │ │  Instance2│ │  Instance N│
└───────┬──────┘ └────┬──────┘ └─────┬──────┘
        │              │              │
        └──────────────┼──────────────┘
                       │
                ┌──────▼──────────┐
                │   PostgreSQL    │
                │   (Primary)     │
                └──────┬──────────┘
                       │
                ┌──────▼──────────┐
                │   PostgreSQL    │
                │   (Replica)     │
                └─────────────────┘

                ┌─────────────────┐
                │   Redis Cache   │
                └─────────────────┘

                ┌─────────────────┐
                │   Groq API      │
                └─────────────────┘
```

---

**This architecture provides:**
- ✅ Scalability
- ✅ Maintainability
- ✅ Security
- ✅ Performance
- ✅ Developer Experience

