const express = require('express');
const router = express.Router();
const User = require('../models/User');

// @route   POST /api/users
// @desc    Register a new user in Supabase
// @access  Public
router.post('/', async (req, res) => {
    try {
        const newUser = await User.createUser(req.body);
        res.status(201).json(newUser);
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
});

// @route   GET /api/users/engineers
// @desc    Get all engineers for assignment
// @access  Public (for now, Admin expected)
router.get('/engineers', async (req, res) => {
    try {
        const engineers = await User.getEngineers();
        res.json(engineers);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
