import React, { useState, useEffect } from 'react';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFeaturedMovie } from '../hooks/useContent';

const HeroSection = () => {
  const [isMuted, setIsMuted] = useState(true);
  const navigate = useNavigate();
  const { featuredMovie, loading, error } = useFeaturedMovie();

  if (loading) {
    return (
      <div className="relative h-screen w-full overflow-hidden bg-gray-900 animate-pulse">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 flex flex-col justify-center h-full px-4 md:px-16 max-w-4xl">
          <div className="space-y-4 md:space-y-6">
            <div className="h-8 bg-gray-800 rounded w-32"></div>
            <div className="h-16 bg-gray-800 rounded w-96"></div>
            <div className="h-20 bg-gray-800 rounded w-full max-w-2xl"></div>
            <div className="h-6 bg-gray-800 rounded w-80"></div>
            <div className="flex space-x-4">
              <div className="h-12 bg-gray-800 rounded w-32"></div>
              <div className="h-12 bg-gray-800 rounded w-40"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !featuredMovie) {
    return (
      <div className="relative h-screen w-full overflow-hidden bg-gray-900">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 flex flex-col justify-center h-full px-4 md:px-16 max-w-4xl">
          <div className="text-white text-center">
            <h2 className="text-2xl font-semibold mb-2">Unable to load featured content</h2>
            <p className="text-gray-400">Please check your connection and try again.</p>
          </div>
        </div>
      </div>
    );
  }

  const handlePlay = () => {
    navigate(`/watch/${featuredMovie.id}`);
  };

  const handleMoreInfo = () => {
    navigate(`/title/${featuredMovie.id}`);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${featuredMovie.backdrop})` }}
      >
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-4 md:px-16 max-w-4xl">
        <div className="space-y-4 md:space-y-6">
          {/* Badge */}
          <div className="flex items-center space-x-2">
            <div className="bg-red-600 text-white px-2 py-1 text-xs font-bold tracking-wider">
              NETFLIX
            </div>
            <span className="text-white/80 text-sm">ORIGINAL</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-none">
            {featuredMovie.title}
          </h1>

          {/* Description */}
          <p className="text-white text-base md:text-lg max-w-2xl leading-relaxed">
            {featuredMovie.description}
          </p>

          {/* Movie Details */}
          <div className="flex items-center space-x-4 text-white/80 text-sm">
            <span className="font-medium">{featuredMovie.year}</span>
            <span className="border border-white/40 px-1 text-xs">{featuredMovie.rating}</span>
            <span>{featuredMovie.duration}</span>
            <div className="flex space-x-2">
              {featuredMovie.genre.slice(0, 3).map((genre, index) => (
                <span key={index} className="text-white/60">
                  {genre}{index < featuredMovie.genre.slice(0, 3).length - 1 ? ' •' : ''}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4 pt-4">
            <button
              onClick={handlePlay}
              className="flex items-center space-x-2 bg-white text-black px-8 py-3 rounded-sm font-semibold text-lg hover:bg-white/90 transition-colors"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Play</span>
            </button>
            
            <button
              onClick={handleMoreInfo}
              className="flex items-center space-x-2 bg-gray-500/70 text-white px-8 py-3 rounded-sm font-semibold text-lg hover:bg-gray-500/50 transition-colors backdrop-blur-sm"
            >
              <Info className="w-5 h-5" />
              <span>More Info</span>
            </button>
          </div>
        </div>
      </div>

      {/* Volume Control */}
      <div className="absolute bottom-24 right-4 md:right-16 z-20">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="bg-black/30 border border-white/40 text-white p-2 rounded-full hover:bg-black/50 transition-colors backdrop-blur-sm"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      {/* Age Rating */}
      <div className="absolute bottom-24 left-4 md:left-16 z-20">
        <div className="bg-black/50 text-white px-3 py-1 rounded text-sm backdrop-blur-sm">
          {featuredMovie.rating}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;