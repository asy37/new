import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Plus, ThumbsUp, ThumbsDown, Share, Download, ArrowLeft, Star } from 'lucide-react';
import Header from '../components/Header';
import MovieRow from '../components/MovieRow';
import { mockMovies, categories } from '../data/mockData';

const MovieDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState(1);

  useEffect(() => {
    const foundMovie = mockMovies.find(m => m.id === parseInt(id));
    setMovie(foundMovie);
  }, [id]);

  if (!movie) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const handlePlay = () => {
    navigate(`/watch/${movie.id}`);
  };

  const similarMovies = mockMovies.filter(m => 
    m.id !== movie.id && 
    m.genre.some(g => movie.genre.includes(g))
  ).slice(0, 6);

  const mockEpisodes = [
    { id: 1, title: "Chapter One", duration: "47m", description: "A young boy disappears in a small town, leading to dark discoveries." },
    { id: 2, title: "Chapter Two", duration: "55m", description: "The mystery deepens as more strange events unfold." },
    { id: 3, title: "Chapter Three", duration: "51m", description: "The truth behind the supernatural events begins to emerge." }
  ];

  return (
    <div className="bg-black min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <div className="relative h-[70vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${movie.backdrop})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>
        
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-24 left-4 md:left-16 z-20 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors backdrop-blur-sm"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="relative z-10 flex flex-col justify-center h-full px-4 md:px-16 max-w-3xl">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-white">{movie.title}</h1>
            
            <div className="flex items-center space-x-4 text-white">
              <div className="flex items-center space-x-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">8.7</span>
              </div>
              <span>{movie.year}</span>
              <span className="border border-white/40 px-2 py-1 text-sm">{movie.rating}</span>
              <span>{movie.duration}</span>
            </div>
            
            <p className="text-white text-lg leading-relaxed max-w-2xl">
              {movie.description}
            </p>
            
            <div className="flex items-center space-x-2 text-white/80">
              <span className="text-sm">Genres:</span>
              {movie.genre.map((genre, index) => (
                <span key={index} className="text-sm">
                  {genre}{index < movie.genre.length - 1 ? ', ' : ''}
                </span>
              ))}
            </div>
            
            <div className="flex items-center space-x-4 pt-4">
              <button
                onClick={handlePlay}
                className="flex items-center space-x-2 bg-white text-black px-8 py-3 rounded font-semibold text-lg hover:bg-white/90 transition-colors"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Play</span>
              </button>
              
              <button className="flex items-center space-x-2 bg-gray-600/80 text-white px-6 py-3 rounded font-semibold hover:bg-gray-600/60 transition-colors">
                <Plus className="w-5 h-5" />
                <span>My List</span>
              </button>
              
              <div className="flex items-center space-x-2">
                <button className="bg-gray-600/80 text-white p-3 rounded-full hover:bg-gray-600/60 transition-colors">
                  <ThumbsUp className="w-5 h-5" />
                </button>
                <button className="bg-gray-600/80 text-white p-3 rounded-full hover:bg-gray-600/60 transition-colors">
                  <ThumbsDown className="w-5 h-5" />
                </button>
                <button className="bg-gray-600/80 text-white p-3 rounded-full hover:bg-gray-600/60 transition-colors">
                  <Share className="w-5 h-5" />
                </button>
                <button className="bg-gray-600/80 text-white p-3 rounded-full hover:bg-gray-600/60 transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="px-4 md:px-16 py-8 space-y-12">
        {/* Episodes Section (for series) */}
        {movie.type === 'series' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-2xl font-semibold">Episodes</h2>
              <select 
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(parseInt(e.target.value))}
                className="bg-gray-800 text-white px-4 py-2 rounded border border-gray-600 focus:outline-none focus:border-gray-400"
              >
                <option value={1}>Season 1</option>
                <option value={2}>Season 2</option>
                <option value={3}>Season 3</option>
              </select>
            </div>
            
            <div className="space-y-4">
              {mockEpisodes.map((episode, index) => (
                <div key={episode.id} className="flex items-center space-x-4 bg-gray-900/50 p-4 rounded hover:bg-gray-900/70 transition-colors cursor-pointer">
                  <div className="text-white text-xl font-bold min-w-[40px]">{index + 1}</div>
                  <img 
                    src={movie.image} 
                    alt={episode.title}
                    className="w-24 h-14 object-cover rounded"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-white font-semibold">{episode.title}</h3>
                      <span className="text-gray-400 text-sm">{episode.duration}</span>
                    </div>
                    <p className="text-gray-400 text-sm mt-1">{episode.description}</p>
                  </div>
                  <button className="bg-gray-600/80 text-white p-2 rounded-full hover:bg-gray-600 transition-colors">
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trailer Section */}
        <div>
          <h2 className="text-white text-2xl font-semibold mb-4">Trailers & More</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div 
              className="relative aspect-video bg-gray-800 rounded overflow-hidden cursor-pointer group"
              onClick={() => setShowTrailer(true)}
            >
              <img 
                src={movie.backdrop} 
                alt="Trailer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                <Play className="w-12 h-12 text-white fill-current" />
              </div>
              <div className="absolute bottom-2 left-2 text-white text-sm font-medium">Official Trailer</div>
            </div>
          </div>
        </div>

        {/* Similar Content */}
        {similarMovies.length > 0 && (
          <MovieRow
            title="More Like This"
            movies={similarMovies}
          />
        )}
      </div>

      {/* Trailer Modal */}
      {showTrailer && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl aspect-video">
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute top-4 right-4 text-white text-2xl z-10 hover:text-gray-300"
            >
              ×
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${movie.trailer.split('watch?v=')[1]}?autoplay=1`}
              className="w-full h-full rounded"
              allowFullScreen
              title="Movie Trailer"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetailPage;