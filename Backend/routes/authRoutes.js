const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { generateToken } = require('../middleware/authMiddleware');

// @route   POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, partnerName, weddingDate } = req.body;

        // 1. Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ error: 'User already exists with this email.' });
        }

        // 2. Create the user (Password hashing is handled in User.js pre-save hook)
        const user = await User.create({
            name,
            email,
            password,
            partnerName,
            weddingDate: weddingDate || null
        });

        if (user) {
            // 3. Send back user data + token
            res.status(201).json({
                message: 'Welcome to Lifetime Memory! 💍',
                token: generateToken(user._id, user.role),
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    partnerName: user.partnerName
                }
            });
        }
    } catch (error) {
        console.error('Registration Error:', error.message);
        // Handle Mongoose validation errors (like password too short)
        if (error.name === 'ValidationError') {
            const firstError = Object.values(error.errors)[0].message;
            return res.status(400).json({ error: firstError });
        }
        res.status(500).json({ error: 'Registration failed. Please try again later.' });
    }
});

// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email }).select('+password');

        if (user && (await user.comparePassword(password))) {
            res.json({
                message: 'Welcome back! 💍',
                token: generateToken(user._id, user.role),
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                }
            });
        } else {
            res.status(401).json({ error: 'Invalid email or password.' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Login failed.' });
    }
});

// @route   GET /api/auth/me
router.get('/me', require('../middleware/authMiddleware').protect, async (req, res) => {
    res.json({ user: req.user });
});

module.exports = router;