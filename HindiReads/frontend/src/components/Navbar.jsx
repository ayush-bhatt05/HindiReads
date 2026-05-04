import { Link, useNavigate } from "react-router-dom";
import { HiMiniBars3CenterLeft, HiOutlineHeart, HiOutlineShoppingCart, HiOutlineUser } from "react-icons/hi2";
import { IoMoonOutline, IoSearchOutline, IoSunnyOutline } from "react-icons/io5";
import axios from "axios";
import { useState, useEffect, useCallback, useRef } from "react";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import useAuthAction from "../hooks/useAuthAction";
import getBaseUrl from "../utils/baseURL";
import BookCover from "./BookCover";
import avatarImg from "../assets/avatar.png";

const mainNav = [
    { name: "Home", href: "/" },
    { name: "Books", href: "/books" },
    { name: "News", href: "/news" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

const accountNav = [
    { name: "Dashboard", href: "/user-dashboard" },
    { name: "Orders", href: "/orders" },
    { name: "Cart", href: "/cart" },
    { name: "Checkout", href: "/checkout" },
];

const Navbar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const searchRef = useRef(null);
    const navigate = useNavigate();
    const cartItems = useSelector((state) => state.cart.cartItems);
    const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);
    const { currentUser, logout } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const { requireAuth } = useAuthAction();

    const handleLogOut = async () => {
        await logout();
        setIsDropdownOpen(false);
        navigate("/");
    };

    const fetchBooks = useCallback(async (query) => {
        if (!query.trim()) {
            setSearchResults([]);
            return;
        }
        setLoading(true);
        try {
            const response = await axios.get(`${getBaseUrl()}/api/books`);
            const normalizedQuery = query.toLowerCase();
            const filtered = response.data
                .filter((book) =>
                    [book.title, book.author, book.description, book.category]
                        .filter(Boolean)
                        .some((value) => value.toLowerCase().includes(normalizedQuery))
                )
                .slice(0, 6);
            setSearchResults(filtered);
        } catch (error) {
            console.error("Search error:", error);
            setSearchResults([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const timeoutId = setTimeout(() => fetchBooks(searchQuery), 250);
        return () => clearTimeout(timeoutId);
    }, [fetchBooks, searchQuery]);

    const handleSearchClick = (bookId) => {
        navigate(`/books/${bookId}`);
        setSearchQuery("");
        setShowDropdown(false);
        setSearchResults([]);
    };

    const handleProtectedNavigate = (event, path, label) => {
        event.preventDefault();
        requireAuth(() => navigate(path), label);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="sticky top-0 z-50 mx-auto max-w-screen-2xl px-4 py-4">
            <nav className="glass-bar rounded-2xl px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 lg:gap-8">
                        <button
                            type="button"
                            onClick={() => setMobileOpen((open) => !open)}
                            className="icon-btn lg:hidden"
                            aria-label="Toggle menu"
                        >
                            <HiMiniBars3CenterLeft className="text-xl" />
                        </button>

                        <Link to="/" className="flex items-center gap-2">
                            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-lg font-black text-white shadow-lg shadow-blue-500/25">H</span>
                            <span className="hidden text-lg font-black text-ink dark:text-white sm:block">HindiReads</span>
                        </Link>

                        <div className="hidden items-center gap-1 lg:flex">
                            {mainNav.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className="rounded-full px-4 py-2 text-sm font-bold text-slate-600 hover:bg-blue-50 hover:text-primary dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="relative hidden w-full max-w-md md:block" ref={searchRef}>
                        <IoSearchOutline className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search Hindi books, authors, genres..."
                            value={searchQuery}
                            onFocus={() => setShowDropdown(true)}
                            onChange={(event) => {
                                setSearchQuery(event.target.value);
                                setShowDropdown(true);
                            }}
                            className="input-premium pl-11"
                        />
                        {showDropdown && searchQuery.trim() && (
                            <div className="premium-panel absolute left-0 right-0 top-full mt-3 max-h-96 overflow-auto p-2">
                                {loading ? (
                                    <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">Searching...</div>
                                ) : searchResults.length > 0 ? (
                                    searchResults.map((book) => (
                                        <button
                                            type="button"
                                            key={book._id}
                                            className="flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-blue-50 dark:hover:bg-white/10"
                                            onClick={() => handleSearchClick(book._id)}
                                        >
                                            <div className="h-16 w-12 overflow-hidden rounded-lg">
                                                <BookCover book={book} compact className="min-h-0 rounded-lg p-2" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <h4 className="truncate font-black text-ink dark:text-white">{book.title}</h4>
                                                <p className="truncate text-sm text-slate-500 dark:text-slate-400">{book.author}</p>
                                                <p className="text-sm font-bold text-primary">₹{book.newPrice}</p>
                                            </div>
                                        </button>
                                    ))
                                ) : (
                                    <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">No books found</div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        <button type="button" onClick={toggleTheme} className="icon-btn" aria-label="Toggle theme">
                            {isDark ? <IoSunnyOutline className="text-xl" /> : <IoMoonOutline className="text-xl" />}
                        </button>

                        <Link
                            to="/wishlist"
                            onClick={(event) => handleProtectedNavigate(event, "/wishlist", "open favourites")}
                            className="icon-btn relative hidden sm:inline-flex"
                            aria-label="Favourites"
                        >
                            <HiOutlineHeart className="text-xl text-Favorite" />
                            {wishlistItems.length > 0 && (
                                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-Favorite text-xs font-black text-white">
                                    {wishlistItems.length}
                                </span>
                            )}
                        </Link>

                        <Link
                            to="/cart"
                            onClick={(event) => handleProtectedNavigate(event, "/cart", "open cart")}
                            className="btn-primary px-4 py-2"
                        >
                            <HiOutlineShoppingCart className="text-lg" />
                            <span>{cartItems.length}</span>
                        </Link>

                        {currentUser ? (
                            <div className="relative">
                                <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="rounded-full focus:outline-none focus:ring-4 focus:ring-blue-500/20">
                                    <img src={currentUser.photoURL || avatarImg} alt="User" className="h-10 w-10 rounded-full object-cover ring-2 ring-primary" />
                                </button>
                                {isDropdownOpen && (
                                    <div className="premium-panel absolute right-0 mt-3 w-56 overflow-hidden p-2">
                                        {[...mainNav, ...accountNav].map((item) => (
                                            <Link
                                                key={item.name}
                                                to={item.href}
                                                onClick={() => setIsDropdownOpen(false)}
                                                className="block rounded-xl px-4 py-2 text-sm font-bold text-slate-700 hover:bg-blue-50 hover:text-primary dark:text-slate-200 dark:hover:bg-white/10"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                        <button
                                            onClick={handleLogOut}
                                            className="mt-1 block w-full rounded-xl px-4 py-2 text-left text-sm font-bold text-Favorite hover:bg-red-50 dark:hover:bg-red-500/10"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link to="/login" className="icon-btn" aria-label="Login">
                                <HiOutlineUser className="text-xl" />
                            </Link>
                        )}
                    </div>
                </div>

                {mobileOpen && (
                    <div className="mt-4 grid gap-2 border-t border-slate-200 pt-4 dark:border-white/10 lg:hidden">
                        <div className="relative md:hidden" ref={searchRef}>
                            <IoSearchOutline className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search books..."
                                value={searchQuery}
                                onFocus={() => setShowDropdown(true)}
                                onChange={(event) => {
                                    setSearchQuery(event.target.value);
                                    setShowDropdown(true);
                                }}
                                className="input-premium pl-11"
                            />
                        </div>
                        {mainNav.map((item) => (
                            <Link
                                key={item.name}
                                to={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="rounded-xl px-4 py-3 text-sm font-bold text-slate-700 hover:bg-blue-50 hover:text-primary dark:text-slate-200 dark:hover:bg-white/10"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Navbar;
