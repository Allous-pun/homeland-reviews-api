const Review = require('../models/Review');
const User = require('../models/User');
const RatingService = require('../services/ratingService');

const getFreelancerReviews = async (req, res) => {
  try {
    const freelancerId = parseInt(req.params.id);
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    console.log(`Fetching reviews for freelancer ${freelancerId}, page ${page}, limit ${limit}`);
    
    // Check if freelancer exists
    const freelancer = await User.findById(freelancerId);
    if (!freelancer) {
      return res.status(404).json({ 
        error: 'Freelancer not found',
        code: 'FREELANCER_NOT_FOUND'
      });
    }
    
    // Check if user is a freelancer
    if (freelancer.role !== 'freelancer') {
      return res.status(400).json({ 
        error: 'The requested user is not a freelancer',
        code: 'NOT_A_FREELANCER'
      });
    }
    
    // Get paginated reviews
    const { reviews, pagination } = await Review.findByFreelancer(freelancerId, page, limit);
    
    // Get rating statistics
    const ratingStats = await RatingService.getRatingStats(freelancerId);
    
    res.json({
      success: true,
      data: {
        freelancer: {
          id: freelancer.id,
          name: freelancer.full_name,
          email: freelancer.email,
          average_rating: freelancer.average_rating
        },
        statistics: ratingStats,
        reviews: reviews,
        pagination: pagination
      }
    });
    
  } catch (error) {
    console.error('❌ Error fetching reviews:', error);
    res.status(500).json({ 
      error: 'Failed to fetch reviews',
      message: error.message,
      code: 'INTERNAL_ERROR'
    });
  }
};

const getFreelancerRatingStats = async (req, res) => {
  try {
    const freelancerId = parseInt(req.params.id);
    
    const freelancer = await User.findById(freelancerId);
    if (!freelancer) {
      return res.status(404).json({ 
        error: 'Freelancer not found',
        code: 'FREELANCER_NOT_FOUND'
      });
    }
    
    const ratingStats = await RatingService.getRatingStats(freelancerId);
    
    res.json({
      success: true,
      data: {
        freelancer_id: freelancerId,
        freelancer_name: freelancer.full_name,
        average_rating: parseFloat(freelancer.average_rating),
        ...ratingStats
      }
    });
    
  } catch (error) {
    console.error('❌ Error fetching rating stats:', error);
    res.status(500).json({ 
      error: 'Failed to fetch rating statistics',
      code: 'INTERNAL_ERROR'
    });
  }
};

module.exports = { getFreelancerReviews, getFreelancerRatingStats };
