const express = require('express');
const axios = require('axios');
const router = express.Router();

// @route   POST /api/predict-severity
// @desc    Get severity prediction from ML service
// @access  Public
router.post('/', async (req, res) => {
    const { description } = req.body;

    if (!description) {
        return res.status(400).json({ message: 'Description is required' });
    }

    try {
        // Assume ML service runs on port 5001
        const response = await axios.post('http://localhost:5001/predict', { description });
        res.json(response.data);
    } catch (err) {
        console.error('ML Service Error:', err.message);
        // Fallback logic if ML service is down
        console.log('Falling back to rule-based prediction');

        const desc = description.toLowerCase();
        let severity = 'Low';
        if (desc.includes('fire') || desc.includes('explosion') || desc.includes('smoke')) severity = 'Critical';
        else if (desc.includes('spark') || desc.includes('flash') || desc.includes('trip')) severity = 'High';
        else if (desc.includes('fluctuation') || desc.includes('dim')) severity = 'Medium';

        res.json({ severity, method: 'fallback' });
    }
});

module.exports = router;
