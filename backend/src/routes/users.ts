import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

/**
 * POST /api/users/register
 * Register a new user (simplified - no password hashing for MVP)
 */
router.post('/register', async (req, res) => {
  try {
    const { email, username, password, firstName, lastName } = req.body;
    
    // Check if user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email },
          { username }
        ]
      }
    });
    
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }
    
    // Create user (in production, hash the password!)
    const user = await prisma.user.create({
      data: {
        email,
        username,
        password_hash: password, // TODO: Hash this in production!
        first_name: firstName,
        last_name: lastName,
        role: 'student'
      },
      select: {
        user_id: true,
        email: true,
        username: true,
        first_name: true,
        last_name: true,
        role: true
      }
    });
    
    res.status(201).json(user);
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'Failed to register user' });
  }
});

/**
 * POST /api/users/login
 * Login user (simplified - no JWT for MVP)
 */
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const user = await prisma.user.findUnique({
      where: { username },
      select: {
        user_id: true,
        email: true,
        username: true,
        password_hash: true,
        first_name: true,
        last_name: true,
        role: true
      }
    });
    
    if (!user || user.password_hash !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Remove password from response
    const { password_hash, ...userWithoutPassword } = user;
    
    res.json(userWithoutPassword);
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
});

/**
 * GET /api/users/:id/progress
 * Get all progress for a user
 */
router.get('/:id/progress', async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    
    const progress = await prisma.userProgress.findMany({
      where: { user_id: userId },
      include: {
        case: {
          select: {
            case_id: true,
            title: true,
            difficulty: true
          }
        }
      },
      orderBy: { started_at: 'desc' }
    });
    
    res.json(progress);
  } catch (error) {
    console.error('Error fetching user progress:', error);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

export default router;


