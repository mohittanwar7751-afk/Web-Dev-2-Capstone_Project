import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiSearch } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/movies?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  return (
    <nav className="glass fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-white/10 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group hover-lift"
          >
            <div className="text-3xl font-bold gradient-text hover-shine">
              OTTFLIX
            </div>
            <div className="text-xs font-bold text-red-500 group-hover:text-red-400 transition-all duration-300">
              PRO
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-gray-200 hover:text-white transition-all duration-300 font-medium relative group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-600 to-red-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              to="/movies"
              className="text-gray-200 hover:text-white transition-all duration-300 font-medium relative group"
            >
              Movies
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-600 to-red-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              to="/list"
              className="text-gray-200 hover:text-white transition-all duration-300 font-medium relative group"
            >
              My List
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-600 to-red-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              to="/profile"
              className="text-gray-200 hover:text-white transition-all duration-300 font-medium relative group"
            >
              Profile
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-600 to-red-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Desktop Icons & Search */}
          <div className="hidden md:flex items-center gap-6">
            {/* Search Bar */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center animate-in">
                <input
                  type="text"
                  placeholder="Search movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="glass-dark text-white px-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600 transition-all duration-300"
                />
                <button
                  type="submit"
                  className="p-2 hover:text-red-500 rounded-lg transition-all duration-300 ml-2 hover-glow"
                >
                  <FiSearch className="w-5 h-5 text-gray-300" />
                </button>
              </form>
            ) : (
              <button 
                onClick={() => setSearchOpen(true)}
                className="p-2 hover:bg-red-600/20 rounded-lg transition-all duration-300 hover-scale"
              >
                <FiSearch className="w-5 h-5 text-gray-300 hover:text-red-500" />
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-800 rounded-lg transition-all duration-300"
          >
            {isOpen ? (
              <FiX className="w-6 h-6 text-white" />
            ) : (
              <FiMenu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-4 pt-4">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="text-gray-200 hover:text-white px-4 py-2 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/movies"
                onClick={() => setIsOpen(false)}
                className="text-gray-200 hover:text-white px-4 py-2 transition-colors"
              >
                Movies
              </Link>
              <Link
                to="/list"
                onClick={() => setIsOpen(false)}
                className="text-gray-200 hover:text-white px-4 py-2 transition-colors"
              >
                My List
              </Link>
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="text-gray-200 hover:text-white px-4 py-2 transition-colors"
              >
                Profile
              </Link>
              
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="px-4 py-2">
                <div className="flex items-center bg-gray-800 rounded-lg">
                  <input
                    type="text"
                    placeholder="Search movies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent text-white px-3 py-2 text-sm focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="p-2 text-gray-300 hover:text-white"
                  >
                    <FiSearch className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
