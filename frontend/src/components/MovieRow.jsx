import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MovieRow = ({ title, movies }) => {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [hoveredMovie, setHoveredMovie] = useState(null);
  const navigate = useNavigate();

  const scroll = (direction) => {
    const scrollAmount = 300;
    if (scrollRef.current) {
      const newScrollLeft = scrollRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
      setShowLeftArrow(newScrollLeft > 0);
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      setShowLeftArrow(scrollRef.current.scrollLeft > 0);
    }
  };

  const handleMovieClick = (movieId) => {
    navigate(`/title/${movieId}`);
  };

  const handlePlay = (e, movieId) => {
    e.stopPropagation();
    navigate(`/watch/${movieId}`);
  };

  const handleMyList = (e, movieId) => {
    e.stopPropagation();
    // Add to my list logic (mock)
    console.log('Added to My List:', movieId);
  };

  return (
    <div className="relative px-4 md:px-16 mb-8 group">
      <h2 className="text-white text-xl md:text-2xl font-semibold mb-4">{title}</h2>
      
      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-20 bg-black/50 text-white p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-20 bg-black/50 text-white p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Movies Container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex space-x-2 overflow-x-scroll scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="relative flex-shrink-0 w-48 md:w-64 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-10"
              onMouseEnter={() => setHoveredMovie(movie.id)}
              onMouseLeave={() => setHoveredMovie(null)}
              onClick={() => handleMovieClick(movie.id)}
            >
              {/* Movie Poster */}
              <div className="relative overflow-hidden rounded-sm">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-36 md:h-36 object-cover transition-transform duration-300"
                />
                
                {/* Hover Overlay */}
                {hoveredMovie === movie.id && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center space-x-2 opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={(e) => handlePlay(e, movie.id)}
                      className="bg-white text-black p-2 rounded-full hover:bg-white/90 transition-colors"
                    >
                      <Play className="w-4 h-4 fill-current" />
                    </button>
                    <button
                      onClick={(e) => handleMyList(e, movie.id)}
                      className="bg-gray-600/80 text-white p-2 rounded-full hover:bg-gray-600 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <button className="bg-gray-600/80 text-white p-2 rounded-full hover:bg-gray-600 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                    </button>
                    <button className="bg-gray-600/80 text-white p-2 rounded-full hover:bg-gray-600 transition-colors">
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Movie Info */}
              <div className="mt-2 px-1">
                <h3 className="text-white text-sm font-medium truncate">{movie.title}</h3>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-gray-400 text-xs">{movie.year}</span>
                  <span className="text-gray-400 text-xs border border-gray-500 px-1 py-0.5 text-xs">
                    {movie.rating}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {movie.genre.slice(0, 2).map((genre, index) => (
                    <span key={index} className="text-gray-400 text-xs">
                      {genre}{index < movie.genre.slice(0, 2).length - 1 ? ' •' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieRow;