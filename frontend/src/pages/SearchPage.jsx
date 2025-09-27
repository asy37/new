import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import MovieCard from '../components/MovieCard';
import { useSearch } from '../hooks/useContent';
import { Search } from 'lucide-react';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { results, loading, error } = useSearch(query);

  if (error) {
    return (
      <div className="bg-black min-h-screen">
        <Header />
        <div className="pt-24 px-4 md:px-16 flex items-center justify-center h-96">
          <div className="text-white text-center">
            <h2 className="text-2xl font-semibold mb-2">Search Error</h2>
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
      
      <div className="pt-24 px-4 md:px-16">
        {/* Search Header */}
        <div className="mb-8">
          {query ? (
            <>
              <h1 className="text-white text-2xl md:text-3xl font-semibold mb-2">
                Search results for "{query}"
              </h1>
              <p className="text-gray-400">
                {loading ? 'Searching...' : `${results.length} results found`}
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
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
          </div>
        )}

        {/* Search Results */}
        {!loading && results.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {results.map((movie) => (
              <MovieCard key={`${movie.id}-${movie.type}`} movie={movie} />
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && query && results.length === 0 && (
          <div className="text-center py-20">
            <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-white text-2xl font-semibold mb-2">
              No results found for "{query}"
            </h2>
            <p className="text-gray-400 max-w-md mx-auto">
              Try different keywords or check out some of our popular titles.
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