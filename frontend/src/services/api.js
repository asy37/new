import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API,
  timeout: 10000,
  withCredentials: true, // For cookie auth
});

// Request interceptor to add auth headers
apiClient.interceptors.request.use(
  (config) => {
    // Session token will be sent via cookies automatically
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized - redirect to login
      window.location.href = '/profiles';
    }
    return Promise.reject(error);
  }
);

// Movie/TV Show API functions
export const movieAPI = {
  // Get popular movies
  getPopularMovies: async (page = 1) => {
    const response = await apiClient.get(`/movies/popular?page=${page}`);
    return response.data;
  },

  // Get trending content
  getTrendingContent: async (mediaType = 'all', timeWindow = 'day') => {
    const response = await apiClient.get(`/movies/trending?media_type=${mediaType}&time_window=${timeWindow}`);
    return response.data;
  },

  // Search content
  searchContent: async (query, page = 1) => {
    const response = await apiClient.get(`/movies/search?q=${encodeURIComponent(query)}&page=${page}`);
    return response.data;
  },

  // Get content details
  getContentDetails: async (contentId, mediaType = 'movie') => {
    const response = await apiClient.get(`/movies/${contentId}?media_type=${mediaType}`);
    return response.data;
  },

  // Get Netflix Originals
  getNetflixOriginals: async () => {
    const response = await apiClient.get('/movies/category/netflix-originals');
    return response.data;
  },

  // Get Action & Adventure
  getActionAdventure: async () => {
    const response = await apiClient.get('/movies/category/action-adventure');
    return response.data;
  },

  // Get Sci-Fi & Fantasy
  getSciFiFantasy: async () => {
    const response = await apiClient.get('/movies/category/sci-fi-fantasy');
    return response.data;
  },

  // Get Horror Movies
  getHorrorMovies: async () => {
    const response = await apiClient.get('/movies/category/horror');
    return response.data;
  },

  // Get Drama Series
  getDramaSeries: async () => {
    const response = await apiClient.get('/movies/category/drama-series');
    return response.data;
  },

  // Get popular TV shows
  getPopularTVShows: async (page = 1) => {
    const response = await apiClient.get(`/tv/popular?page=${page}`);
    return response.data;
  },

  // Get TV show details
  getTVShowDetails: async (showId) => {
    const response = await apiClient.get(`/tv/${showId}`);
    return response.data;
  }
};

// Authentication API functions
export const authAPI = {
  // Process session ID from Emergent Auth
  processSession: async (sessionId) => {
    const response = await apiClient.post('/auth/session', { session_id: sessionId });
    return response.data;
  },

  // Validate existing session
  validateSession: async () => {
    const response = await apiClient.get('/auth/validate');
    return response.data;
  },

  // Logout user
  logout: async () => {
    const response = await apiClient.post('/auth/logout');
    return response.data;
  },

  // Get user profile
  getUserProfile: async () => {
    const response = await apiClient.get('/auth/profile');
    return response.data;
  }
};

// Content categories API - combines all category endpoints
export const contentAPI = {
  // Get all categories with their content
  getAllCategories: async () => {
    try {
      const [netflixOriginals, trending, actionAdventure, sciFiFantasy, horror, dramaSeries] = await Promise.all([
        movieAPI.getNetflixOriginals(),
        movieAPI.getTrendingContent(),
        movieAPI.getActionAdventure(),
        movieAPI.getSciFiFantasy(),
        movieAPI.getHorrorMovies(),
        movieAPI.getDramaSeries()
      ]);

      return [
        {
          id: 1,
          title: "Netflix Originals",
          movies: netflixOriginals.data || []
        },
        {
          id: 2,
          title: "Trending Now",
          movies: trending.data || []
        },
        {
          id: 3,
          title: "Action & Adventure",
          movies: actionAdventure.data || []
        },
        {
          id: 4,
          title: "Sci-Fi & Fantasy",
          movies: sciFiFantasy.data || []
        },
        {
          id: 5,
          title: "Horror Movies",
          movies: horror.data || []
        },
        {
          id: 6,
          title: "Drama Series",
          movies: dramaSeries.data || []
        }
      ];
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },

  // Get featured movie for hero section
  getFeaturedMovie: async () => {
    try {
      const trending = await movieAPI.getTrendingContent();
      if (trending.data && trending.data.length > 0) {
        // Return the most popular trending movie/show
        const featured = trending.data.sort((a, b) => b.popularity - a.popularity)[0];
        return { ...featured, featured: true };
      }
      return null;
    } catch (error) {
      console.error('Error fetching featured movie:', error);
      return null;
    }
  },

  // Get content by type (movies, tv, new)
  getContentByType: async (type) => {
    try {
      switch (type) {
        case 'movies':
          const movies = await movieAPI.getPopularMovies();
          return movies.data?.filter(item => item.type === 'movie') || [];
        case 'tv':
          const tvShows = await movieAPI.getPopularTVShows();
          return tvShows.data?.filter(item => item.type === 'series') || [];
        case 'new':
          const trending = await movieAPI.getTrendingContent();
          return trending.data?.sort((a, b) => b.year - a.year) || [];
        default:
          return [];
      }
    } catch (error) {
      console.error(`Error fetching ${type} content:`, error);
      return [];
    }
  }
};

// Export default API client for custom requests
export default apiClient;