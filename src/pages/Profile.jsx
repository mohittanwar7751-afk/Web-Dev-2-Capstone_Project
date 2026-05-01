import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { profiles } from "../data/movies";
import { getCurrentProfile, setCurrentProfile } from "../utils/storage";
import { FiArrowRight } from "react-icons/fi";

export default function Profile() {
  const navigate = useNavigate();
  const [selectedProfile, setSelectedProfile] = useState(
    getCurrentProfile() || null
  );

  const handleSelectProfile = (profile) => {
    if (profile.id !== 4) {
      setSelectedProfile(profile);
      setCurrentProfile(profile);
      setTimeout(() => {
        navigate("/");
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar />

      {/* Profile Selection */}
      <div className="min-h-screen pt-32 pb-16 px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-6xl mx-auto w-full">
          {/* Header */}
          <div className="text-center mb-16 animate-in fade-in slide-in-from-top duration-500">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              Who's Watching?
            </h1>
            <p className="text-gray-400 text-lg">
              Select a profile to continue
            </p>
          </div>

          {/* Profile Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {profiles.map((profile, index) => (
              <div
                key={profile.id}
                className="animate-in fade-in duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <button
                  onClick={() => handleSelectProfile(profile)}
                  className="group w-full cursor-pointer"
                  disabled={profile.id === 4}
                >
                  <div
                    className={`relative mb-4 aspect-square rounded-xl overflow-hidden transition-all duration-300 transform hover:scale-110 ${
                      profile.id === 4 ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    {/* Avatar Background */}
                    <div
                      className={`w-full h-full bg-gradient-to-br ${profile.color} flex items-center justify-center relative`}
                    >
                      <span className="text-6xl sm:text-7xl lg:text-8xl">
                        {profile.avatar}
                      </span>

                      {/* Hover Overlay */}
                      {profile.id !== 4 && (
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <FiArrowRight className="w-12 h-12 text-white" />
                        </div>
                      )}
                    </div>

                    {/* Selected Indicator */}
                    {selectedProfile?.id === profile.id && (
                      <div className="absolute inset-0 border-4 border-red-600 rounded-xl" />
                    )}
                  </div>

                  {/* Profile Name */}
                  <h2
                    className={`text-lg sm:text-xl font-semibold transition-colors duration-300 ${
                      selectedProfile?.id === profile.id
                        ? "text-red-600"
                        : "text-gray-300 group-hover:text-white"
                    }`}
                  >
                    {profile.name}
                  </h2>
                </button>
              </div>
            ))}
          </div>

          {/* Bottom Info */}
          {selectedProfile && (
            <div className="text-center mt-16 animate-in fade-in duration-500">
              <p className="text-gray-400 text-sm">
                Signed in as{" "}
                <span className="text-red-600 font-semibold">
                  {selectedProfile.name}
                </span>
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
