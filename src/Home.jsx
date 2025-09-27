import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

const Home = () => {
    const [popularMovies, setPopularMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch("https://api.themoviedb.org/3/movie/popular?api_key=4e44d9029b1270a757cddc766a1bcb63&language=en-US")
            .then(res => res.json())
            .then(data => {
                setPopularMovies(data.results);
                setIsLoading(false);
            })
            .catch(error => {
                console.error('Error fetching movies:', error);
                setIsLoading(false);
            });
    }, []);

    return (
        <div className="poster relative h-screen w-full bg-black">
            {isLoading ? (
                <div className="flex items-center justify-center h-full">
                    <div className="text-white text-2xl">Loading movies...</div>
                </div>
            ) : (
                <Swiper
                    style={{
                                '--swiper-navigation-color': '#fff',
    '--swiper-navigation-bg-color': 'transparent',
    '--swiper-navigation-border': '2px solid white',
    '--swiper-navigation-size': '70px',
    '--swiper-navigation-bg-size': '44px',
                      
        '--swiper-pagination-color': 'white',
        '--swiper-pagination-bullet-size': '10px',
        '--swiper-pagination-bullet-horizontal-gap': '6px',
        '--swiper-pagination-bullet-inactive-color': 'rgba(255,255,255,0.5)',
        '--swiper-pagination-bullet-inactive-opacity': '0.8',
                    }}
                    centeredSlides={true}
                    autoplay={{
                        delay: 1000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                        dynamicBullets: true,
                    }}
                   
                    loop={true}
                    modules={[Autoplay, Pagination, Navigation]}
                    className="mySwiper h-full w-full"
                >
                    {popularMovies.map((movie) => (
                        <SwiperSlide key={movie.id}>
                            <div className="slide-content relative h-full w-full flex items-center justify-center">
                                {/* Background Image with Overlay */}
                                <div className="absolute inset-0 z-0">
                                    <img 
                                        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} 
                                        alt={movie.title}
                                        className="w-full h-full object-cover brightness-50" 
                                    />
                                    <div className="absolute inset-0 bg-black/30"></div>
                                </div>
                                
                                {/* Centered Movie Info */}
                                <div className="relative z-10 text-center text-white px-4 w-full max-w-4xl mx-auto bg-transparent">
                                    <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 bg-transparent">
                                        {movie.title}
                                    </h1>
                                    
                                    <div className="flex justify-center items-center mb-4 md:mb-6 text-lg md:text-xl bg-transparent">
                                        <span className="bg-white/20 px-3 py-1 rounded-md mr-4">
                                            {movie.release_date}
                                        </span>
                                        <span className="flex items-center bg-white/20 px-3 py-1 rounded-md bg-transparent">
                                            ⭐ {movie.vote_average?.toFixed(1)}
                                        </span>
                                    </div>
                                    
                                    <p className="text-sm sm:text-xl md:text-2lg lg:text-3xl mx-auto max-w-2xl  font-semibold   leading-relaxed">
                                        {movie.overview}
                                    </p>

                                    {/* Optional CTA Button */}
                                    <button className="mt-6 md:mt-8 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 md:py-3 md:px-8 rounded-lg transition-all duration-300">
                                        شاهد الآن
                                    </button>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
        </div>
    );
};

export default Home;