import React, { useMemo, useState } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
import { useFetchAllBooksQuery } from '../../redux/features/books/booksApi'
import BookCard from './BookCard'

const AllBooks = () => {
    const { data: books = [], isLoading } = useFetchAllBooksQuery()
    const [selectedCategory, setSelectedCategory] = useState("all")
    const [sortBy, setSortBy] = useState("featured")
    const [priceRange, setPriceRange] = useState("all")
    const [searchQuery, setSearchQuery] = useState("")

    const categories = useMemo(() => {
        return ["all", ...new Set(books.map((book) => book.category).filter(Boolean))]
    }, [books])

    const filteredBooks = useMemo(() => {
        let result = [...books]

        if (selectedCategory !== "all") {
            result = result.filter((book) => book.category === selectedCategory)
        }

        if (priceRange !== "all") {
            const [min, max] = priceRange.split("-").map(Number)
            result = result.filter((book) => {
                if (!max) return book.newPrice >= min
                return book.newPrice >= min && book.newPrice <= max
            })
        }

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase()
            result = result.filter((book) => 
                [book.title, book.description, book.author, book.category]
                    .filter(Boolean)
                    .some((value) => value.toLowerCase().includes(query))
            )
        }

        switch (sortBy) {
            case "price-low":
                result.sort((a, b) => a.newPrice - b.newPrice)
                break
            case "price-high":
                result.sort((a, b) => b.newPrice - a.newPrice)
                break
            case "title-asc":
                result.sort((a, b) => a.title?.localeCompare(b.title))
                break
            case "title-desc":
                result.sort((a, b) => b.title?.localeCompare(a.title))
                break
            default:
                result.sort((a, b) => Number(b.trending) - Number(a.trending))
                break
        }

        return result
    }, [books, selectedCategory, sortBy, priceRange, searchQuery])

    const clearFilters = () => {
        setSelectedCategory("all")
        setPriceRange("all")
        setSearchQuery("")
        setSortBy("featured")
    }

    return (
        <section className="py-8">
            <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_0.9fr] lg:items-end">
                <div>
                    <p className="section-kicker">Complete catalogue</p>
                    <h1 className="section-title mt-2">Browse Hindi Books</h1>
                    <p className="section-copy mt-2">Every title, price, author and category below comes from MongoDB.</p>
                </div>
                <div className="premium-panel grid gap-3 p-4 sm:grid-cols-[1fr_auto]">
                    <div className="relative">
                        <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by title, author, genre..."
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                            className="input-premium pl-11"
                        />
                    </div>
                    <button onClick={clearFilters} className="btn-secondary px-4">
                        <FiX />
                        Clear
                    </button>
                </div>
            </div>
            
            <div className="premium-panel mb-8 grid gap-4 p-4 md:grid-cols-3">
                <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Genre</label>
                    <select
                        value={selectedCategory}
                        onChange={(event) => setSelectedCategory(event.target.value)}
                        className="select-premium capitalize"
                    >
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category === "all" ? "All genres" : category}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Price Range</label>
                    <select
                        value={priceRange}
                        onChange={(event) => setPriceRange(event.target.value)}
                        className="select-premium"
                    >
                        <option value="all">All prices</option>
                        <option value="0-250">Under ₹250</option>
                        <option value="251-500">₹251 - ₹500</option>
                        <option value="501-800">₹501 - ₹800</option>
                        <option value="801">₹801+</option>
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Sort By</label>
                    <select
                        value={sortBy}
                        onChange={(event) => setSortBy(event.target.value)}
                        className="select-premium"
                    >
                        <option value="featured">Featured</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="title-asc">Title: A to Z</option>
                        <option value="title-desc">Title: Z to A</option>
                    </select>
                </div>
            </div>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                    Showing <span className="font-black text-ink dark:text-white">{filteredBooks.length}</span> of <span className="font-black text-ink dark:text-white">{books.length}</span> books
                </p>
                <div className="flex flex-wrap gap-2">
                    {selectedCategory !== "all" && <span className="chip capitalize">{selectedCategory}</span>}
                    {priceRange !== "all" && <span className="chip">{priceRange}</span>}
                    {searchQuery.trim() && <span className="chip">"{searchQuery}"</span>}
                </div>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {[...Array(10)].map((_, index) => (
                        <div key={index} className="h-[420px] animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"></div>
                    ))}
                </div>
            ) : filteredBooks.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {filteredBooks.map((book) => (
                        <BookCard key={book._id} book={book} variant="vertical" />
                    ))}
                </div>
            ) : (
                <div className="premium-panel py-16 text-center">
                    <h3 className="text-xl font-black text-ink dark:text-white">No books found</h3>
                    <p className="mt-2 text-slate-500 dark:text-slate-400">Try changing search or filters.</p>
                    <button onClick={clearFilters} className="btn-primary mt-5">Reset Filters</button>
                </div>
            )}
        </section>
    )
}

export default AllBooks
