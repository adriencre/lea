# Nursing Education App - Backend

Backend API for the nursing education app with interactive case investigations using Groq NLU.

## Features

- 🏥 Clinical case management with granular data fields
- 🤖 Groq-powered NLU for question interpretation
- 💬 Interactive chat-based investigation
- 📊 User progress tracking
- 🎯 Diagnosis validation

## Setup

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and Groq API key
   ```

3. **Setup database:**
   ```bash
   # Run migrations
   pnpm db:migrate
   
   # Seed with sample data
   pnpm db:seed
   ```

4. **Start development server:**
   ```bash
   pnpm dev
   ```

## Environment Variables

- `DATABASE_URL`: PostgreSQL connection string
- `GROQ_API_KEY`: Your Groq API key (get it from https://console.groq.com)
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)

## API Endpoints

### Cases
- `GET /api/cases` - List all validated cases
- `GET /api/cases/:id/initial` - Get initial case info (minimal)
- `GET /api/cases/:id/full` - Get complete case data
- `POST /api/cases/:id/diagnosis` - Submit diagnosis attempt

### Chat
- `POST /api/chat/ask` - Ask a question about a case
- `GET /api/chat/progress/:userId/:caseId` - Get progress

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login
- `GET /api/users/:id/progress` - Get user's progress

## How the NLU Works

The Groq API acts as an NLU router:
1. Student asks: "Quel est son pouls ?"
2. Groq interprets this and returns: `{"datakey": "heart_rate"}`
3. Backend fetches the actual heart_rate value from database
4. Response sent to student with the data

This approach ensures:
- Medical accuracy (data comes from curated database)
- Natural interaction (students can ask in their own words)
- Progressive disclosure (data revealed piece by piece)

## Database Schema

Key models:
- `Case` - Clinical cases with detailed fields
- `Antecedent` - Patient medical history
- `User` - Students and instructors
- `UserProgress` - Tracks revealed data and chat history
- `Question` - MCQ questions for assessment
- `Specialty` - Medical specialties

## Development

```bash
# Run migrations
pnpm db:migrate

# Open Prisma Studio (database GUI)
pnpm db:studio

# Generate Prisma Client
pnpm db:generate
```

## Production Notes

⚠️ **Important for production:**
- Hash passwords (currently plain text for MVP)
- Add JWT authentication
- Add rate limiting
- Add input validation (Zod schemas)
- Add proper error handling
- Add logging (Winston/Pino)
- Add API documentation (Swagger)


