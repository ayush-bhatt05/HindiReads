import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { clearCart, removeFromCart, increaseQuantity, decreaseQuantity } from '../../redux/features/cart/cartSlice';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import BookCover from '../../components/BookCover';

const CartPage = () => {
    const cartItems = useSelector(state => state.cart.cartItems);
    const dispatch = useDispatch()
    const totalPrice = cartItems.reduce((acc, item) => acc + (item.newPrice * item.quantity), 0).toFixed(2);

    return (
        <section className="py-8">
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="section-kicker">Protected checkout</p>
                    <h1 className="section-title mt-2">Shopping Cart</h1>
                    <p className="section-copy mt-2">Only logged-in users can save cart items and move to checkout.</p>
                </div>
                {cartItems.length > 0 && (
                    <button onClick={() => dispatch(clearCart())} className="btn-secondary text-Favorite hover:border-red-300 hover:text-Favorite">
                        <FiTrash2 />
                        Clear Cart
                    </button>
                )}
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                <div className="premium-panel p-4 md:p-6">
                    {cartItems.length > 0 ? (
                        <div className="space-y-4">
                            {cartItems.map((product) => (
                                <div key={product?._id} className="interactive-card grid gap-4 p-4 sm:grid-cols-[110px_1fr]">
                                    <Link to={`/books/${product._id}`} className="aspect-[3/4] overflow-hidden rounded-2xl">
                                        <BookCover book={product} compact className="h-full min-h-0 rounded-2xl" />
                                    </Link>
                                    <div className="flex min-w-0 flex-col justify-between gap-4">
                                        <div>
                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                <div>
                                                    <Link to={`/books/${product._id}`} className="text-lg font-black text-ink hover:text-primary dark:text-white">
                                                        {product?.title}
                                                    </Link>
                                                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{product?.author}</p>
                                                </div>
                                                <p className="text-xl font-black text-ink dark:text-white">₹{product?.newPrice}</p>
                                            </div>
                                            <p className="mt-2 text-sm capitalize text-slate-500 dark:text-slate-400">Genre: {product?.category}</p>
                                        </div>
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-slate-900">
                                                <button onClick={() => dispatch(decreaseQuantity(product))} className="icon-btn h-8 w-8 shadow-none">
                                                    <FiMinus />
                                                </button>
                                                <span className="min-w-8 text-center font-black text-ink dark:text-white">{product?.quantity}</span>
                                                <button onClick={() => dispatch(increaseQuantity(product))} className="icon-btn h-8 w-8 shadow-none">
                                                    <FiPlus />
                                                </button>
                                            </div>
                                            <button onClick={() => dispatch(removeFromCart(product))} className="font-bold text-Favorite hover:underline">
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-16 text-center">
                            <h2 className="text-2xl font-black text-ink dark:text-white">Your cart is empty</h2>
                            <p className="mt-2 text-slate-500 dark:text-slate-400">Explore Hindi books and add your favourites.</p>
                            <Link to="/books" className="btn-primary mt-5">Browse Books</Link>
                        </div>
                    )}
                </div>

                <aside className="premium-panel h-fit p-6">
                    <h2 className="text-xl font-black text-ink dark:text-white">Order Summary</h2>
                    <div className="mt-5 space-y-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
                        <div className="flex justify-between">
                            <span>Items</span>
                            <span>{cartItems.reduce((acc, item) => acc + item.quantity, 0)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>₹{totalPrice}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Shipping</span>
                            <span>Calculated at checkout</span>
                        </div>
                    </div>
                    <div className="my-5 border-t border-slate-200 dark:border-white/10"></div>
                    <div className="flex justify-between text-lg font-black text-ink dark:text-white">
                        <span>Total</span>
                        <span>₹{totalPrice}</span>
                    </div>
                    <Link to="/checkout" className={`btn-primary mt-6 w-full ${cartItems.length === 0 ? 'pointer-events-none opacity-50' : ''}`}>
                        Checkout
                    </Link>
                    <Link to="/books" className="btn-secondary mt-3 w-full">Continue Shopping</Link>
                </aside>
            </div>
        </section>
    )
}

export default CartPage
