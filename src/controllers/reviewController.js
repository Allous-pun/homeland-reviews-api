const Contract = require('../models/Contract');
const Review = require('../models/Review');
const RatingService = require('../services/ratingService');

const createReview = async (req, res) => {
  try {
    const { contract_id, rating, comment } = req.body;
    const reviewer_id = req.user.id;
    
    console.log(`📝 Creating review - User: ${reviewer_id}, Contract: ${contract_id}`);
    
    // 1. Verify contract exists and get details
    const contract = await Contract.findById(contract_id);
    if (!contract) {
      return res.status(404).json({ 
        error: 'Contract not found',
        code: 'CONTRACT_NOT_FOUND'
      });
    }
    
    // 2. Check if the authenticated user is the client who owns the contract
    if (contract.client_id !== reviewer_id) {
      return res.status(403).json({ 
        error: 'Only the client who owns this contract can leave a review',
        code: 'NOT_CONTRACT_OWNER'
      });
    }
    
    // 3. Check contract status is 'approved'
    if (contract.status !== 'approved') {
      return res.status(403).json({ 
        error: `Cannot review contract with status '${contract.status}'. Only 'approved' contracts can be reviewed.`,
        code: 'INVALID_CONTRACT_STATUS',
        current_status: contract.status
      });
    }
    
    // 4. Check if a review already exists for this contract
    const reviewExists = await Review.existsForContract(contract_id);
    if (reviewExists) {
      return res.status(409).json({ 
        error: 'A review already exists for this contract. Maximum one review per contract.',
        code: 'REVIEW_ALREADY_EXISTS'
      });
    }
    
    // 5. Create the review
    const newReview = await Review.create({
      contractId: contract_id,
      reviewerId: reviewer_id,
      freelancerId: contract.freelancer_id,
      rating,
      comment
    });
    
    // 6. Atomically update freelancer's average rating
    const updatedFreelancer = await RatingService.updateFreelancerAverageRating(contract.freelancer_id);
    
    // Get rating statistics for additional context
    const ratingStats = await RatingService.getRatingStats(contract.freelancer_id);
    
    console.log(`✅ Review created successfully - Contract: ${contract_id}, Rating: ${rating}`);
    
    // Return success response with updated freelancer profile
    res.status(201).json({
      success: true,
      message: 'Review created successfully',
      data: {
        review: {
          id: newReview.id,
          contract_id: newReview.contract_id,
          rating: newReview.rating,
          comment: newReview.comment,
          created_at: newReview.created_at
        },
        freelancer: updatedFreelancer,
        statistics: ratingStats
      }
    });
    
  } catch (error) {
    console.error('❌ Error creating review:', error);
    res.status(500).json({ 
      error: 'Failed to create review',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
      code: 'INTERNAL_ERROR'
    });
  }
};

module.exports = { createReview };
