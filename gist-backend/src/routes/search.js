const express = require('express');
const { searchProfiles } = require('../controllers/searchController');

const router = express.Router();

// Rate limiting middleware for search endpoints
const searchRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60, // 60 requests per minute per IP
  message: {
    success: false,
    error: 'Too many search requests. Please try again later.',
    code: 'RATE_LIMITED',
    retry_after: 60
  },
  standardHeaders: true, // Return rate limit info in headers
  legacyHeaders: false,
});

// Validation middleware for search queries
const validateSearchQuery = [
  query('name')
    .notEmpty()
    .withMessage('Name parameter is required')
    .isLength({ min: 1, max: 50 })
    .withMessage('Name must be between 1 and 50 characters')
    .matches(/^[a-zA-Z0-9._-]+$/)
    .withMessage('Name can only contain letters, numbers, dots, hyphens, and underscores'),
];

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      code: 'VALIDATION_ERROR',
      details: errors.array()
    });
  }
  next();
};

/**
 * @route GET /api/search
 * @desc Search for public profiles by name/username
 * @query {string} name - Name or username to search for
 * @access Public (rate-limited)
 * 
 * @example
 * GET /api/search?name=johndoe
 * 
 * @response
 * {
 *   "success": true,
 *   "data": {
 *     "query": "johndoe",
 *     "profiles": [...],
 *     "summary": {...}
 *   }
 * }
 */
router.get(
  '/',
  searchRateLimit,
  validateSearchQuery,
  handleValidationErrors,
  searchProfiles
);

/**
 * @route GET /api/search/health
 * @desc Check the health status of the search service
 * @access Public
 * 
 * @response
 * {
 *   "success": true,
 *   "service": "search-controller",
 *   "status": "healthy",
 *   "checks": {
 *     "scraping_service": "pass"
 *   }
 * }
 */
router.get('/health', searchController.healthCheck);

/**
 * @route GET /api/search/info
 * @desc Get information about the scraping service capabilities
 * @access Public
 * 
 * @response
 * {
 *   "success": true,
 *   "data": {
 *     "name": "Gist Profile Search Service",
 *     "capabilities": {...},
 *     "rate_limits": {...}
 *   }
 * }
 */
router.get('/info', searchController.getServiceInfo);

/**
 * @route POST /api/search/batch
 * @desc Search for multiple profiles in a single request
 * @body {string[]} names - Array of names/usernames to search for
 * @access Public (rate-limited)
 * 
 * @example
 * POST /api/search/batch
 * {
 *   "names": ["johndoe", "janedoe", "bobsmith"]
 * }
 * 
 * Note: This endpoint is prepared for future implementation
 */
router.post(
  '/batch',
  searchRateLimit,
  (req, res) => {
    res.status(501).json({
      success: false,
      error: 'Batch search not yet implemented',
      code: 'NOT_IMPLEMENTED',
      message: 'This feature is planned for a future release'
    });
  }
);

module.exports = router;