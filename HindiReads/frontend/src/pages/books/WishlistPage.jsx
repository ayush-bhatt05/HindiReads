import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromWishlist } from '../../redux/features/wishlist/wishlistSlice';
import { addToCart } from '../../redux/features/cart/cartSlice';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import BookCover from '../../components/BookCover';

const WishlistPage = () => {
  const dispatch = useDispatch()
  const wishlistItems = useSelector(state => state.wishlist.wishlistItems);

  const handleMoveToCart = (book) => {
    dispatch(addToCart(book));
    dispatch(removeFromWishlist(book));
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Added to Cart",
      showConfirmButton: false,
      timer: 1200
    });
  };

  return (
    <section className="py-8">
      <div className="mb-8">
        <p className="section-kicker">Your saved shelf</p>
        <h1 className="section-title mt-2">My Favourites</h1>
        <p className="section-copy mt-2">Favourites are protected behind login so every saved book belongs to the user.</p>
      </div>
        
      {wishlistItems.length === 0 ? (
        <div className="premium-panel py-16 text-center">
          <h2 className="text-2xl font-black text-ink dark:text-white">Your favourites list is empty</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400">Save Hindi books you want to read or buy later.</p>
          <Link to="/books" className="btn-primary mt-5">Browse Books</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {wishlistItems.map(book => (
            <article key={book._id} className="interactive-card overflow-hidden">
              <Link to={`/books/${book._id}`} className="block aspect-[4/3] bg-slate-100 p-4 dark:bg-slate-800">
                <BookCover book={book} className="h-full min-h-0" />
              </Link>
              <div className="p-5">
                <span className="chip capitalize">{book.category}</span>
                <h3 className="mt-3 text-xl font-black text-ink dark:text-white">{book.title}</h3>
                <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{book.author}</p>
                <p className="mt-3 text-2xl font-black text-ink dark:text-white">₹{book.newPrice}</p>
                <div className="mt-5 flex gap-2">
                  <button onClick={() => handleMoveToCart(book)} className="btn-primary flex-1 px-4">
                    <FiShoppingCart />
                    Cart
                  </button>
                  <button onClick={() => dispatch(removeFromWishlist(book))} className="btn-secondary px-4 text-Favorite">
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default WishlistPage;
