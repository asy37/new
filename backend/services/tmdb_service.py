import os
import requests
import random
from typing import List, Optional, Dict, Any
from datetime import datetime

class TMDBService:
    def __init__(self):
        # Rotate between API keys to avoid rate limiting
        self.api_keys = [
            "c8dea14dc917687ac631a52620e4f7ad",
            "3cb41ecea3bf606c56552db3d17adefd"
        ]
        self.base_url = "https://api.themoviedb.org/3"
        self.image_base_url = "https://image.tmdb.org/t/p/w500"
        self.backdrop_base_url = "https://image.tmdb.org/t/p/w1920_and_h800_multi_faces"
        
    def _get_api_key(self) -> str:
        """Rotate API keys to distribute load"""
        return random.choice(self.api_keys)
    
    def _make_request(self, endpoint: str, params: Dict[str, Any] = None) -> Optional[Dict]:
        """Make API request to TMDB with error handling"""
        if params is None:
            params = {}
        
        params['api_key'] = self._get_api_key()
        
        try:
            response = requests.get(f"{self.base_url}/{endpoint}", params=params, timeout=10)
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            print(f"TMDB API Error: {e}")
            return None
    
    def _transform_movie(self, tmdb_movie: Dict, media_type: str = "movie") -> Dict:
        """Transform TMDB movie data to frontend format"""
        # Get YouTube trailer URL
        trailer_url = self._get_trailer_url(tmdb_movie['id'], media_type)
        
        # Determine content type
        content_type = "movie" if media_type == "movie" else "series"
        
        # Get release year
        release_date = tmdb_movie.get('release_date') or tmdb_movie.get('first_air_date', '')
        year = datetime.strptime(release_date, '%Y-%m-%d').year if release_date else 2024
        
        # Get runtime/duration
        duration = self._get_duration(tmdb_movie, media_type)
        
        # Get genres
        genre_names = self._get_genre_names(tmdb_movie.get('genre_ids', []))
        
        # Get rating
        rating = self._get_content_rating(tmdb_movie.get('adult', False), tmdb_movie.get('vote_average', 0))
        
        return {
            'id': tmdb_movie['id'],
            'title': tmdb_movie.get('title') or tmdb_movie.get('name', 'Unknown Title'),
            'description': tmdb_movie.get('overview', 'No description available.'),
            'year': year,
            'rating': rating,
            'duration': duration,
            'genre': genre_names,
            'image': f"{self.image_base_url}{tmdb_movie['poster_path']}" if tmdb_movie.get('poster_path') else '',
            'backdrop': f"{self.backdrop_base_url}{tmdb_movie['backdrop_path']}" if tmdb_movie.get('backdrop_path') else '',
            'trailer': trailer_url,
            'type': content_type,
            'vote_average': tmdb_movie.get('vote_average', 0),
            'popularity': tmdb_movie.get('popularity', 0)
        }
    
    def _get_trailer_url(self, tmdb_id: int, media_type: str) -> str:
        """Get YouTube trailer URL for a movie/show"""
        endpoint = f"{media_type}/{tmdb_id}/videos"
        data = self._make_request(endpoint)
        
        if data and data.get('results'):
            # Find official trailer
            for video in data['results']:
                if (video.get('site') == 'YouTube' and 
                    video.get('type') == 'Trailer' and 
                    video.get('official', False)):
                    return f"https://www.youtube.com/watch?v={video['key']}"
            
            # Fallback to any YouTube video
            for video in data['results']:
                if video.get('site') == 'YouTube':
                    return f"https://www.youtube.com/watch?v={video['key']}"
        
        # Default trailer if none found
        return "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    
    def _get_duration(self, tmdb_movie: Dict, media_type: str) -> str:
        """Get formatted duration string"""
        if media_type == "movie":
            # For movies, we need to make another API call to get runtime
            details = self._make_request(f"movie/{tmdb_movie['id']}")
            if details and details.get('runtime'):
                runtime = details['runtime']
                hours = runtime // 60
                minutes = runtime % 60
                if hours > 0:
                    return f"{hours}h {minutes}m"
                return f"{minutes}m"
            return "120m"  # Default
        else:
            # For TV shows, show number of seasons
            details = self._make_request(f"tv/{tmdb_movie['id']}")
            if details and details.get('number_of_seasons'):
                seasons = details['number_of_seasons']
                return f"{seasons} Season{'s' if seasons > 1 else ''}"
            return "1 Season"  # Default
    
    def _get_genre_names(self, genre_ids: List[int]) -> List[str]:
        """Convert genre IDs to names"""
        # Genre mapping (common ones)
        genre_map = {
            28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy",
            80: "Crime", 99: "Documentary", 18: "Drama", 10751: "Family",
            14: "Fantasy", 36: "History", 27: "Horror", 10402: "Music",
            9648: "Mystery", 10749: "Romance", 878: "Sci-Fi", 10770: "TV Movie",
            53: "Thriller", 10752: "War", 37: "Western", 10759: "Action & Adventure",
            10762: "Kids", 10763: "News", 10764: "Reality", 10765: "Sci-Fi & Fantasy",
            10766: "Soap", 10767: "Talk", 10768: "War & Politics"
        }
        
        return [genre_map.get(gid, "Unknown") for gid in genre_ids if gid in genre_map][:3]
    
    def _get_content_rating(self, is_adult: bool, vote_average: float) -> str:
        """Determine content rating"""
        if is_adult:
            return "R"
        elif vote_average >= 8.0:
            return "PG-13"
        elif vote_average >= 6.0:
            return "PG"
        else:
            return "TV-14"
    
    # Public API methods
    def get_popular_movies(self, page: int = 1) -> List[Dict]:
        """Get popular movies"""
        data = self._make_request("movie/popular", {"page": page})
        if data and data.get('results'):
            return [self._transform_movie(movie, "movie") for movie in data['results']]
        return []
    
    def get_popular_tv_shows(self, page: int = 1) -> List[Dict]:
        """Get popular TV shows"""
        data = self._make_request("tv/popular", {"page": page})
        if data and data.get('results'):
            return [self._transform_movie(show, "tv") for show in data['results']]
        return []
    
    def get_trending_content(self, media_type: str = "all", time_window: str = "day") -> List[Dict]:
        """Get trending content"""
        data = self._make_request(f"trending/{media_type}/{time_window}")
        if data and data.get('results'):
            transformed = []
            for item in data['results']:
                item_type = item.get('media_type', 'movie')
                transformed.append(self._transform_movie(item, item_type))
            return transformed
        return []
    
    def search_content(self, query: str, page: int = 1) -> List[Dict]:
        """Search for movies and TV shows"""
        params = {"query": query, "page": page}
        
        # Search movies and TV shows
        movie_data = self._make_request("search/movie", params)
        tv_data = self._make_request("search/tv", params)
        
        results = []
        
        if movie_data and movie_data.get('results'):
            results.extend([self._transform_movie(movie, "movie") for movie in movie_data['results']])
        
        if tv_data and tv_data.get('results'):
            results.extend([self._transform_movie(show, "tv") for show in tv_data['results']])
        
        # Sort by popularity
        results.sort(key=lambda x: x.get('popularity', 0), reverse=True)
        return results[:20]  # Limit to 20 results
    
    def get_content_details(self, content_id: int, media_type: str = "movie") -> Optional[Dict]:
        """Get detailed information about a movie or TV show"""
        data = self._make_request(f"{media_type}/{content_id}")
        if data:
            return self._transform_movie(data, media_type)
        return None
    
    def get_content_by_genre(self, genre_id: int, media_type: str = "movie", page: int = 1) -> List[Dict]:
        """Get content by genre"""
        endpoint = f"discover/{media_type}"
        params = {"with_genres": genre_id, "page": page, "sort_by": "popularity.desc"}
        
        data = self._make_request(endpoint, params)
        if data and data.get('results'):
            return [self._transform_movie(content, media_type) for content in data['results']]
        return []
    
    def get_netflix_originals(self) -> List[Dict]:
        """Get Netflix-like original content (using high-rated recent content)"""
        # Get high-rated recent movies and shows
        params = {
            "sort_by": "vote_average.desc",
            "vote_count.gte": 1000,
            "primary_release_date.gte": "2020-01-01",
            "page": 1
        }
        
        movie_data = self._make_request("discover/movie", params)
        
        params["first_air_date.gte"] = "2020-01-01"
        del params["primary_release_date.gte"]
        tv_data = self._make_request("discover/tv", params)
        
        results = []
        
        if movie_data and movie_data.get('results'):
            results.extend([self._transform_movie(movie, "movie") for movie in movie_data['results'][:10]])
        
        if tv_data and tv_data.get('results'):
            results.extend([self._transform_movie(show, "tv") for show in tv_data['results'][:10]])
        
        return results[:15]  # Limit to 15 items
    
    def get_action_adventure_content(self) -> List[Dict]:
        """Get Action & Adventure content"""
        # Action (28) and Adventure (12) genres
        action_movies = self.get_content_by_genre(28, "movie")
        adventure_movies = self.get_content_by_genre(12, "movie")
        action_tv = self.get_content_by_genre(10759, "tv")  # Action & Adventure for TV
        
        all_content = action_movies + adventure_movies + action_tv
        # Remove duplicates and sort by popularity
        seen_ids = set()
        unique_content = []
        for content in all_content:
            if content['id'] not in seen_ids:
                seen_ids.add(content['id'])
                unique_content.append(content)
        
        unique_content.sort(key=lambda x: x.get('popularity', 0), reverse=True)
        return unique_content[:15]
    
    def get_sci_fi_fantasy_content(self) -> List[Dict]:
        """Get Sci-Fi & Fantasy content"""
        # Science Fiction (878) and Fantasy (14) genres
        scifi_movies = self.get_content_by_genre(878, "movie")
        fantasy_movies = self.get_content_by_genre(14, "movie")
        scifi_tv = self.get_content_by_genre(10765, "tv")  # Sci-Fi & Fantasy for TV
        
        all_content = scifi_movies + fantasy_movies + scifi_tv
        # Remove duplicates and sort by popularity
        seen_ids = set()
        unique_content = []
        for content in all_content:
            if content['id'] not in seen_ids:
                seen_ids.add(content['id'])
                unique_content.append(content)
        
        unique_content.sort(key=lambda x: x.get('popularity', 0), reverse=True)
        return unique_content[:15]
    
    def get_horror_content(self) -> List[Dict]:
        """Get Horror content"""
        return self.get_content_by_genre(27, "movie")[:15]  # Horror genre
    
    def get_drama_series(self) -> List[Dict]:
        """Get Drama TV series"""
        return self.get_content_by_genre(18, "tv")[:15]  # Drama genre for TV