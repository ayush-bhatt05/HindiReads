import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { Pagination, Navigation } from 'swiper/modules'

import news1 from "../../assets/news/news-1.png"
import news2 from "../../assets/news/news-2.png"
import news3 from "../../assets/news/news-3.png"
import news4 from "../../assets/news/news-4.png"

const allNews = [
    {
        "id": 1,
        "title": "Global Climate Summit Calls for Urgent Action",
        "description": "World leaders gather at the Global Climate Summit to discuss urgent strategies to combat climate change, focusing on reducing carbon emissions and fostering renewable energy solutions.",
        "image": news1
    },
    {
        "id": 2,
        "title": "Breakthrough in AI Technology Announced",
        "description": "A major breakthrough in artificial intelligence has been announced by researchers, with new advancements promising to revolutionize industries from healthcare to finance.",
        "image": news2
    },
    {
        "id": 3,
        "title": "New Space Mission Aims to Explore Distant Galaxies",
        "description": "NASA has unveiled plans for a new space mission that will aim to explore distant galaxies, with hopes of uncovering insights into the origins of the universe.",
        "image": news3
    },
    {
        "id": 4,
        "title": "Stock Markets Reach Record Highs Amid Economic Recovery",
        "description": "Global stock markets have reached record highs as signs of economic recovery continue to emerge following the challenges posed by the global pandemic.",
        "image": news4
    },
    {
        "id": 5,
        "title": "Innovative New Smartphone Released by Leading Tech Company",
        "description": "A leading tech company has released its latest smartphone model, featuring cutting-edge technology, improved battery life, and a sleek new design.",
        "image": news2
    }
]

const SingleNews = () => {
    const { id } = useParams()
    const newsId = parseInt(id)
    const newsItem = allNews.find(n => n.id === newsId)

    if (!newsItem) {
        return (
            <div className="py-16 max-w-screen-xl mx-auto px-4">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">News Not Found</h1>
                <Link to="/" className="text-blue-600 hover:underline">Go back to Home</Link>
            </div>
        )
    }

    return (
        <div className="py-16 max-w-screen-xl mx-auto px-4">
            <Link to="/news" className="text-blue-600 hover:underline mb-8 inline-block">&larr; Back to News</Link>
            
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img 
                    src={newsItem.image} 
                    alt={newsItem.title} 
                    className="w-full h-96 object-cover"
                />
                <div className="p-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">{newsItem.title}</h1>
                    <div className="w-24 h-1 bg-primary mb-6"></div>
                    <p className="text-lg text-gray-700 leading-relaxed">{newsItem.description}</p>
                </div>
            </div>

            <div className="mt-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">More News</h2>
                <Swiper
                    slidesPerView={1}
                    spaceBetween={30}
                    navigation={true}
                    breakpoints={{
                        640: { slidesPerView: 1, spaceBetween: 20 },
                        768: { slidesPerView: 2, spaceBetween: 40 },
                        1024: { slidesPerView: 2, spaceBetween: 50 },
                    }}
                    modules={[Pagination, Navigation]}
                    className="mySwiper"
                >
                    {allNews.filter(n => n.id !== newsId).map((item, index) => (
                        <SwiperSlide key={index}>
                            <Link to={`/news/${item.id}`} className="block cursor-pointer">
                                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                                    <img src={item.image} alt={item.title} className="w-full h-48 object-cover"/>
                                    <div className="p-4">
                                        <h3 className="text-lg font-bold text-gray-900 hover:text-blue-500 mb-2">{item.title}</h3>
                                        <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                                    </div>
                                </div>
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default SingleNews
