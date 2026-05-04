import React from 'react'
import { FiHeart, FiShoppingCart } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../redux/features/cart/cartSlice'
import { addToWishlist } from '../../redux/features/wishlist/wishlistSlice'
import BookCover from '../../components/BookCover'
import useAuthAction from '../../hooks/useAuthAction'

const BookCard = ({ book, variant = 'vertical' }) => {
    const dispatch = useDispatch();
    const { requireAuth } = useAuthAction();

    const handleAddToCart = (product) => {
        requireAuth(() => dispatch(addToCart(product)), "add this book to your cart");
    }

    const handleAddToWishlist = (product) => {
        requireAuth(() => dispatch(addToWishlist(product)), "save this book to your favourites");
    }

    if (variant === 'vertical') {
        return (
            <article className="interactive-card group h-full">
                <Link to={`/books/${book._id}`} className="block">
                    <div className="aspect-[3/4] overflow-hidden bg-slate-100 p-3 dark:bg-slate-800">
                        <BookCover
                            book={book}
                            className="h-full min-h-0 rounded-xl group-hover:scale-[1.02]"
                            imageClassName="rounded-xl object-cover group-hover:scale-105"
                        />
                    </div>
                </Link>
                
                <div className="flex h-[230px] flex-col p-5">
                    <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="chip capitalize">{book?.category}</span>
                        <button
                            onClick={() => handleAddToWishlist(book)}
                            className="icon-btn h-9 w-9 text-Favorite"
                            aria-label="Add to favourites"
                        >
                            <FiHeart />
                        </button>
                    </div>
                    <Link to={`/books/${book._id}`}>
                        <h3 className="text-lg font-black leading-snug text-ink line-clamp-2 group-hover:text-primary dark:text-white">
                            {book?.title}
                        </h3>
                    </Link>
                    <p className="mt-2 text-sm font-semibold text-slate-500 line-clamp-1 dark:text-slate-400">
                        {book?.author || 'Hindi Library'}
                    </p>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-2 dark:text-slate-300">{book?.description}</p>
                    <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                        <div>
                            <p className="text-xl font-black text-ink dark:text-white">₹{book?.newPrice}</p>
                            <p className="text-sm text-slate-400 line-through">₹{book?.oldPrice}</p>
                        </div>
                        <button 
                            onClick={() => handleAddToCart(book)}
                            className="btn-primary px-4 py-2"
                        >
                            <FiShoppingCart />
                            <span>Cart</span>
                        </button>
                    </div>
                </div>
            </article>
        )
    }

    return (
        <article className="interactive-card group w-full p-4">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <Link to={`/books/${book._id}`} className="block sm:w-40 sm:flex-shrink-0">
                    <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-slate-100 p-2 dark:bg-slate-800">
                        <BookCover
                            book={book}
                            compact
                            className="h-full min-h-0 rounded-xl group-hover:scale-[1.02]"
                            imageClassName="rounded-xl group-hover:scale-105"
                        />
                    </div>
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="chip capitalize">{book?.category}</span>
                        {book?.trending && <span className="chip border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">Trending</span>}
                    </div>
                    <Link to={`/books/${book._id}`}>
                        <h3 className="text-xl font-black leading-tight text-ink line-clamp-2 group-hover:text-primary dark:text-white">
                            {book?.title}
                        </h3>
                    </Link>
                    <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">{book?.author || 'Hindi Library'}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600 line-clamp-2 dark:text-slate-300">{book?.description}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <p className="text-2xl font-black text-ink dark:text-white">
                            ₹{book?.newPrice}
                            <span className="ml-2 text-sm font-semibold text-slate-400 line-through">₹{book?.oldPrice}</span>
                        </p>
                        <button 
                            onClick={() => handleAddToCart(book)}
                            className="btn-primary px-5 py-2"
                        >
                            <FiShoppingCart />
                            <span>Add to Cart</span>
                        </button>
                        <button
                            onClick={() => handleAddToWishlist(book)}
                            className="btn-secondary px-4 py-2"
                        >
                            <FiHeart />
                            <span>Favourite</span>
                        </button>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default BookCard
