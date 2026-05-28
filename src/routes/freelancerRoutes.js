const express = require('express');
const router = express.Router();
const { validatePagination } = require('../middleware/validation');
const { getFreelancerReviews, getFreelancerRatingStats } = require('../controllers/freelancerController');

// GET /api/freelancers/:id/reviews - Get paginated reviews for a freelancer
router.get('/freelancers/:id/reviews', validatePagination, getFreelancerReviews);

// GET /api/freelancers/:id/rating-stats - Get rating statistics for a freelancer
router.get('/freelancers/:id/rating-stats', getFreelancerRatingStats);

module.exports = router;
