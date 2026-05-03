# 🚀 Advanced CSS Implementation Examples

## Real-World Component Examples for OTTFLIX PRO

---

## 1. Premium Navbar with Glassmorphism

```jsx
// Components/PremiumNavbar.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";

export default function PremiumNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="glass fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-white/10 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo with gradient */}
          <Link to="/" className="flex items-center gap-2 hover-lift">
            <span className="gradient-text text-3xl font-bold hover-shine">
              OTTFLIX
            </span>
            <span className="text-red-500 font-bold">PRO</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Movies', 'Series', 'New'].map((item) => (
              <Link
                key={item}
                to={`/${item.toLowerCase()}`}
                className="text-gray-200 hover:text-white relative group font-medium"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-600 to-red-500 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Search and Icons */}
          <div className="hidden md:flex items-center gap-4">
            <div className="glass-dark flex items-center px-4 py-2 rounded-lg">
              <input
                type="text"
                placeholder="Search movies..."
                className="bg-transparent text-white outline-none text-sm"
              />
              <FiSearch className="w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-red-600/20 rounded-lg transition-all hover-scale"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
```

---

## 2. Advanced Movie Card with Multiple Effects

```jsx
// Components/AdvancedMovieCard.jsx
import { useState } from "react";
import { FiPlus, FiCheck, FiShare2 } from "react-icons/fi";

export default function AdvancedMovieCard({ movie }) {
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [showRating, setShowRating] = useState(false);

  return (
    <div className="group animate-in fade-in-delay-1">
      <div className="card relative overflow-hidden rounded-2xl h-96 hover-lift">
        {/* Background Image with Filter */}
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-100"
        />

        {/* Gradient Overlay with Animation */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/0 to-red-600/20 opacity-0 group-hover:opacity-100 transition-all duration-500" />

        {/* Top Action Buttons */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => setIsInWatchlist(!isInWatchlist)}
            className={`p-3 rounded-full backdrop-blur-md transition-all hover-scale ${
              isInWatchlist
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/50'
                : 'bg-white/20 text-white hover:bg-white/40'
            }`}
          >
            {isInWatchlist ? <FiCheck size={20} /> : <FiPlus size={20} />}
          </button>
          <button className="p-3 rounded-full bg-white/20 text-white hover:bg-white/40 backdrop-blur-md transition-all hover-scale">
            <FiShare2 size={20} />
          </button>
        </div>

        {/* Bottom Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <div className="space-y-3 animate-in">
            <h3 className="text-xl font-bold text-white text-shadow">
              {movie.title}
            </h3>

            {/* Rating Badge */}
            <div
              onMouseEnter={() => setShowRating(true)}
              onMouseLeave={() => setShowRating(false)}
              className="flex items-center gap-2"
            >
              <span className="bg-yellow-500 text-black px-3 py-1 rounded-full font-bold text-sm">
                ⭐ {movie.rating}
              </span>
              <span className="text-gray-300 text-sm">{movie.year}</span>
            </div>

            {/* Description */}
            <p className="text-gray-200 text-sm line-clamp-2">
              {movie.description}
            </p>

            {/* Watch Button */}
            <button className="w-full btn-primary mt-4 py-2.5 hover-glow hover-scale text-sm font-bold">
              ▶ Watch Now
            </button>
          </div>
        </div>

        {/* Card Info (Mobile) */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 group-hover:hidden">
          <h3 className="text-sm font-bold text-white line-clamp-1">
            {movie.title}
          </h3>
          <p className="text-xs text-yellow-400 font-bold">⭐ {movie.rating}</p>
        </div>
      </div>
    </div>
  );
}
```

---

## 3. Animated Hero Section

```jsx
// Components/HeroSection.jsx
import { FiPlay, FiInfo, FiDownload } from "react-icons/fi";

export default function HeroSection() {
  return (
    <div className="relative h-screen w-full overflow-hidden pt-16">
      {/* Background with Parallax */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920"
          alt="Hero"
          className="w-full h-full object-cover brightness-50 hover:brightness-60 transition-all duration-500"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center z-10">
        <div className="max-w-2xl px-4 md:px-8 slide-in-from-left">
          {/* Premium Badge */}
          <div className="inline-block mb-6 animate-in fade-in-delay-1">
            <span className="bg-gradient-to-r from-red-600 to-red-500 text-white px-6 py-3 rounded-full text-sm font-bold tracking-widest border border-red-400/50 shadow-lg shadow-red-600/50 hover-glow">
              🎬 PREMIUM EXPERIENCE
            </span>
          </div>

          {/* Title with Multiple Effects */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight animate-in fade-in-delay-2">
            <span className="gradient-text text-shadow-lg">
              Unlimited Entertainment
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed animate-in fade-in-delay-2 text-shadow">
            Stream thousands of movies and shows. Start watching now with our
            premium collection.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 animate-in fade-in-delay-3">
            <button className="flex items-center justify-center gap-3 btn-primary py-4 px-10 rounded-xl font-bold text-lg hover-scale hover-glow shadow-xl">
              <FiPlay size={24} />
              Watch Now
            </button>

            <button className="flex items-center justify-center gap-3 glass border-2 border-red-500/50 text-white hover:border-red-500 hover:bg-red-600/10 font-bold py-4 px-10 rounded-xl transition-all hover-scale">
              <FiInfo size={24} />
              More Info
            </button>

            <button className="flex items-center justify-center gap-3 glass-dark text-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl transition-all hover-scale hidden md:flex">
              <FiDownload size={24} />
              Download
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-8 mt-16 text-gray-300 animate-in fade-in-delay-3">
            {[
              { label: 'Movies & Shows', value: '15K+' },
              { label: 'Avg Rating', value: '4.8★' },
              { label: 'HD Quality', value: '4K' }
            ].map((stat, i) => (
              <div
                key={i}
                className="glass-dark p-6 rounded-xl border border-red-500/30 hover-lift"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## 4. Movie Grid with Staggered Animation

```jsx
// Components/MovieGrid.jsx
export default function MovieGrid({ movies, title }) {
  return (
    <div className="py-12 px-4 md:px-8">
      {/* Section Title */}
      <h2 className="text-3xl md:text-4xl font-bold mb-8 gradient-text">
        {title}
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.map((movie, index) => (
          <div
            key={movie.id}
            className="animate-in"
            style={{
              animationDelay: `${index * 50}ms`
            }}
          >
            <div className="card relative overflow-hidden rounded-2xl h-80 hover-lift group cursor-pointer">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Hover Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 space-y-3">
                <h3 className="text-lg font-bold text-white text-shadow line-clamp-2">
                  {movie.title}
                </h3>

                <div className="flex items-center justify-between">
                  <span className="bg-yellow-500 text-black px-3 py-1 rounded-full font-bold text-sm">
                    ⭐ {movie.rating}
                  </span>
                  <span className="text-gray-300 text-xs">{movie.year}</span>
                </div>

                <button className="btn-primary w-full py-2 text-sm font-bold hover-glow">
                  Watch
                </button>
              </div>

              {/* Badge */}
              <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {movie.year}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## 5. Search Bar with Advanced Styling

```jsx
// Components/AdvancedSearchBar.jsx
import { useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";

export default function AdvancedSearchBar() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`glass-dark rounded-xl transition-all duration-300 ${
      isFocused ? 'ring-2 ring-red-600 shadow-lg shadow-red-600/50' : ''
    }`}>
      <div className="flex items-center px-4 py-3">
        <FiSearch className="w-5 h-5 text-gray-400" />

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search movies, shows, actors..."
          className="flex-1 bg-transparent text-white ml-3 outline-none text-sm"
        />

        {query && (
          <button
            onClick={() => setQuery("")}
            className="p-1 hover:bg-red-600/20 rounded transition-all hover-scale"
          >
            <FiX size={18} />
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {isFocused && query && (
        <div className="border-t border-white/10 animate-in slide-in-from-top-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors flex items-center gap-2 text-gray-300 hover:text-white"
            >
              <FiSearch size={16} />
              <span className="text-sm">Search result {i}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

## 6. Loading Skeleton Screen

```jsx
// Components/SkeletonCard.jsx
export default function SkeletonCard() {
  return (
    <div className="space-y-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="skeleton h-48 rounded-xl" />
      ))}
    </div>
  );
}
```

---

## 7. Premium Modal/Dialog

```jsx
// Components/PremiumModal.jsx
import { FiX } from "react-icons/fi";

export default function PremiumModal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
      <div className="card-elevated rounded-2xl max-w-md w-full animate-in zoom-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
          <h2 className="text-2xl font-bold gradient-text">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-red-600/20 rounded-lg transition-all hover-scale"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="mb-6">{children}</div>

        {/* Footer */}
        <div className="flex gap-3 border-t border-white/10 pt-4">
          <button
            onClick={onClose}
            className="flex-1 btn-secondary rounded-lg"
          >
            Cancel
          </button>
          <button className="flex-1 btn-primary rounded-lg hover-scale">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
```

---

## 8. Animated Badge/Chip

```jsx
// Components/AnimatedBadge.jsx
export default function AnimatedBadge({ label, variant = 'primary' }) {
  const variants = {
    primary: 'bg-red-600 text-white shadow-lg shadow-red-600/50',
    secondary: 'bg-yellow-500 text-black',
    tertiary: 'glass border border-white/20'
  };

  return (
    <span
      className={`inline-block px-4 py-2 rounded-full font-bold text-sm transition-all duration-300 animate-in bounce-in hover-scale hover-glow cursor-pointer ${
        variants[variant]
      }`}
    >
      {label}
    </span>
  );
}
```

---

## CSS Classes Used in Examples

| Component | Classes Used |
|-----------|--------------|
| Navbar | `glass`, `glass-dark`, `gradient-text`, `hover-shine`, `hover-scale` |
| Movie Card | `card`, `hover-lift`, `animate-in`, `hover-scale`, `text-shadow` |
| Hero | `gradient-to-r`, `glass-dark`, `btn-primary`, `hover-glow`, `fade-in-delay-*` |
| Grid | `animate-in`, `card`, `text-shadow`, `btn-primary` |
| Search | `glass-dark`, `hover-scale`, `slide-in-from-top-2` |
| Skeleton | `skeleton` |
| Modal | `fade-in`, `zoom-in`, `card-elevated` |
| Badge | `animate-in`, `bounce-in`, `hover-scale`, `hover-glow` |

---

## Performance Optimization Tips

```jsx
// Use React.memo for card components
const MemoizedMovieCard = React.memo(AdvancedMovieCard);

// Lazy load images
<img loading="lazy" src={movie.poster} />

// Debounce search
const debounce = (fn, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};
```

---

**Last Updated**: May 3, 2026
**Version**: 1.0
**Project**: OTTFLIX PRO Advanced CSS Examples
