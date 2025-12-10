import express from 'express';
import cors from 'cors';
import { createUser, getUserByEmail, getUserById } from '../db.js';

const router = express.Router();

// Simple token generation (for demo purposes)
const generateToken = (userId) => {
    return Buffer.from(`${userId}:${Date.now()}`).toString('base64');
};

// Parse token
const parseToken = (token) => {
    try {
        const decoded = Buffer.from(token, 'base64').toString('utf-8');
        const [userId] = decoded.split(':');
        return userId;
    } catch {
        return null;
    }
};

// Middleware to verify auth token
export const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const token = authHeader.split(' ')[1];
    const userId = parseToken(token);

    if (!userId) {
        return res.status(401).json({ error: 'Invalid token' });
    }

    const user = getUserById(userId);
    if (!user) {
        return res.status(401).json({ error: 'User not found' });
    }

    req.userId = userId;
    req.user = user;
    next();
};

// Sign up
router.post('/signup', (req, res) => {
    try {
        const { email, password, name } = req.body;

        if (!email || !password || !name) {
            return res.status(400).json({ error: 'Email, password, and name are required' });
        }

        // Check if user already exists
        const existingUser = getUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Create user (in production, you would hash the password)
        const user = createUser(email, password, name);
        const token = generateToken(user.id);

        res.json({ user, token });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ error: 'Failed to create user' });
    }
});

// Sign in
router.post('/signin', (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const user = getUserByEmail(email);

        if (!user || user.password !== password) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = generateToken(user.id);

        res.json({
            user: { id: user.id, email: user.email, name: user.name },
            token
        });
    } catch (error) {
        console.error('Signin error:', error);
        res.status(500).json({ error: 'Failed to sign in' });
    }
});

// Get current user
router.get('/me', authMiddleware, (req, res) => {
    res.json({ user: req.user });
});

export default router;
