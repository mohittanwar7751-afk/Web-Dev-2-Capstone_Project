
import { useNavigate } from "react-router-dom";
import { FiPlay, FiInfo } from "react-icons/fi";
import { useState } from "react";
import PosterPlaceholder from "./PosterPlaceholder";

export default function HeroBanner() {
  const navigate = useNavigate();

  const handleWatchNow = () => {
    navigate("/movies");
  };

  const handleMoreInfo = () => {
    navigate("/movies");
  };

  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-screen w-full overflow-hidden pt-16">
      {/* Background Image */}
      <div className="absolute inset-0">
        {imgError ? (
          <PosterPlaceholder title="OTTFLIX PRO" />
        ) : (
          <img
            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&h=1080&fit=crop"
            alt="Hero Banner"
            className="w-full h-full object-cover"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center z-10">
        <div className="max-w-2xl px-4 sm:px-6 lg:px-8 animate-in fade-in slide-in-from-left duration-700">
          {/* Badge */}
          <div className="inline-block mb-4">
            <span className="bg-red-600/90 text-white px-4 py-2 rounded-full text-sm font-semibold">
              NEW RELEASE
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Unlimited Movies & Shows
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-xl leading-relaxed">
            Stream premium movies and exclusive shows anytime, anywhere. Your
            entertainment journey begins now.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleWatchNow}
              className="flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white font-bold py-3 sm:py-4 px-8 rounded-lg transition-all duration-200 hover:scale-105 group cursor-pointer"
            >
              <FiPlay className="w-5 h-5" />
              <span>Watch Now</span>
            </button>
            <button 
              onClick={handleMoreInfo}
              className="flex items-center justify-center gap-3 border-2 border-white text-white hover:bg-white/10 font-bold py-3 sm:py-4 px-8 rounded-lg transition-all duration-200 cursor-pointer"
            >
              <FiInfo className="w-5 h-5" />
              <span>More Info</span>
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 text-gray-300">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-red-500">
                15K+
              </div>
              <div className="text-sm">Movies & Shows</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-red-500">
                4.8★
              </div>
              <div className="text-sm">User Rating</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-red-500">
                Premium
              </div>
              <div className="text-sm">Quality 4K</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  );
}
