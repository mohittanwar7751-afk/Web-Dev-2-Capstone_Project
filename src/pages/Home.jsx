import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";
import SectionRow from "../components/SectionRow";
import Footer from "../components/Footer";
import { trendingNow, popularMovies, newReleases } from "../data/movies";
import { getContinueWatching } from "../utils/storage";

export default function Home() {
  const [continueWatching, setContinueWatching] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setContinueWatching(getContinueWatching());
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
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