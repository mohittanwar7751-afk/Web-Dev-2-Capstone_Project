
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
      {/* Background Image with Filter */}
      <div className="absolute inset-0">
        {imgError ? (
          <PosterPlaceholder title="OTTFLIX PRO" />
        ) : (
          <img
            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&h=1080&fit=crop"
            alt="Hero Banner"
            className="w-full h-full object-cover brightness-50 hover:brightness-60 transition-all duration-500"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
        {/* Advanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black" />
        {/* Animated Glow Overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-red-600/0 via-red-600/0 to-red-600/10 animate-pulse" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center z-10">
        <div className="max-w-2xl px-4 sm:px-6 lg:px-8 slide-in-from-left">
          {/* Animated Badge */}
          <div className="inline-block mb-6 animate-in fade-in-delay-1">
            <span className="bg-gradient-to-r from-red-600 to-red-500 text-white px-6 py-3 rounded-full text-sm font-bold tracking-widest border border-red-400/50 shadow-lg shadow-red-600/50 hover-glow inline-block">
              🎬 NEW RELEASE
            </span>
          </div>

          {/* Title with Advanced Effects */}
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight gradient-text animate-in fade-in-delay-2 text-shadow-lg">
            Unlimited Movies & Shows
          </h1>

          {/* Description with Animation */}
          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed animate-in fade-in-delay-3 text-shadow">
            Stream premium movies and exclusive shows anytime, anywhere. Your
            entertainment journey begins now.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 animate-in fade-in-delay-3">
            <button 
              onClick={handleWatchNow}
              className="flex items-center justify-center gap-3 btn-primary py-3 sm:py-4 px-8 rounded-xl text-white font-bold text-lg hover-scale hover-glow group cursor-pointer shadow-xl"
            >
              <FiPlay className="w-6 h-6 group-hover:animate-pulse" />
              <span>Watch Now</span>
            </button>
            <button 
              onClick={handleMoreInfo}
              className="flex items-center justify-center gap-3 glass border-2 border-red-500/50 text-white hover:border-red-500 hover:bg-red-600/10 font-bold py-3 sm:py-4 px-8 rounded-xl transition-all duration-300 cursor-pointer hover-scale group"
            >
              <FiInfo className="w-6 h-6" />
              <span>More Info</span>
            </button>
          </div>

          {/* Advanced Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 text-gray-300 animate-in fade-in-delay-3">
            <div className="glass-dark p-6 rounded-xl border border-red-500/30 hover-lift">
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                15K+
              </div>
              <div className="text-sm font-semibold uppercase tracking-wide">Movies & Shows</div>
            </div>
            <div className="glass-dark p-6 rounded-xl border border-red-500/30 hover-lift">
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                4.8★
              </div>
              <div className="text-sm font-semibold uppercase tracking-wide">User Rating</div>
            </div>
            <div className="glass-dark p-6 rounded-xl border border-red-500/30 hover-lift">
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                4K+
              </div>
              <div className="text-sm font-semibold uppercase tracking-wide">Premium Quality</div>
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
