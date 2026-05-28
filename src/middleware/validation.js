const validateReviewInput = (req, res, next) => {
  const { contract_id, rating, comment } = req.body;
  const errors = [];
  
  // Check required fields
  if (!contract_id) {
    errors.push('contract_id is required');
  } else if (isNaN(parseInt(contract_id))) {
    errors.push('contract_id must be a valid number');
  }
  
  if (!rating && rating !== 0) {
    errors.push('rating is required');
  } else if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.push('rating must be an integer between 1 and 5');
  }
  
  if (!comment) {
    errors.push('comment is required');
  } else if (comment.trim().length < 20) {
    errors.push(`comment must be at least 20 characters (current: ${comment.trim().length})`);
  } else if (comment.trim().length > 1000) {
    errors.push('comment must not exceed 1000 characters');
  }
  
  if (errors.length > 0) {
    return res.status(400).json({ 
      error: 'Validation failed', 
      details: errors 
    });
  }
  
  // Sanitize inputs
  req.body.contract_id = parseInt(contract_id);
  req.body.rating = parseInt(rating);
  req.body.comment = comment.trim();
  
  next();
};

const validatePagination = (req, res, next) => {
  let { page, limit } = req.query;
  
  page = parseInt(page);
  limit = parseInt(limit);
  
  if (isNaN(page) || page < 1) {
    page = 1;
  }
  
  if (isNaN(limit) || limit < 1) {
    limit = 10;
  }
  
  if (limit > 100) {
    limit = 100; // Max limit to prevent abuse
  }
  
  req.pagination = { page, limit };
  next();
};

module.exports = { validateReviewInput, validatePagination };
