import React, { useMemo, useState } from 'react'
import BookCard from '../books/BookCard';
import { useFetchAllBooksQuery } from '../../redux/features/books/booksApi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const TopSellers = () => {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const { data: books = [], isLoading } = useFetchAllBooksQuery();

    const categories = useMemo(() => {
        return ["all", ...new Set(books.map((book) => book.category).filter(Boolean))];
    }, [books]);

    const filteredBooks = useMemo(() => {
        const collection = books.filter((book) => book.trending);
        return selectedCategory === "all"
            ? collection
            : collection.filter((book) => book.category === selectedCategory);
    }, [books, selectedCategory]);

    return (
        <section className="py-8">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="section-kicker">Reader favourites</p>
                    <h2 className="section-title mt-2">Top Sellers</h2>
                    <p className="section-copy mt-2">Trending Hindi books from the live database.</p>
                </div>
                <select
                    value={selectedCategory}
                    onChange={(event) => setSelectedCategory(event.target.value)}
                    className="select-premium max-w-xs capitalize"
                >
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category === "all" ? "All genres" : category}
                        </option>
                    ))}
                </select>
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
                    {filteredBooks.map((book) => (
                        <SwiperSlide key={book._id}>
                            <BookCard book={book} variant="horizontal" />
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
        </section>
    )
}

export default TopSellers
