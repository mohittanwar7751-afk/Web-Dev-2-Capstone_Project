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
    // Add to continue watching
    addToContinueWatching(movie, 0);
    // Navigate to movie detail page
    navigate(`/movies/${movie.id}`);
  };

  const [imgError, setImgError] = useState(false);

  return (
    <div className="group cursor-pointer h-full">
      <div className="relative overflow-hidden rounded-xl h-80 sm:h-96 bg-gray-900">
        {/* Image or Placeholder */}
        {imgError ? (
          <PosterPlaceholder title={movie.title} />
        ) : (
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Content on Hover */}
        <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex justify-end">
            <button
              onClick={handleWatchlistClick}
              className={`p-3 rounded-full transition-all duration-200 ${
                isInList
                  ? "bg-red-600 text-white"
                  : "bg-white/20 text-white hover:bg-white/40"
              }`}
            >
              {isInList ? (
                <FiCheck className="w-6 h-6" />
              ) : (
                <FiPlus className="w-6 h-6" />
              )}
            </button>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-white line-clamp-2">
              {movie.title}
            </h3>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-yellow-400 font-semibold text-sm sm:text-base">
                ⭐ {movie.rating}
              </span>
              <span className="text-gray-300 text-xs sm:text-sm">
                {movie.year}
              </span>
            </div>
            <p className="text-gray-300 text-xs sm:text-sm line-clamp-2">
              {movie.genre}
            </p>
            <button 
              onClick={handleWatchNow}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 sm:py-3 rounded-lg transition-colors duration-200 cursor-pointer"
            >
              Watch Now
            </button>
          </div>
        </div>

        {/* Card Info (visible on mobile) */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 sm:p-6 group-hover:hidden">
          <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1">
            {movie.title}
          </h3>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm">
            <span className="text-yellow-400">⭐ {movie.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
