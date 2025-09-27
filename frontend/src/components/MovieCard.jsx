import React, { useState } from 'react';
import { Play, Plus, ThumbsUp, ChevronDown, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie, size = 'normal' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const handleMovieClick = () => {
    navigate(`/title/${movie.id}`);
  };

  const handlePlay = (e) => {
    e.stopPropagation();
    navigate(`/watch/${movie.id}`);
  };

  const handleMyList = (e) => {
    e.stopPropagation();
    console.log('Added to My List:', movie.id);
  };

  const cardWidth = size === 'large' ? 'w-80' : 'w-64';
  const imageHeight = size === 'large' ? 'h-44' : 'h-36';

  return (
    <div
      className={`relative ${cardWidth} cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-20`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleMovieClick}
    >
      {/* Movie Poster */}
      <div className="relative overflow-hidden rounded-sm group">
        <img
          src={movie.image}
          alt={movie.title}
          className={`w-full ${imageHeight} object-cover transition-transform duration-300 group-hover:scale-110`}
        />
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handlePlay}
            className="bg-white text-black p-3 rounded-full hover:bg-white/90 transition-colors transform hover:scale-110"
          >
            <Play className="w-6 h-6 fill-current" />
          </button>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium backdrop-blur-sm">
          {movie.rating}
        </div>

        {/* Duration Badge */}
        <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium backdrop-blur-sm flex items-center space-x-1">
          <Clock className="w-3 h-3" />
          <span>{movie.duration}</span>
        </div>
      </div>

      {/* Movie Info */}
      <div className="mt-3 space-y-2">
        <h3 className="text-white font-semibold text-base leading-tight">{movie.title}</h3>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">{movie.year}</span>
          <div className="flex items-center space-x-1">
            {movie.genre.slice(0, 2).map((genre, index) => (
              <span key={index} className="text-gray-400 text-xs">
                {genre}{index === 0 && movie.genre.length > 1 ? ' •' : ''}
              </span>
            ))}
          </div>
        </div>

        <p className="text-gray-300 text-sm line-clamp-2 leading-relaxed">
          {movie.description}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePlay}
              className="bg-white text-black px-4 py-1.5 rounded-sm text-sm font-medium hover:bg-white/90 transition-colors flex items-center space-x-1"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Play</span>
            </button>
            <button
              onClick={handleMyList}
              className="bg-gray-600/80 text-white p-1.5 rounded-sm hover:bg-gray-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="text-gray-400 hover:text-white transition-colors">
              <ThumbsUp className="w-4 h-4" />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors">
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;