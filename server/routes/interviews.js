import express from 'express';
import {
    createInterview,
    getInterviewsByUserId,
    getInterviewById,
    updateInterview,
    deleteInterview
} from '../db.js';
import { generateInterviewQuestions } from '../services/ai.js';
import { authMiddleware } from './auth.js';

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Get all interviews for current user
router.get('/', (req, res) => {
    try {
        const interviews = getInterviewsByUserId(req.userId);
        res.json(interviews);
    } catch (error) {
        console.error('Get interviews error:', error);
        res.status(500).json({ error: 'Failed to get interviews' });
    }
});

// Get single interview
router.get('/:id', (req, res) => {
    try {
        const interview = getInterviewById(req.params.id);

        if (!interview) {
            return res.status(404).json({ error: 'Interview not found' });
        }

        res.json(interview);
    } catch (error) {
        console.error('Get interview error:', error);
        res.status(500).json({ error: 'Failed to get interview' });
    }
});

// Create new interview
router.post('/', async (req, res) => {
    try {
        const { position, description, experience, techStack } = req.body;

        if (!position || !description || experience === undefined || !techStack) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Generate questions using OpenAI
        const questions = await generateInterviewQuestions(position, description, experience, techStack);

        const interview = createInterview(
            req.userId,
            position,
            description,
            experience,
            techStack,
            questions
        );

        res.json(interview);
    } catch (error) {
        console.error('Create interview error:', error);
        res.status(500).json({ error: 'Failed to create interview' });
    }
});

// Update interview
router.put('/:id', async (req, res) => {
    try {
        const { position, description, experience, techStack } = req.body;

        // Check if interview exists and belongs to user
        const existing = getInterviewById(req.params.id);
        if (!existing) {
            return res.status(404).json({ error: 'Interview not found' });
        }

        if (existing.userId !== req.userId) {
            return res.status(403).json({ error: 'Not authorized' });
        }

        // Regenerate questions
        const questions = await generateInterviewQuestions(position, description, experience, techStack);

        const interview = updateInterview(
            req.params.id,
            position,
            description,
            experience,
            techStack,
            questions
        );

        res.json(interview);
    } catch (error) {
        console.error('Update interview error:', error);
        res.status(500).json({ error: 'Failed to update interview' });
    }
});

// Delete interview
router.delete('/:id', (req, res) => {
    try {
        const existing = getInterviewById(req.params.id);
        if (!existing) {
            return res.status(404).json({ error: 'Interview not found' });
        }

        if (existing.userId !== req.userId) {
            return res.status(403).json({ error: 'Not authorized' });
        }

        deleteInterview(req.params.id);
        res.json({ success: true });
    } catch (error) {
        console.error('Delete interview error:', error);
        res.status(500).json({ error: 'Failed to delete interview' });
    }
});

export default router;
