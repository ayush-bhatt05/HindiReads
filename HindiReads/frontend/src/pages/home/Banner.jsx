import React from 'react'
import { FiArrowRight, FiBookOpen, FiStar, FiTrendingUp } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useFetchAllBooksQuery } from '../../redux/features/books/booksApi'
import BookCover from '../../components/BookCover'

const Banner = () => {
  const { data: books = [] } = useFetchAllBooksQuery()
  const featuredBooks = books.slice(0, 3)
  const genres = new Set(books.map((book) => book.category).filter(Boolean))

  return (
    <section className="grid items-center gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-12">
      <div className="space-y-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-bold text-primary dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-200">
          <FiStar />
          Premium Hindi Book Collection
        </div>
        <div className="space-y-5">
          <h1 className="max-w-4xl text-4xl font-black leading-tight text-ink dark:text-white md:text-6xl">
            India’s modern Hindi bookstore — fast, smart, and beautiful
          </h1>
          <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg">
            Explore top Hindi titles, save your favourites, and enjoy a seamless bookstore experience.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/books" className="btn-primary">
            Explore Books
            <FiArrowRight />
          </Link>
          <Link to="/register" className="btn-secondary">
            Create Account
          </Link>
        </div>
        <div className="grid max-w-xl grid-cols-3 gap-3">
          {[
            { label: 'Books', value: books.length || '160+', icon: FiBookOpen },
            { label: 'Genres', value: genres.size || '8+', icon: FiTrendingUp },
            { label: 'Hindi', value: '100%', icon: FiStar },
          ].map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="premium-panel hover-lift p-4">
                <Icon className="mb-3 text-xl text-primary" />
                <p className="text-2xl font-black text-ink dark:text-white">{stat.value}</p>
                <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="relative min-h-[430px]">
        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-500 via-green-400 to-amber-300 opacity-15 blur-2xl dark:opacity-20"></div>
        <div className="premium-panel relative grid min-h-[430px] grid-cols-3 gap-4 p-5">
          {featuredBooks.length > 0 ? featuredBooks.map((book, index) => (
            <Link
              key={book._id}
              to={`/books/${book._id}`}
              className={`hover-lift ${index === 1 ? 'mt-10' : index === 2 ? 'mt-20 hidden sm:block' : 'mb-16'}`}
            >
              <BookCover book={book} className="min-h-[320px]" />
            </Link>
          )) : [0, 1, 2].map((item) => (
            <div key={item} className="h-[320px] animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"></div>
          ))}
          <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/70 bg-white/90 p-5 shadow-lg backdrop-blur dark:border-white/10 dark:bg-slate-950/85">
            <p className="section-kicker">Dynamic catalogue</p>
            <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
              Built for modern readers.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Banner
