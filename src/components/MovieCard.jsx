import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus, FiCheck } from "react-icons/fi";
import PosterPlaceholder from "./PosterPlaceholder";
import { isInWatchlist, addToWatchlist, removeFromWatchlist, addToContinueWatching } from "../utils/storage";

export default function MovieCard({ movie }) {
  const [isInList, setIsInList] = useState(isInWatchlist(movie.id));
  const navigate = useNavigate();

  const handleWatchlistClick = (e) => {
    e.preventDefault();
    if (isInList) {
      removeFromWatchlist(movie.id);
      setIsInList(false);
    } else {
      addToWatchlist(movie);
      setIsInList(true);
    }
  };

  const handleWatchNow = (e) => {
    e.preventDefault();
    addToContinueWatching(movie, 0);
    navigate(`/movies/${movie.id}`);
  };

  const [imgError, setImgError] = useState(false);

  return (
    <div className="group cursor-pointer h-full animate-in">
      <div className="relative overflow-hidden rounded-2xl h-80 sm:h-96 bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700/50 hover-lift">
        {/* Image or Placeholder */}
        {imgError ? (
          <PosterPlaceholder title={movie.title} />
        ) : (
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out hover-shine"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}

        {/* Advanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Glow Effect on Hover */}
        <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/0 to-red-600/20 opacity-0 group-hover:opacity-100 transition-all duration-500" />

        {/* Content on Hover */}
        <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="flex justify-end">
            <button
              onClick={handleWatchlistClick}
              className={`p-3 rounded-full transition-all duration-300 hover-scale ${
                isInList
                  ? "bg-red-600 text-white shadow-lg shadow-red-600/50"
                  : "bg-white/20 text-white hover:bg-white/40 backdrop-blur-sm"
              }`}
            >
              {isInList ? (
                <FiCheck className="w-6 h-6" />
              ) : (
                <FiPlus className="w-6 h-6" />
              )}
            </button>
          </div>

          <div className="space-y-3 animate-in">
            <h3 className="text-lg sm:text-xl font-bold text-white line-clamp-2 text-shadow-lg">
              {movie.title}
            </h3>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-yellow-400 font-bold text-sm sm:text-base bg-yellow-400/20 px-3 py-1 rounded-full">
                ⭐ {movie.rating}
              </span>
              <span className="text-gray-300 text-xs sm:text-sm bg-white/10 px-2 py-1 rounded-md">
                {movie.year}
              </span>
            </div>
            <p className="text-gray-200 text-xs sm:text-sm line-clamp-2 font-medium">
              {movie.genre}
            </p>
            <button 
              onClick={handleWatchNow}
              className="btn-primary w-full text-sm sm:text-base font-bold py-2.5 sm:py-3 hover-glow hover-scale"
            >
              ▶ Watch Now
            </button>
          </div>
        </div>

        {/* Card Info (visible on mobile) */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 sm:p-6 group-hover:hidden transition-all duration-300">
          <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1 text-shadow">
            {movie.title}
          </h3>
          <div className="flex items-center gap-2 mt-2 text-xs sm:text-sm">
            <span className="text-yellow-400 font-bold">⭐ {movie.rating}</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-400">{movie.year}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
