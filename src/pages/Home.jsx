import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";
import SectionRow from "../components/SectionRow";
import Footer from "../components/Footer";
import { getContinueWatching } from "../utils/storage";
import {
  fetchTrendingMovies,
  fetchPopularMovies,
  fetchNewReleases,
} from "../services/api";

export default function Home() {
  const [continueWatching, setContinueWatching] = useState([]);
  const [trendingNow, setTrendingNow] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const [trending, popular, newRels] = await Promise.all([
          fetchTrendingMovies(),
          fetchPopularMovies(),
          fetchNewReleases(),
        ]);
        setTrendingNow(trending);
        setPopularMovies(popular);
        setNewReleases(newRels);
        setContinueWatching(getContinueWatching());
      } catch (error) {
        console.error("Error loading movies:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadMovies();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar />
      <HeroBanner />

      {/* Continue Watching Section */}
      {continueWatching.length > 0 && (
        <SectionRow
          title="Continue Watching"
          movies={continueWatching}
          loading={isLoading}
        />
      )}

      {/* Trending Now Section */}
      <SectionRow title="Trending Now" movies={trendingNow} loading={isLoading} />

      {/* Popular Movies Section */}
      <SectionRow
        title="Popular Movies"
        movies={popularMovies}
        loading={isLoading}
      />

      {/* New Releases Section */}
      <SectionRow
        title="New Releases"
        movies={newReleases}
        loading={isLoading}
      />

      <Footer />
    </div>
  );
}