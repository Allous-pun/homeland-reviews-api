const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { validateReviewInput } = require('../middleware/validation');
const { createReview } = require('../controllers/reviewController');

// POST /api/reviews - Create a new review
router.post('/reviews', authenticate, validateReviewInput, createReview);

module.exports = router;
