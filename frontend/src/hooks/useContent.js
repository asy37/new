import { useState, useEffect } from 'react';
import { contentAPI, movieAPI } from '../services/api';

// Hook for fetching all categories
export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const data = await contentAPI.getAllCategories();
        setCategories(data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching categories:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading, error };
};

// Hook for fetching featured movie
export const useFeaturedMovie = () => {
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeaturedMovie = async () => {
      try {
        setLoading(true);
        const movie = await contentAPI.getFeaturedMovie();
        setFeaturedMovie(movie);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching featured movie:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedMovie();
  }, []);

  return { featuredMovie, loading, error };
};

// Hook for searching content
export const useSearch = (query) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query || query.trim().length === 0) {
      setResults([]);
      return;
    }

    const searchContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await movieAPI.searchContent(query.trim());
        setResults(response.data || []);
      } catch (err) {
        setError(err.message);
        console.error('Error searching content:', err);
      } finally {
        setLoading(false);
      }
    };

    // Debounce search
    const timeoutId = setTimeout(searchContent, 500);
    return () => clearTimeout(timeoutId);
  }, [query]);

  return { results, loading, error };
};

// Hook for fetching content by type (movies, tv, new)
export const useContentByType = (type) => {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        const data = await contentAPI.getContentByType(type);
        setContent(data);
      } catch (err) {
        setError(err.message);
        console.error(`Error fetching ${type} content:`, err);
      } finally {
        setLoading(false);
      }
    };

    if (type) {
      fetchContent();
    }
  }, [type]);

  return { content, loading, error };
};

// Hook for fetching movie/show details
export const useContentDetails = (contentId, mediaType = 'movie') => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContentDetails = async () => {
      try {
        setLoading(true);
        const response = await movieAPI.getContentDetails(contentId, mediaType);
        setContent(response.data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching content details:', err);
      } finally {
        setLoading(false);
      }
    };

    if (contentId) {
      fetchContentDetails();
    }
  }, [contentId, mediaType]);

  return { content, loading, error };
};