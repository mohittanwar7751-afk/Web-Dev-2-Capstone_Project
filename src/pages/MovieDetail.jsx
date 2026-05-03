import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchMovieDetails } from "../services/api";
import { addToContinueWatching } from "../utils/storage";
import PosterPlaceholder from "../components/PosterPlaceholder";
import { FiPlay, FiShare2, FiHeart, FiArrowLeft } from "react-icons/fi";

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        const movieData = await fetchMovieDetails(Number(id));
        setMovie(movieData);
      } catch (error) {
        console.error("Error fetching movie:", error);
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-red-600 border-t-transparent mx-auto mb-6"></div>
          <p className="text-lg text-gray-400">Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white flex flex-col items-center justify-center px-4">
        <h1 className="text-5xl font-bold mb-6 text-center">Movie Not Found</h1>
        <button
          onClick={() => navigate("/movies")}
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
        >
          Back to Movies
        </button>
      </div>
    );
  }

  const handleWatch = () => {
    addToContinueWatching(movie, 0);
    alert(`Now playing: ${movie.title}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">
      {/* Back Button */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black to-transparent pt-4 pb-8 px-4 md:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white hover:text-red-500 transition-colors duration-300 font-semibold text-lg"
        >
          <FiArrowLeft size={24} />
          Back
        </button>
      </div>

      {/* Main Content */}
      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Movie Poster and Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
            {/* Poster Section */}
            <div className="lg:col-span-1 flex justify-center">
              <div className="w-full max-w-sm">
                {imgError ? (
                  <div className="h-full min-h-96 bg-gray-800 rounded-2xl flex items-center justify-center">
                    <PosterPlaceholder title={movie.title} />
                  </div>
                ) : (
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full rounded-2xl shadow-2xl hover:shadow-red-600/50 transition-all duration-300 transform hover:scale-105"
                    onError={() => setImgError(true)}
                  />
                )}
              </div>
            </div>

            {/* Details Section */}
            <div className="lg:col-span-2 flex flex-col justify-start">
              {/* Title and Meta */}
              <div className="mb-8">
                <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">{movie.title}</h1>
                
                {/* Rating and Year */}
                <div className="flex flex-wrap items-center gap-6 mb-6">
                  <div className="flex items-center gap-2 bg-yellow-500 text-black px-4 py-2 rounded-lg font-bold text-lg">
                    <span>⭐</span>
                    <span>{movie.rating}</span>
                  </div>
                  <span className="text-2xl text-gray-300 font-semibold">{movie.year}</span>
                  <span className="text-xl text-red-500 font-semibold">|</span>
                  <span className="text-xl text-gray-300">{movie.genre}</span>
                </div>

                {/* Duration */}
                {movie.duration && (
                  <p className="text-lg text-gray-400 mb-6">
                    <span className="font-semibold text-white">Duration:</span> {movie.duration}
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-4 text-white">Overview</h3>
                <p className="text-lg text-gray-300 leading-relaxed mb-6 max-h-48 overflow-y-auto">
                  {movie.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={handleWatch}
                  className="flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-12 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-600/50"
                >
                  <FiPlay size={24} />
                  Watch Now
                </button>

                <button
                  onClick={() => setLiked(!liked)}
                  className={`flex items-center justify-center gap-3 font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 ${
                    liked
                      ? "bg-red-600 text-white shadow-lg"
                      : "bg-gray-800 text-white hover:bg-gray-700"
                  }`}
                >
                  <FiHeart size={24} fill={liked ? "currentColor" : "none"} />
                  {liked ? "Liked" : "Like"}
                </button>

                <button className="flex items-center justify-center gap-3 bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105">
                  <FiShare2 size={24} />
                  Share
                </button>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 p-6 bg-gray-800/50 rounded-xl">
                <div>
                  <p className="text-gray-400 text-sm font-semibold">RELEASE YEAR</p>
                  <p className="text-white text-lg font-bold">{movie.year}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-semibold">RATING</p>
                  <p className="text-yellow-400 text-lg font-bold">{movie.rating}/10</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-semibold">GENRE</p>
                  <p className="text-white text-lg font-bold">{movie.genre.split(",")[0]}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Details Section */}
          <div className="bg-gray-800/30 rounded-2xl p-8 border border-gray-700">
            <h2 className="text-3xl font-bold mb-6">Movie Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-red-500 mb-3">Runtime</h3>
                <p className="text-lg text-gray-300">{movie.duration || "Not available"}</p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-red-500 mb-3">Genres</h3>
                <p className="text-lg text-gray-300">{movie.genre}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
