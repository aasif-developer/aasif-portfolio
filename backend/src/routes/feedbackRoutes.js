const express = require('express');
const validateFeedback = require('../validators/feedbackValidator');
const { submitFeedback } = require('../controllers/feedbackController');

const router = express.Router();

router.post('/', validateFeedback, submitFeedback);

module.exports = router;
