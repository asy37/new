import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import MovieCard from '../components/MovieCard';
import { mockMovies, categories } from '../data/mockData';

const BrowsePage = () => {
  const { type } = useParams(); // tv, movies, new
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('all');

  const genres = ['all', 'Action', 'Adventure', 'Drama', 'Sci-Fi', 'Horror', 'Thriller', 'Fantasy', 'History'];

  useEffect(() => {
    let filtered = [...mockMovies];

    // Filter by type
    if (type === 'tv') {
      filtered = filtered.filter(movie => movie.type === 'series');
    } else if (type === 'movies') {
      filtered = filtered.filter(movie => movie.type === 'movie');
    } else if (type === 'new') {
      // Sort by year for "new" content
      filtered = filtered.sort((a, b) => b.year - a.year);
    }

    // Filter by genre
    if (selectedGenre !== 'all') {
      filtered = filtered.filter(movie => movie.genre.includes(selectedGenre));
    }

    setFilteredMovies(filtered);
  }, [type, selectedGenre]);

  const getPageTitle = () => {
    switch (type) {
      case 'tv': return 'TV Shows';
      case 'movies': return 'Movies';
      case 'new': return 'New & Popular';
      default: return 'Browse';
    }
  };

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

        {/* Movies Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Empty State */}
        {filteredMovies.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-white text-2xl font-semibold mb-2">No content found</h2>
            <p className="text-gray-400">Try adjusting your filters or check back later.</p>
          </div>
        )}
      </div>
      
      {/* Footer Spacing */}
      <div className="h-32" />
    </div>
  );
};

export default BrowsePage;