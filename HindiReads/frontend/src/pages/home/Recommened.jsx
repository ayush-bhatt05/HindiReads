import React from 'react'
import BookCard from '../books/BookCard';
import { useFetchAllBooksQuery } from '../../redux/features/books/booksApi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Recommened = () => {
    const { data: books = [], isLoading } = useFetchAllBooksQuery();
    const recommendedBooks = books.filter((book) => !book.trending).slice(0, 12);

  return (
    <section className='py-8'>
        <div className="mb-6">
            <p className="section-kicker">Fresh picks</p>
            <h2 className='section-title mt-2'>Recommended for You</h2>
            <p className="section-copy mt-2">A rotating shelf from the Hindi collection, powered by MongoDB.</p>
        </div>

        {isLoading ? (
            <div className="grid gap-6 md:grid-cols-3">
                {[0, 1, 2].map((item) => <div key={item} className="h-80 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"></div>)}
            </div>
        ) : (
            <Swiper
                slidesPerView={1}
                spaceBetween={24}
                navigation={true}
                breakpoints={{
                    768: { slidesPerView: 2, spaceBetween: 24 },
                    1180: { slidesPerView: 3, spaceBetween: 28 },
                }}
                modules={[Pagination, Navigation]}
                className="mySwiper"
            >
                {recommendedBooks.map((book) => (
                    <SwiperSlide key={book._id}>
                        <BookCard book={book} variant="horizontal" />
                    </SwiperSlide>
                ))}
            </Swiper>
        )}
    </section>
  )
}

export default Recommened
