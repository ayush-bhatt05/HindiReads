import React from 'react'
import { Link } from 'react-router-dom';
import { useFetchAllBooksQuery } from '../../redux/features/books/booksApi';
import BookCover from '../../components/BookCover';

const News = () => {
  const { data: books = [], isLoading } = useFetchAllBooksQuery();
  const latestBooks = books.slice(0, 4);

  return (
    <section className='py-8'>
        <div className="mb-6">
          <p className="section-kicker">Latest arrivals</p>
          <h2 className='section-title mt-2'>New on the Shelf</h2>
          <p className="section-copy mt-2">This section is also built from live book records, so new uploads appear automatically.</p>
        </div>

        {isLoading ? (
          <div className="grid gap-5 md:grid-cols-2">
            {[0, 1, 2, 3].map((item) => <div key={item} className="h-52 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"></div>)}
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {latestBooks.map((book) => (
              <Link key={book._id} to={`/books/${book._id}`} className="interactive-card group grid gap-4 p-4 sm:grid-cols-[120px_1fr]">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl">
                  <BookCover book={book} compact className="h-full min-h-0 rounded-2xl" />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="chip capitalize">{book.category}</span>
                    <span className="chip border-green-200 bg-green-50 text-green-700 dark:border-green-400/20 dark:bg-green-400/10 dark:text-green-200">New</span>
                  </div>
                  <h3 className='text-xl font-black text-ink group-hover:text-primary dark:text-white'>{book.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">{book.author}</p>
                  <p className='mt-3 text-sm leading-6 text-slate-600 line-clamp-2 dark:text-slate-300'>{book.description}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
    </section>
  )
}

export default News
