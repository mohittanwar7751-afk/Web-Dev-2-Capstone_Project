import { useParams, useNavigate } from "react-router-dom";
import { moviesData } from "../data/movies";
import { addToContinueWatching } from "../utils/storage";
import { useState } from "react";
import PosterPlaceholder from "../components/PosterPlaceholder";

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = moviesData.find((m) => m.id === Number(id));

  const [imgError, setImgError] = useState(false);

  if (!movie) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Movie Not Found</h1>
        <button
          onClick={() => navigate("/movies")}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg"
        >
          Back to Movies
        </button>
      </div>
    );
  }

  const handleWatch = () => {
    addToContinueWatching(movie, 0);
    // Simulate playing movie (could open a player modal or page)
    alert(`Now playing: ${movie.title}`);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center pt-24 px-4">
      <div className="max-w-3xl w-full bg-gray-900 rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row">
        {imgError ? (
          <PosterPlaceholder title={movie.title} />
        ) : (
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full md:w-1/3 h-80 object-cover"
            onError={() => setImgError(true)}
          />
        )}
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">{movie.title}</h2>
            <div className="flex items-center gap-4 mb-2">
              <span className="text-yellow-400 font-semibold">⭐ {movie.rating}</span>
              <span className="text-gray-400">{movie.year}</span>
              <span className="text-gray-400">{movie.genre}</span>
            </div>
            <p className="text-gray-300 mb-4">{movie.description}</p>
            <p className="text-gray-400 text-sm mb-2">Duration: {movie.duration}</p>
          </div>
          <button
            onClick={handleWatch}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg mt-4"
          >
            Watch Now
          </button>
        </div>
      </div>
    </div>
  );
}
