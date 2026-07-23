const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const axios = require('axios');

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

// @desc    Forward assessment to ML service
// @route   POST /api/ml/assess
// @access  Private
router.post('/assess', auth, async (req, res) => {
    try {
        const response = await axios.post(`${ML_SERVICE_URL}/api/assess`, req.body);
        // Optionally save results to profile here
        res.json(response.data);
    } catch (err) {
        console.error('Error contacting ML service', err.message);
        res.status(500).send('ML Service Error');
    }
});

// @desc    Forward recommendation request to ML service
// @route   POST /api/ml/recommend
// @access  Private
router.post('/recommend', auth, async (req, res) => {
    try {
        const response = await axios.post(`${ML_SERVICE_URL}/api/recommend`, req.body);
        res.json(response.data);
    } catch (err) {
        console.error('Error contacting ML service', err.message);
        res.status(500).send('ML Service Error');
    }
});

// @desc    Forward resume analysis to ML service
// @route   POST /api/ml/analyze-resume
// @access  Private
router.post('/analyze-resume', auth, async (req, res) => {
    try {
        // Note: If sending form-data containing file, need to handle multipart conversion. 
        // This is a naive pass-through for now.
        const response = await axios.post(`${ML_SERVICE_URL}/api/analyze-resume?resume_text=${req.body.resume_text || ''}`);
        res.json(response.data);
    } catch (err) {
        console.error('Error contacting ML service', err.message);
        res.status(500).send('ML Service Error');
    }
});

module.exports = router;
