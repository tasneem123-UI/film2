import React from 'react'
import { useParams } from 'react-router-dom'
import { useState, useEffect } from "react";

export default function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const API_KEY = process.env.REACT_APP_MOVIE_API_KEY || '4e44d9029b1270a757cddc766a1bcb63';

    useEffect(() => {
        setLoading(true);
        setError(null);
        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch movie');
                return res.json();
            })
            .then(data => {
                setMovie(data);
            })
            .catch(error => {
                console.error('Error fetching movies:', error);
                setError(error.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="text-white text-center py-20">Loading...</div>;
    if (error) return <div className="text-white text-center py-20">Error: {error}</div>;
    if (!movie) return <div className="text-white text-center py-20">No movie data found</div>;

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Backdrop Image */}
            {movie.backdrop_path && (
                <div className="relative h-96 w-full overflow-hidden">
                    <img
                        alt={`${movie.title} backdrop`}
                        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                        className="w-full h-full object-cover opacity-30"
                        loading="lazy"
                    />
                </div>
            )}

            {/* Movie Content */}
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Poster */}
                    <div className="md:w-1/3 lg:w-1/4 flex-shrink-0">
                        {movie.poster_path ? (
                            <img
                                alt={`${movie.title} poster`}
                                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                className="w-full rounded-lg shadow-lg -mt-20 md:-mt-32"
                                loading="lazy"
                            />
                        ) : (
                            <div className="bg-gray-800 w-full h-96 flex items-center justify-center rounded-lg">
                                <span>No poster available</span>
                            </div>
                        )}
                    </div>

                    {/* Details */}
                    <div className="flex-1">
                        <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
                        
                        <div className="flex flex-wrap gap-4 mb-6">
                            <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-md font-semibold">
                                {movie.release_date?.split('-')[0]}
                            </span>
                            <span className="flex items-center bg-gray-700 px-3 py-1 rounded-md">
                                ⭐ {movie.vote_average?.toFixed(1)}
                            </span>
                            {movie.runtime && (
                                <span className="bg-gray-700 px-3 py-1 rounded-md">
                                    {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                                </span>
                            )}
                        </div>

                        <div className="mb-6">
                            <h2 className="text-xl font-semibold mb-2">Overview</h2>
                            <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
                        </div>

                        {/* يمكنك إضافة أقسام أخرى هنا حسب الحاجة */}
                    </div>
                </div>
            </div>
        </div>
    );
}