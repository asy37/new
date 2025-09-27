import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import MovieRow from '../components/MovieRow';
import { categories } from '../data/mockData';

const HomePage = () => {
  return (
    <div className="bg-black min-h-screen">
      <Header />
      <HeroSection />
      
      {/* Movie Rows */}
      <div className="relative z-10 -mt-32">
        {categories.map((category) => (
          <MovieRow
            key={category.id}
            title={category.title}
            movies={category.movies}
          />
        ))}
      </div>
      
      {/* Footer Spacing */}
      <div className="h-32" />
    </div>
  );
};

export default HomePage;