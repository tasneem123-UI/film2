import { useState, useEffect } from "react";
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { Link } from "react-router-dom";

function Popular() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const API_KEY = process.env.REACT_APP_MOVIE_API_KEY || '4e44d9029b1270a757cddc766a1bcb63';

  useEffect(() => {
    setLoading(true);
    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US`)
      .then(res => res.json())
      .then(data => {
        setMovies(data.results);
      })
      .catch(error => {
        console.error('Error fetching movies:', error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">Popular Movies</h1>
      
      {loading ? (
        <SkeletonTheme baseColor="#202020" highlightColor="white">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="h-96">
                <Skeleton height="100%" className="rounded-lg" />
                <div className="mt-2">
                  <Skeleton width="80%" height={24} />
                  <Skeleton width="60%" height={20} />
                </div>
              </div>
            ))}
          </div>
        </SkeletonTheme>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
       
          {movies.map((movie) => (
            <Link to={`/movie/${movie.id}`}
              key={movie.id} 
              href={`/movie/${movie.id}`}
              className="group relative block  rounded-lg overflow-hidden h-96 transition-transform hover:scale-105"
            >
              {/* Movie Backdrop */}
             
                <img
                  alt={movie.title}
                  src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                  className="absolute inset-0 h-full w-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-300"
                  loading="lazy"
                />
             

              {/* Gradient Overlay */}
              <div className="absolute inset-0 "></div>

              {/* Visible Movie Title (always shown) */}
             

              {/* Hover Effect - Additional Info */}
              <div className="absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h2 className="text-xl font-bold text-white ">
                  {movie.title}
                </h2>
                <div className="flex items-center text-white mb-2">
                    

                  <span>{movie.release_date?.split('-')[0] || 'N/A'}</span>
                  <span className="mx-2">•</span>
                  <span className="flex items-center">
                    ⭐ {movie.vote_average?.toFixed(1) || '0.0'}
                  </span>
                </div>
                
                <p className="text-white text-sm line-clamp-3">
                  {movie.overview || 'No description available'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Popular;