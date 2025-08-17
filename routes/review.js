const express = require('express');
const router = express.Router({mergeParams : true});
const wrapAsync = require('../utils/wrapAsync.js');
const { validateReview, isLoggedIn, isAuthor } = require('../middleware');
const reviewController = require('../controllers/reviews.js');

// Add Review
router.post("/",
    isLoggedIn,
    validateReview, 
    wrapAsync(reviewController.createReview)
);


// Delete Review
router.delete('/:reviewId',
    isLoggedIn,
    isAuthor,
    wrapAsync(reviewController.destroyReview)
);

module.exports = router;