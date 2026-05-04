const Book = require("./book.model");

const postABook = async (req, res) => {
    try {
        const newBook = await Book({...req.body});
        await newBook.save();
        res.status(200).send({message: "Book posted successfully", book: newBook})
    } catch (error) {
        console.error("Error creating book", error);
        res.status(500).send({message: "Failed to create book"})
    }
}

// get all books
const getAllBooks =  async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1});
        res.status(200).send(books)
        
    } catch (error) {
        console.error("Error fetching books", error);
        res.status(500).send({message: "Failed to fetch books"})
    }
}

const getSingleBook = async (req, res) => {
    try {
        const {id} = req.params;
        const book =  await Book.findById(id);
        if(!book){
            res.status(404).send({message: "Book not Found!"})
        }
        res.status(200).send(book)
        
    } catch (error) {
        console.error("Error fetching book", error);
        res.status(500).send({message: "Failed to fetch book"})
    }

}

// update book data
const UpdateBook = async (req, res) => {
    try {
        const {id} = req.params;
        const updatedBook =  await Book.findByIdAndUpdate(id, req.body, {new: true});
        if(!updatedBook) {
            res.status(404).send({message: "Book is not Found!"})
        }
        res.status(200).send({
            message: "Book updated successfully",
            book: updatedBook
        })
    } catch (error) {
        console.error("Error updating a book", error);
        res.status(500).send({message: "Failed to update a book"})
    }
}

const deleteABook = async (req, res) => {
    try {
        const {id} = req.params;
        const deletedBook =  await Book.findByIdAndDelete(id);
        if(!deletedBook) {
            res.status(404).send({message: "Book is not Found!"})
        }
        res.status(200).send({
            message: "Book deleted successfully",
            book: deletedBook
        })
    } catch (error) {
        console.error("Error deleting a book", error);
        res.status(500).send({message: "Failed to delete a book"})
    }
};

// Add a review to a book
const addReview = async (req, res) => {
    try {
        const {id} = req.params;
        const { rating, comment, user = 'Anonymous' } = req.body;
        
        console.log("Adding review for book ID:", id);
        console.log("Review data:", { rating, comment, user });
        
        const book = await Book.findById(id);
        if (!book) {
            console.log("Book not found with ID:", id);
            return res.status(404).send({ message: "Book not found!" });
        }
        
        console.log("Found book:", book.title);
        
        const newReview = {
            user,
            rating,
            comment,
            createdAt: new Date()
        };
        
        // Initialize reviews array if it doesn't exist
        if (!book.reviews) {
            book.reviews = [];
        }
        
        book.reviews.push(newReview);
        await book.save();
        
        console.log("Review saved successfully!");
        res.status(200).send({ message: "Review added successfully", book });
    } catch (error) {
        console.error("Error adding review:", error);
        res.status(500).send({ message: "Failed to add review", error: error.message });
    }
};

// Update all book prices randomly between min and max
const updateAllBookPrices = async (req, res) => {
    try {
        const { minPrice = 200, maxPrice = 1000 } = req.body;
        
        const books = await Book.find();
        
        for (const book of books) {
            // Generate random price between minPrice and maxPrice
            const newPrice = Math.floor(Math.random() * (maxPrice - minPrice + 1)) + minPrice;
            // oldPrice is typically 1.3-1.5x of newPrice
            const oldPrice = Math.floor(newPrice * (1.3 + Math.random() * 0.2));
            
            await Book.findByIdAndUpdate(book._id, { newPrice, oldPrice });
        }
        
        res.status(200).send({ message: "Prices updated successfully", count: books.length });
    } catch (error) {
        console.error("Error updating prices", error);
        res.status(500).send({ message: "Failed to update prices" });
    }
};

// Get all reviews from all books
const getAllReviews = async (req, res) => {
    try {
        console.log("Fetching all reviews...");
        const books = await Book.find({ reviews: { $exists: true, $ne: [] } });
        console.log("Found books with reviews:", books.length);
        
        const allReviews = [];
        
        books.forEach(book => {
            book.reviews.forEach(review => {
                allReviews.push({
                    _id: review._id,
                    bookId: book._id,
                    bookTitle: book.title,
                    user: review.user,
                    rating: review.rating,
                    comment: review.comment,
                    createdAt: review.createdAt,
                    replies: review.replies || []
                });
            });
        });
        
        // Sort by date, newest first
        allReviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        res.status(200).send(allReviews);
    } catch (error) {
        console.error("Error fetching all reviews:", error);
        res.status(500).send({ message: "Failed to fetch reviews" });
    }
};

// Reply to a specific review
const replyToReview = async (req, res) => {
    try {
        const { bookId, reviewId } = req.params;
        const { comment } = req.body;
        const adminName = req.body.adminName || 'Ayush Bhatt';
        
        const book = await Book.findById(bookId);
        if (!book) {
            return res.status(404).send({ message: "Book not found!" });
        }
        
        const review = book.reviews.id(reviewId);
        if (!review) {
            return res.status(404).send({ message: "Review not found!" });
        }
        
        // Initialize replies array if it doesn't exist
        if (!review.replies) {
            review.replies = [];
        }
        
        // Add the reply
        review.replies.push({
            user: adminName,
            comment: comment,
            createdAt: new Date()
        });
        
        await book.save();
        
        res.status(200).send({ message: "Reply added successfully", review });
    } catch (error) {
        console.error("Error replying to review:", error);
        res.status(500).send({ message: "Failed to reply to review" });
    }
};

module.exports = {
    postABook,
    getAllBooks,
    getSingleBook,
    UpdateBook,
    deleteABook,
    updateAllBookPrices,
    addReview,
    getAllReviews,
    replyToReview
}
