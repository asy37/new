import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import MovieCard from '../components/MovieCard';
import { useContentByType } from '../hooks/useContent';

const BrowsePage = () => {
  const { type } = useParams(); // tv, movies, new
  const [selectedGenre, setSelectedGenre] = useState('all');
  const { content, loading, error } = useContentByType(type);
  const [filteredContent, setFilteredContent] = useState([]);

  const genres = ['all', 'Action', 'Adventure', 'Drama', 'Sci-Fi', 'Horror', 'Thriller', 'Fantasy', 'History', 'Animation', 'Comedy'];

  useEffect(() => {
    if (!content) return;

    let filtered = [...content];

    // Filter by genre
    if (selectedGenre !== 'all') {
      filtered = filtered.filter(item => 
        item.genre && item.genre.some(g => g.toLowerCase().includes(selectedGenre.toLowerCase()))
      );
    }

    setFilteredContent(filtered);
  }, [content, selectedGenre]);

  const getPageTitle = () => {
    switch (type) {
      case 'tv': return 'TV Shows';
      case 'movies': return 'Movies';
      case 'new': return 'New & Popular';
      default: return 'Browse';
    }
  };

  if (error) {
    return (
      <div className="bg-black min-h-screen">
        <Header />
        <div className="pt-24 px-4 md:px-16 flex items-center justify-center h-96">
          <div className="text-white text-center">
            <h2 className="text-2xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-gray-400">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen">
      <Header />
      
      {/* Content */}
      <div className="pt-24 px-4 md:px-16">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-white text-3xl md:text-4xl font-bold mb-4">{getPageTitle()}</h1>
          
          {/* Genre Filter */}
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedGenre === genre
                    ? 'bg-white text-black'
                    : 'bg-gray-800 text-white hover:bg-gray-700'
                }`}
              >
                {genre === 'all' ? 'All Genres' : genre}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="w-full h-36 bg-gray-800 rounded mb-2"></div>
                <div className="h-4 bg-gray-800 rounded w-3/4 mb-1"></div>
                <div className="h-3 bg-gray-800 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        )}

        {/* Movies Grid */}
        {!loading && filteredContent.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {filteredContent.map((movie) => (
              <MovieCard key={`${movie.id}-${movie.type}`} movie={movie} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredContent.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-white text-2xl font-semibold mb-2">No content found</h2>
            <p className="text-gray-400">
              {selectedGenre === 'all' 
                ? 'Try checking back later for new content.' 
                : `No ${selectedGenre.toLowerCase()} content available. Try a different genre.`
              }
            </p>
          </div>
        )}
      </div>
      
      {/* Footer Spacing */}
      <div className="h-32" />
    </div>
  );
};

export default BrowsePage;