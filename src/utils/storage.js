// Watchlist utilities
export const getWatchlist = () => {
  const stored = localStorage.getItem("ottflix_watchlist");
  return stored ? JSON.parse(stored) : [];
};

export const addToWatchlist = (movie) => {
  const watchlist = getWatchlist();
  const exists = watchlist.some((m) => m.id === movie.id);
  if (!exists) {
    watchlist.push(movie);
    localStorage.setItem("ottflix_watchlist", JSON.stringify(watchlist));
    return true;
  }
  return false;
};

export const removeFromWatchlist = (movieId) => {
  const watchlist = getWatchlist();
  const filtered = watchlist.filter((m) => m.id !== movieId);
  localStorage.setItem("ottflix_watchlist", JSON.stringify(filtered));
};

export const isInWatchlist = (movieId) => {
  const watchlist = getWatchlist();
  return watchlist.some((m) => m.id === movieId);
};

// Continue watching utilities
export const getContinueWatching = () => {
  const stored = localStorage.getItem("ottflix_continue_watching");
  return stored ? JSON.parse(stored) : [];
};

export const addToContinueWatching = (movie, progress = 0) => {
  const continueWatching = getContinueWatching();
  const existingIndex = continueWatching.findIndex((m) => m.id === movie.id);
  
  const movieWithProgress = {
    ...movie,
    progress,
    lastWatched: new Date().toISOString()
  };

  if (existingIndex > -1) {
    continueWatching[existingIndex] = movieWithProgress;
  } else {
    continueWatching.unshift(movieWithProgress);
  }

  localStorage.setItem("ottflix_continue_watching", JSON.stringify(continueWatching.slice(0, 10)));
};

// Profile utilities
export const getCurrentProfile = () => {
  const stored = localStorage.getItem("ottflix_current_profile");
  return stored ? JSON.parse(stored) : null;
};

export const setCurrentProfile = (profile) => {
  localStorage.setItem("ottflix_current_profile", JSON.stringify(profile));
};
