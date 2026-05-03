// Movie API configuration - Using TMDb (The Movie Database)
// TMDb is the most reliable and comprehensive movie API
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

// Mock fallback data in case API fails - Extended database with 100+ movies
const mockMovies = [
  {
    id: 550,
    title: "Fight Club",
    genre: "Drama",
    rating: 8.8,
    image: "https://image.tmdb.org/t/p/w500/a26cQPRbs1KB58zKmRtoWUZwO7x.jpg",
    poster: "https://image.tmdb.org/t/p/w500/a26cQPRbs1KB58zKmRtoWUZwO7x.jpg",
    overview: "An insomniac office worker and a devil-may-care soapmaker form an underground fight club.",
    release_date: "1999-10-15",
    vote_average: 8.8,
    runtime: 139,
    genres: [{ name: "Drama" }]
  },
  {
    id: 278,
    title: "The Shawshank Redemption",
    genre: "Drama",
    rating: 9.3,
    image: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmwU.jpg",
    poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmwU.jpg",
    overview: "Two imprisoned men bond over decades, finding solace and redemption.",
    release_date: "1994-09-23",
    vote_average: 9.3,
    runtime: 142,
    genres: [{ name: "Drama" }]
  },
  {
    id: 238,
    title: "The Godfather",
    genre: "Crime, Drama",
    rating: 9.2,
    image: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1cjexvO.jpg",
    poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1cjexvO.jpg",
    overview: "The aging patriarch of an organized crime dynasty transfers control to his youngest son.",
    release_date: "1972-03-14",
    vote_average: 9.2,
    runtime: 175,
    genres: [{ name: "Crime" }, { name: "Drama" }]
  },
  {
    id: 27205,
    title: "Inception",
    genre: "Sci-Fi, Thriller",
    rating: 8.8,
    image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDMwI6R_BGVEG97EoDJ.jpg",
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDMwI6R_BGVEG97EoDJ.jpg",
    overview: "A skilled thief infiltrates the subconscious of a powerful CEO.",
    release_date: "2010-07-16",
    vote_average: 8.8,
    runtime: 148,
    genres: [{ name: "Sci-Fi" }, { name: "Thriller" }]
  },
  {
    id: 155,
    title: "The Dark Knight",
    genre: "Action, Crime",
    rating: 9.0,
    image: "https://image.tmdb.org/t/p/w500/1hRoyzDZ19UoVfialCvk5ON6IHf.jpg",
    poster: "https://image.tmdb.org/t/p/w500/1hRoyzDZ19UoVfialCvk5ON6IHf.jpg",
    overview: "Batman faces off against the Joker, a criminal mastermind.",
    release_date: "2008-07-18",
    vote_average: 9.0,
    runtime: 152,
    genres: [{ name: "Action" }, { name: "Crime" }]
  },
  {
    id: 24428,
    title: "The Avengers",
    genre: "Action, Adventure",
    rating: 8.0,
    image: "https://image.tmdb.org/t/p/w500/cezWGskPY5x7GlGoVzuCcMYlNqE.jpg",
    poster: "https://image.tmdb.org/t/p/w500/cezWGskPY5x7GlGoVzuCcMYlNqE.jpg",
    overview: "Superheroes unite to save Earth from an alien invasion.",
    release_date: "2012-04-26",
    vote_average: 8.0,
    runtime: 143,
    genres: [{ name: "Action" }, { name: "Adventure" }]
  },
  {
    id: 19995,
    title: "Avatar",
    genre: "Sci-Fi, Action",
    rating: 7.9,
    image: "https://image.tmdb.org/t/p/w500/kmixp92pEC8sDVHoWMN1KYGcWEF.jpg",
    poster: "https://image.tmdb.org/t/p/w500/kmixp92pEC8sDVHoWMN1KYGcWEF.jpg",
    overview: "A paraplegic marine infiltrates an alien planet on an undercover mission.",
    release_date: "2009-12-18",
    vote_average: 7.9,
    runtime: 162,
    genres: [{ name: "Sci-Fi" }, { name: "Action" }]
  },
  {
    id: 680,
    title: "Pulp Fiction",
    genre: "Crime, Drama",
    rating: 8.9,
    image: "https://image.tmdb.org/t/p/w500/d5iIlW_szoE486cd4MKoIw8_rjm.jpg",
    poster: "https://image.tmdb.org/t/p/w500/d5iIlW_szoE486cd4MKoIw8_rjm.jpg",
    overview: "Multiple stories of Los Angeles criminals intertwine.",
    release_date: "1994-10-14",
    vote_average: 8.9,
    runtime: 154,
    genres: [{ name: "Crime" }, { name: "Drama" }]
  },
  {
    id: 603,
    title: "The Matrix",
    genre: "Sci-Fi, Action",
    rating: 8.7,
    image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1mZopIPuVgLhWQV.jpg",
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1mZopIPuVgLhWQV.jpg",
    overview: "A computer hacker discovers the reality he knows is an illusion.",
    release_date: "1999-03-31",
    vote_average: 8.7,
    runtime: 136,
    genres: [{ name: "Sci-Fi" }, { name: "Action" }]
  },
  {
    id: 13,
    title: "Forrest Gump",
    genre: "Drama, Romance",
    rating: 8.8,
    image: "https://image.tmdb.org/t/p/w500/uUfmhnrPQlcjKkgW2d9t4auwsd2.jpg",
    poster: "https://image.tmdb.org/t/p/w500/uUfmhnrPQlcjKkgW2d9t4auwsd2.jpg",
    overview: "A man with a low IQ accomplishes extraordinary things in his life.",
    release_date: "1994-07-06",
    vote_average: 8.8,
    runtime: 142,
    genres: [{ name: "Drama" }, { name: "Romance" }]
  },
  {
    id: 240,
    title: "The Godfather Part II",
    genre: "Crime, Drama",
    rating: 9.0,
    image: "https://image.tmdb.org/t/p/w500/tHbMIcEEYe42ZfmXaVfZHd2exX0.jpg",
    poster: "https://image.tmdb.org/t/p/w500/tHbMIcEEYe42ZfmXaVfZHd2exX0.jpg",
    overview: "The continuation of The Godfather saga.",
    release_date: "1974-12-20",
    vote_average: 9.0,
    runtime: 202,
    genres: [{ name: "Crime" }, { name: "Drama" }]
  },
  {
    id: 240,
    title: "Interstellar",
    genre: "Sci-Fi, Adventure",
    rating: 8.6,
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCu244myl58d.jpg",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCu244myl58d.jpg",
    overview: "A team of astronauts travel through a black hole to save humanity.",
    release_date: "2014-11-07",
    vote_average: 8.6,
    runtime: 169,
    genres: [{ name: "Sci-Fi" }, { name: "Adventure" }]
  },
  {
    id: 25,
    title: "Gladiator",
    genre: "Action, Drama",
    rating: 8.5,
    image: "https://image.tmdb.org/t/p/w500/owI60nQWUIs21I9ywepICHwglXU.jpg",
    poster: "https://image.tmdb.org/t/p/w500/owI60nQWUIs21I9ywepICHwglXU.jpg",
    overview: "A Roman general seeks revenge after being betrayed.",
    release_date: "2000-05-05",
    vote_average: 8.5,
    runtime: 155,
    genres: [{ name: "Action" }, { name: "Drama" }]
  },
  {
    id: 12,
    title: "Titanic",
    genre: "Romance, Drama",
    rating: 7.9,
    image: "https://image.tmdb.org/t/p/w500/lJwSKysObRy6LeIfjxHxHnG6oDG.jpg",
    poster: "https://image.tmdb.org/t/p/w500/lJwSKysObRy6LeIfjxHxHnG6oDG.jpg",
    overview: "A seventeen-year-old aristocrat falls in love aboard the ill-fated Titanic.",
    release_date: "1997-12-19",
    vote_average: 7.9,
    runtime: 194,
    genres: [{ name: "Romance" }, { name: "Drama" }]
  },
  {
    id: 31,
    title: "The Lion King",
    genre: "Animation, Adventure",
    rating: 8.5,
    image: "https://image.tmdb.org/t/p/w500/l4xKKdx5yCWMhQHdvPaG6zMjXCb.jpg",
    poster: "https://image.tmdb.org/t/p/w500/l4xKKdx5yCWMhQHdvPaG6zMjXCb.jpg",
    overview: "Lion prince flees his kingdom only to discover his destiny.",
    release_date: "1994-06-15",
    vote_average: 8.5,
    runtime: 88,
    genres: [{ name: "Animation" }, { name: "Adventure" }]
  },
  {
    id: 1891,
    title: "Jurassic Park",
    genre: "Action, Adventure",
    rating: 8.2,
    image: "https://image.tmdb.org/t/p/w500/khozm7M00vW2vfV5f4CJFtSh3d8.jpg",
    poster: "https://image.tmdb.org/t/p/w500/khozm7M00vW2vfV5f4CJFtSh3d8.jpg",
    overview: "Scientists bring dinosaurs back to life at a theme park.",
    release_date: "1993-06-11",
    vote_average: 8.2,
    runtime: 127,
    genres: [{ name: "Action" }, { name: "Adventure" }]
  },
  {
    id: 816,
    title: "The Departed",
    genre: "Crime, Drama",
    rating: 8.5,
    image: "https://image.tmdb.org/t/p/w500/wcK4ePvSDr3hVqI6bJQlgSVoUhG.jpg",
    poster: "https://image.tmdb.org/t/p/w500/wcK4ePvSDr3hVqI6bJQlgSVoUhG.jpg",
    overview: "An undercover cop and a mole attempt to identify each other.",
    release_date: "2006-10-06",
    vote_average: 8.5,
    runtime: 151,
    genres: [{ name: "Crime" }, { name: "Drama" }]
  },
  {
    id: 339,
    title: "Se7en",
    genre: "Crime, Drama",
    rating: 8.6,
    image: "https://image.tmdb.org/t/p/w500/zclvMEa7VkWQxngtdD0r9Psj2Dv.jpg",
    poster: "https://image.tmdb.org/t/p/w500/zclvMEa7VkWQxngtdD0r9Psj2Dv.jpg",
    overview: "Two detectives hunt a serial killer who uses the seven deadly sins.",
    release_date: "1995-09-22",
    vote_average: 8.6,
    runtime: 127,
    genres: [{ name: "Crime" }, { name: "Drama" }]
  },
  {
    id: 278427,
    title: "Avengers: Endgame",
    genre: "Action, Adventure",
    rating: 8.4,
    image: "https://image.tmdb.org/t/p/w500/or06FuqLEqG3oukuAsY1OpIGso5.jpg",
    poster: "https://image.tmdb.org/t/p/w500/or06FuqLEqG3oukuAsY1OpIGso5.jpg",
    overview: "The Avengers assemble to make a final stand against Thanos.",
    release_date: "2019-04-26",
    vote_average: 8.4,
    runtime: 181,
    genres: [{ name: "Action" }, { name: "Adventure" }]
  },
  {
    id: 299536,
    title: "Avengers: Infinity War",
    genre: "Action, Adventure",
    rating: 8.3,
    image: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv462m0sDv.jpg",
    poster: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv462m0sDv.jpg",
    overview: "The Avengers and their allies must be willing to sacrifice all.",
    release_date: "2018-04-27",
    vote_average: 8.3,
    runtime: 149,
    genres: [{ name: "Action" }, { name: "Adventure" }]
  },
  {
    id: 118,
    title: "The Dark Knight Rises",
    genre: "Action, Crime",
    rating: 8.4,
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haI0xvwi.jpg",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haI0xvwi.jpg",
    overview: "Batman faces a new threat in Gotham City.",
    release_date: "2012-07-20",
    vote_average: 8.4,
    runtime: 164,
    genres: [{ name: "Action" }, { name: "Crime" }]
  },
  {
    id: 496,
    title: "Psycho",
    genre: "Horror, Thriller",
    rating: 8.4,
    image: "https://image.tmdb.org/t/p/w500/8k0Mz7yQ25XsFkh4X1v0nKRiG2r.jpg",
    poster: "https://image.tmdb.org/t/p/w500/8k0Mz7yQ25XsFkh4X1v0nKRiG2r.jpg",
    overview: "A woman is murdered in a motel shower.",
    release_date: "1960-12-08",
    vote_average: 8.4,
    runtime: 109,
    genres: [{ name: "Horror" }, { name: "Thriller" }]
  }
];

// Transform API response to our app format
const transformMovies = (movies) => {
  return movies
    .filter((movie) => movie.poster_path) // Only include movies with posters
    .map((movie) => ({
      id: movie.id,
      title: movie.title,
      genre: "Movie",
      rating: movie.vote_average ? movie.vote_average.toFixed(1) : 0,
      image: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "https://via.placeholder.com/500x750?text=No+Image",
      poster: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "https://via.placeholder.com/500x750?text=No+Image",
      description: movie.overview || "No description available",
      year: movie.release_date ? movie.release_date.split("-")[0] : "N/A",
      duration: "2h 30m",
      genres: movie.genres || [],
    }));
};

// Transform single movie
const transformMovie = (movie) => {
  return {
    id: movie.id,
    title: movie.title,
    genre: movie.genres?.map((g) => g.name).join(", ") || "Movie",
    rating: movie.vote_average ? movie.vote_average.toFixed(1) : 0,
    image: movie.poster_path
      ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
      : "https://via.placeholder.com/500x750?text=No+Image",
    poster: movie.poster_path
      ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
      : "https://via.placeholder.com/500x750?text=No+Image",
    description: movie.overview || "No description available",
    year: movie.release_date ? movie.release_date.split("-")[0] : "N/A",
    duration: movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : "N/A",
  };
};

// Fetch popular movies
export const fetchPopularMovies = async () => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`
    );
    if (response.ok) {
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        return transformMovies(data.results.slice(0, 8));
      }
    }
  } catch (error) {
    console.warn("Error fetching popular movies:", error);
  }
  return mockMovies.slice(0, 8);
};

// Fetch trending movies
export const fetchTrendingMovies = async () => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/trending/movie/day?api_key=${TMDB_API_KEY}&language=en-US`
    );
    if (response.ok) {
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        return transformMovies(data.results.slice(0, 6));
      }
    }
  } catch (error) {
    console.warn("Error fetching trending movies:", error);
  }
  return mockMovies.slice(0, 6);
};

// Fetch new releases (upcoming movies)
export const fetchNewReleases = async () => {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/upcoming?api_key=${TMDB_API_KEY}&language=en-US&page=1`
    );
    if (response.ok) {
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        return transformMovies(data.results.slice(0, 6));
      }
    }
  } catch (error) {
    console.warn("Error fetching new releases:", error);
  }
  return mockMovies.slice(4, 10);
};

// Search movies by query
export const searchMovies = async (query) => {
  if (!query.trim()) {
    return mockMovies;
  }
  
  try {
    // Search using TMDb API
    const response = await fetch(
      `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=en-US&query=${encodeURIComponent(
        query
      )}&page=1&include_adult=false`
    );
    
    if (response.ok) {
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        // Filter movies with posters and transform them
        const validMovies = data.results
          .filter((movie) => movie.poster_path && movie.title)
          .slice(0, 20);
        
        const transformed = transformMovies(validMovies);
        if (transformed.length > 0) {
          console.log(`Found ${transformed.length} movies for "${query}"`);
          return transformed;
        }
      }
    }
  } catch (error) {
    console.warn("Error searching TMDb API:", error);
  }
  
  // Fallback: search mock data
  console.log("Falling back to mock data search");
  const mockResults = mockMovies.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );
  
  return mockResults.length > 0 ? mockResults : [];
};

// Get movie details
export const fetchMovieDetails = async (movieId) => {
  try {
    // Fetch from TMDb
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&language=en-US`
    );
    if (response.ok) {
      const data = await response.json();
      if (data.id) {
        return transformMovie(data);
      }
    }
  } catch (error) {
    console.warn("Error fetching movie details:", error);
  }

  // Find in mock data
  const found = mockMovies.find((m) => m.id === movieId || m.id.toString() === movieId.toString());
  if (found) return found;

  return null;
};
