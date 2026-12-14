const express = require('express');
const { createFeedback, getAllFeedback } = require('../controllers/feedbackController');
const { validateFeedbackInput } = require('../middleware/validateFeedback');
const { verifyAdmin } = require('../middleware/adminAuth');

const router = express.Router();

router.post('/', validateFeedbackInput, createFeedback);
router.get('/', verifyAdmin, getAllFeedback);

module.exports = router;