import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import casesRouter from './routes/cases';
import chatRouter from './routes/chat';
import usersRouter from './routes/users';
import gamificationRouter from './routes/gamification';
import smartQuestionsRouter from './routes/smart-questions';
import revisionRouter from './routes/revision';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/cases', casesRouter);
app.use('/api/chat', chatRouter);
app.use('/api/users', usersRouter);
app.use('/api/gamification', gamificationRouter);
app.use('/api/smart-questions', smartQuestionsRouter);
app.use('/api/revision', revisionRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default app;


