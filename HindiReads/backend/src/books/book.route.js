const express = require('express');
const Book = require('./book.model');
const { postABook, getAllBooks, getSingleBook, UpdateBook, deleteABook, updateAllBookPrices, addReview, getAllReviews, replyToReview } = require('./book.controller');
const verifyAdminToken = require('../middleware/verifyAdminToken');
const router =  express.Router();

// frontend => backend server => controller => book schema  => database => send to server => back to the frontend
//post = when submit something fronted to db
// get =  when get something back from db
// put/patch = when edit or update something
// delete = when delete something

// post a book
router.post("/create-book", verifyAdminToken, postABook)

// Get all reviews from all books (admin only) - must be before /:id route
router.get("/reviews/all", verifyAdminToken, getAllReviews)

// get all books
router.get("/", getAllBooks);

// single book endpoint
router.get("/:id", getSingleBook);

// update a book endpoint
router.put("/edit/:id", verifyAdminToken, UpdateBook);

router.delete("/:id", verifyAdminToken, deleteABook)

// Update all book prices randomly (admin only)
router.post("/update-prices", verifyAdminToken, updateAllBookPrices)

// Add a review to a book
router.post("/:id/review", addReview)

// Reply to a specific review (admin only)
router.post("/:bookId/review/:reviewId/reply", verifyAdminToken, replyToReview)


module.exports = router;
