import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import MovieCard from '../components/MovieCard';
import { mockMovies, mockUser } from '../data/mockData';
import { Heart } from 'lucide-react';

const MyListPage = () => {
  const [myListMovies, setMyListMovies] = useState([]);

  useEffect(() => {
    // Get movies from user's list
    const userMovies = mockMovies.filter(movie => mockUser.myList.includes(movie.id));
    setMyListMovies(userMovies);
  }, []);

  return (
    <div className="bg-black min-h-screen">
      <Header />
      
      <div className="pt-24 px-4 md:px-16">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-white text-3xl md:text-4xl font-bold mb-2">My List</h1>
          <p className="text-gray-400">{myListMovies.length} titles</p>
        </div>

        {/* Movies Grid */}
        {myListMovies.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {myListMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20">
            <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-white text-2xl font-semibold mb-2">
              Your list is empty
            </h2>
            <p className="text-gray-400 max-w-md mx-auto mb-6">
              Add movies and shows to your list by clicking the + icon when browsing.
            </p>
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-white text-black px-6 py-3 rounded font-semibold hover:bg-white/90 transition-colors"
            >
              Browse Content
            </button>
          </div>
        )}
      </div>
      
      {/* Footer Spacing */}
      <div className="h-32" />
    </div>
  );
};

export default MyListPage;