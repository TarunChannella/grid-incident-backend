const express = require('express');
const router = express.Router();
const Announcement = require('../models/Announcement');

// @route   POST /api/announcements
// @desc    Create a new broadcast announcement
// @access  Public (for now, Admin expected)
router.post('/', async (req, res) => {
    try {
        const newAnnouncement = await Announcement.createAnnouncement(req.body);
        res.status(201).json(newAnnouncement);
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
});

// @route   GET /api/announcements
// @desc    Get recent broadcast announcements
// @access  Public
router.get('/', async (req, res) => {
    try {
        const announcements = await Announcement.getRecentAnnouncements();
        res.json(announcements);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
