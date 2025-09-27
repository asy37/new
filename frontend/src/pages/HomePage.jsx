import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import MovieRow from '../components/MovieRow';
import { useCategories } from '../hooks/useContent';

const HomePage = () => {
  const { categories, loading, error } = useCategories();

  if (error) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center">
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
    );
  }

  return (
    <div className="bg-black min-h-screen">
      <Header />
      <HeroSection />
      
      {/* Movie Rows */}
      <div className="relative z-10 -mt-32">
        {loading ? (
          /* Loading State */
          <div className="px-4 md:px-16 space-y-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-6 bg-gray-800 rounded w-48 mb-4"></div>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5, 6].map((j) => (
                    <div key={j} className="w-48 md:w-64 h-36 bg-gray-800 rounded flex-shrink-0"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Content Rows */
          categories.map((category) => (
            category.movies.length > 0 && (
              <MovieRow
                key={category.id}
                title={category.title}
                movies={category.movies}
              />
            )
          ))
        )}
      </div>
      
      {/* Footer Spacing */}
      <div className="h-32" />
    </div>
  );
};

export default HomePage;