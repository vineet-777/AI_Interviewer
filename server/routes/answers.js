import express from 'express';
import { createUserAnswer, getUserAnswersByInterviewId, checkAnswerExists } from '../db.js';
import { evaluateAnswer } from '../services/ai.js';
import { authMiddleware } from './auth.js';

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Get answers for an interview
router.get('/:interviewId', (req, res) => {
    try {
        const answers = getUserAnswersByInterviewId(req.params.interviewId, req.userId);
        res.json(answers);
    } catch (error) {
        console.error('Get answers error:', error);
        res.status(500).json({ error: 'Failed to get answers' });
    }
});

// Evaluate an answer (without saving)
router.post('/evaluate', async (req, res) => {
    try {
        const { question, correctAnswer, userAnswer } = req.body;

        if (!question || !correctAnswer || !userAnswer) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const result = await evaluateAnswer(question, correctAnswer, userAnswer);
        res.json(result);
    } catch (error) {
        console.error('Evaluate answer error:', error);
        res.status(500).json({ error: 'Failed to evaluate answer' });
    }
});

// Save answer with feedback
router.post('/', async (req, res) => {
    try {
        const { mockIdRef, question, correct_ans, user_ans, feedback, rating } = req.body;

        if (!mockIdRef || !question || !correct_ans || !user_ans) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Check if already answered
        const existing = checkAnswerExists(req.userId, question);
        if (existing) {
            return res.status(400).json({ error: 'You have already answered this question' });
        }

        const answer = createUserAnswer(
            mockIdRef,
            req.userId,
            question,
            correct_ans,
            user_ans,
            feedback,
            rating
        );

        res.json(answer);
    } catch (error) {
        console.error('Save answer error:', error);
        res.status(500).json({ error: 'Failed to save answer' });
    }
});

export default router;
