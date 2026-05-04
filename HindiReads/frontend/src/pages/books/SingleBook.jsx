import React, { useState } from 'react'
import { FiHeart, FiShoppingCart, FiStar } from "react-icons/fi"
import { useParams } from "react-router-dom"
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/features/cart/cartSlice';
import { addToWishlist } from '../../redux/features/wishlist/wishlistSlice';
import { useFetchBookByIdQuery, useAddReviewMutation } from '../../redux/features/books/booksApi';
import { useAuth } from '../../context/AuthContext';
import useAuthAction from '../../hooks/useAuthAction';
import BookCover from '../../components/BookCover';

const StarIcon = ({ filled, onClick, onMouseEnter, onMouseLeave }) => (
    <button
        type="button"
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className={`text-2xl ${filled ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'}`}
        aria-label="Rate book"
    >
        <FiStar fill={filled ? 'currentColor' : 'none'} />
    </button>
);

const SingleBook = () => {
    const { id } = useParams();
    const { currentUser } = useAuth();
    const { requireAuth } = useAuthAction();
    const { data: book, isLoading, isError, refetch } = useFetchBookByIdQuery(id);
    const dispatch = useDispatch();
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [addReview, { isLoading: isSubmitting }] = useAddReviewMutation();

    const handleAddToCart = (product) => {
        requireAuth(() => dispatch(addToCart(product)), "add this book to your cart");
    }

    const handleAddToWishlist = (product) => {
        requireAuth(() => dispatch(addToWishlist(product)), "save this book to your favourites");
    }

    const handleSubmitReview = async (event) => {
        event.preventDefault();
        if (rating === 0) {
            setError('Please select a rating');
            return;
        }
        
        setError('');
        try {
            await addReview({
                id,
                rating,
                comment,
                user: currentUser?.displayName || currentUser?.email || 'Anonymous'
            }).unwrap();
            setSubmitted(true);
            setRating(0);
            setComment('');
            refetch();
        } catch (err) {
            console.error("Error submitting review:", err);
            setError(err?.data?.message || err?.message || 'Failed to submit review');
        }
    }

    if (isLoading) return <div className="premium-panel p-8 text-center font-bold text-ink dark:text-white">Loading book...</div>
    if (isError) return <div className="premium-panel p-8 text-center font-bold text-Favorite">Error loading book info</div>
    if (!book) return <div className="premium-panel p-8 text-center font-bold text-ink dark:text-white">Book not found</div>

    const reviews = book.reviews || [];
    const publishedDate = book?.createdAt ? new Date(book.createdAt).toLocaleDateString() : 'Recently added';

    return (
        <section className="py-8">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="premium-panel hover-lift p-5">
                    <div className="mx-auto max-w-md">
                        <BookCover book={book} className="min-h-[560px]" />
                    </div>
                </div>

                <div className="premium-panel p-6 md:p-8">
                    <div className="mb-5 flex flex-wrap gap-2">
                        <span className="chip capitalize">{book.category}</span>
                        <span className="chip">{book.language || 'Hindi'}</span>
                        {book.trending && <span className="chip border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">Trending</span>}
                    </div>
                    <h1 className="text-3xl font-black leading-tight text-ink dark:text-white md:text-5xl">{book.title}</h1>
                    <p className="mt-3 text-lg font-bold text-slate-500 dark:text-slate-300">{book.author || 'Hindi Library'}</p>
                    <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">{book.description}</p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl bg-blue-50 p-4 dark:bg-blue-400/10">
                            <p className="text-xs font-bold uppercase text-primary dark:text-blue-200">Price</p>
                            <p className="mt-1 text-2xl font-black text-ink dark:text-white">₹{book.newPrice}</p>
                            <p className="text-sm text-slate-400 line-through">₹{book.oldPrice}</p>
                        </div>
                        <div className="rounded-2xl bg-green-50 p-4 dark:bg-green-400/10">
                            <p className="text-xs font-bold uppercase text-green-700 dark:text-green-200">Stock</p>
                            <p className="mt-1 text-2xl font-black text-ink dark:text-white">{book.stock ?? 25}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Available</p>
                        </div>
                        <div className="rounded-2xl bg-amber-50 p-4 dark:bg-amber-400/10">
                            <p className="text-xs font-bold uppercase text-amber-700 dark:text-amber-200">Published</p>
                            <p className="mt-1 text-base font-black text-ink dark:text-white">{publishedDate}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{book.pages || 240} pages</p>
                        </div>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                        <button onClick={() => handleAddToCart(book)} className="btn-primary">
                            <FiShoppingCart />
                            Add to Cart
                        </button>
                        <button onClick={() => handleAddToWishlist(book)} className="btn-secondary">
                            <FiHeart />
                            Favourite
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="premium-panel p-6">
                    <h2 className="text-2xl font-black text-ink dark:text-white">Rate this Book</h2>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Share quick feedback for other readers.</p>
                    {!submitted ? (
                        <form onSubmit={handleSubmitReview} className="mt-5">
                            <div className="mb-4 flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <StarIcon 
                                        key={star}
                                        filled={star <= (hoverRating || rating)}
                                        onClick={() => setRating(star)}
                                        onMouseEnter={() => setHoverRating(star)}
                                        onMouseLeave={() => setHoverRating(0)}
                                    />
                                ))}
                                <span className="ml-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                                    {rating > 0 ? `${rating} star${rating > 1 ? 's' : ''}` : 'Select'}
                                </span>
                            </div>
                            <textarea
                                value={comment}
                                onChange={(event) => setComment(event.target.value)}
                                placeholder="Share your thoughts about this book..."
                                className="input-premium min-h-32 resize-none"
                                required
                            />
                            {error && <p className="mt-2 text-sm font-semibold text-Favorite">{error}</p>}
                            <button type="submit" disabled={isSubmitting} className="btn-primary mt-4">
                                {isSubmitting ? 'Submitting...' : 'Submit Review'}
                            </button>
                        </form>
                    ) : (
                        <div className="mt-5 rounded-2xl bg-green-50 p-5 text-green-800 dark:bg-green-400/10 dark:text-green-200">
                            <p className="font-black">Thank you for your review.</p>
                            <button onClick={() => setSubmitted(false)} className="mt-2 text-sm font-bold underline">Write another review</button>
                        </div>
                    )}
                </div>

                <div className="premium-panel p-6">
                    <h2 className="text-2xl font-black text-ink dark:text-white">Reviews ({reviews.length})</h2>
                    {reviews.length === 0 ? (
                        <p className="mt-4 text-slate-500 dark:text-slate-400">No reviews yet. Be the first to review this book.</p>
                    ) : (
                        <div className="mt-5 space-y-4">
                            {reviews.map((review) => (
                                <div key={review._id || review.createdAt} className="rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-950/40">
                                    <div className="mb-2 flex flex-wrap items-center gap-2">
                                        <div className="flex text-amber-400">
                                            {[...Array(5)].map((_, index) => (
                                                <FiStar key={index} fill={index < review.rating ? 'currentColor' : 'none'} />
                                            ))}
                                        </div>
                                        <span className="text-sm font-bold text-slate-500 dark:text-slate-400">
                                            {review.user || 'Anonymous'} · {new Date(review.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">{review.comment}</p>
                                    {review.replies && review.replies.length > 0 && (
                                        <div className="mt-3 rounded-xl bg-blue-50 p-3 dark:bg-blue-400/10">
                                            {review.replies.map((reply, index) => (
                                                <p key={index} className="text-sm text-slate-700 dark:text-slate-300">
                                                    <span className="font-black">{reply.user}:</span> {reply.comment}
                                                </p>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

export default SingleBook
