import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize, Settings, SkipBack, SkipForward } from 'lucide-react';
import { useContentDetails } from '../hooks/useContent';

const WatchPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const [mediaType, setMediaType] = useState('movie');
  
  const { content: movie, loading, error } = useContentDetails(parseInt(id), mediaType);

  // Try both movie and tv types if not found
  useEffect(() => {
    if (error && mediaType === 'movie') {
      setMediaType('tv');
    }
  }, [error, mediaType]);

  useEffect(() => {
    let timer;
    if (showControls) {
      timer = setTimeout(() => setShowControls(false), 3000);
    }
    return () => clearTimeout(timer);
  }, [showControls]);

  useEffect(() => {
    // Simulate video progress
    if (isPlaying) {
      const interval = setInterval(() => {
        setProgress(prev => Math.min(prev + 0.1, 100));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  if (loading) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center">
        <div className="text-white text-center">
          <h2 className="text-2xl font-semibold mb-2">Content not found</h2>
          <p className="text-gray-400 mb-4">The requested content could not be found.</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleBack = () => {
    navigate(-1);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleMouseMove = () => {
    setShowControls(true);
  };

  const getYouTubeEmbedUrl = (url) => {
    if (!url || !url.includes('youtube.com')) {
      // Fallback video
      return 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&controls=0&modestbranding=1&rel=0';
    }
    const videoId = url.split('watch?v=')[1]?.split('&')[0];
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&modestbranding=1&rel=0` : null;
  };

  return (
    <div 
      className="bg-black min-h-screen flex flex-col cursor-none"
      onMouseMove={handleMouseMove}
    >
      {/* Video Container */}
      <div className="flex-1 relative">
        {/* YouTube Embed */}
        <iframe
          src={getYouTubeEmbedUrl(movie.trailer)}
          className="w-full h-full"
          allowFullScreen
          title={movie.title}
        />

        {/* Video Overlay */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Controls Overlay */}
        <div className={`absolute inset-0 transition-opacity duration-300 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}>
          {/* Top Bar */}
          <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/70 to-transparent p-6">
            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                className="bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors backdrop-blur-sm"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              
              <div className="text-white">
                <h1 className="text-xl font-semibold">{movie.title}</h1>
                <p className="text-sm text-white/80">{movie.year} • {movie.rating}</p>
              </div>
              
              <button className="bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors backdrop-blur-sm">
                <Settings className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Center Play/Pause */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={togglePlay}
              className="bg-black/50 text-white p-6 rounded-full hover:bg-black/70 transition-all duration-200 transform hover:scale-110 backdrop-blur-sm"
            >
              {isPlaying ? (
                <Pause className="w-12 h-12 fill-current" />
              ) : (
                <Play className="w-12 h-12 fill-current" />
              )}
            </button>
          </div>

          {/* Bottom Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
            {/* Progress Bar */}
            <div className="mb-4">
              <div className="w-full bg-white/30 h-1 rounded-full cursor-pointer">
                <div 
                  className="bg-red-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-white text-sm mt-2">
                <span>{formatTime(progress * 36)} </span>
                <span>{formatTime(3600)}</span>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button className="text-white hover:text-gray-300 transition-colors">
                  <SkipBack className="w-6 h-6" />
                </button>
                
                <button
                  onClick={togglePlay}
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-8 h-8 fill-current" />
                  ) : (
                    <Play className="w-8 h-8 fill-current" />
                  )}
                </button>
                
                <button className="text-white hover:text-gray-300 transition-colors">
                  <SkipForward className="w-6 h-6" />
                </button>
                
                {/* Volume Control */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={toggleMute}
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="w-6 h-6" />
                    ) : (
                      <Volume2 className="w-6 h-6" />
                    )}
                  </button>
                  <div className="w-20 bg-white/30 h-1 rounded-full">
                    <div 
                      className="bg-white h-full rounded-full"
                      style={{ width: `${isMuted ? 0 : volume}%` }}
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <button className="text-white hover:text-gray-300 transition-colors">
                  <Maximize className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchPage;