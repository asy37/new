import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import MovieCard from '../components/MovieCard';
import { mockMovies } from '../data/mockData';
import { Search } from 'lucide-react';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (query.trim()) {
      setIsLoading(true);
      // Simulate search delay
      const timer = setTimeout(() => {
        const results = mockMovies.filter(movie => 
          movie.title.toLowerCase().includes(query.toLowerCase()) ||
          movie.description.toLowerCase().includes(query.toLowerCase()) ||
          movie.genre.some(g => g.toLowerCase().includes(query.toLowerCase()))
        );
        setSearchResults(results);
        setIsLoading(false);
      }, 500);

      return () => clearTimeout(timer);
    } else {
      setSearchResults([]);
    }
  }, [query]);

  return (
    <div className="bg-black min-h-screen">
      <Header />
      
      <div className="pt-24 px-4 md:px-16">
        {/* Search Header */}
        <div className="mb-8">
          {query ? (
            <>
              <h1 className="text-white text-2xl md:text-3xl font-semibold mb-2">
                Search results for "{query}"
              </h1>
              <p className="text-gray-400">
                {isLoading ? 'Searching...' : `${searchResults.length} results found`}
              </p>
            </>
          ) : (
            <>
              <h1 className="text-white text-2xl md:text-3xl font-semibold mb-2">
                Search Netflix
              </h1>
              <p className="text-gray-400">
                Find movies, TV shows, and more
              </p>
            </>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
          </div>
        )}

        {/* Search Results */}
        {!isLoading && searchResults.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {searchResults.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        {/* No Results */}
        {!isLoading && query && searchResults.length === 0 && (
          <div className="text-center py-20">
            <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-white text-2xl font-semibold mb-2">
              No results found for "{query}"
            </h2>
            <p className="text-gray-400 max-w-md mx-auto">
              Try different keywords or check out some of our popular titles below.
            </p>
          </div>
        )}

        {/* Empty Search State */}
        {!query && (
          <div className="text-center py-20">
            <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-white text-2xl font-semibold mb-2">
              What would you like to watch?
            </h2>
            <p className="text-gray-400">
              Use the search bar above to find your favorite movies and TV shows.
            </p>
          </div>
        )}
      </div>
      
      {/* Footer Spacing */}
      <div className="h-32" />
    </div>
  );
};

export default SearchPage;