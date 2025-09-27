# Netflix Clone - Backend Integration Contracts

## Current Frontend Implementation Status
✅ **Frontend Complete** - All pages and components built with mock data
- Homepage with hero section and movie rows
- Browse pages (TV Shows, Movies, New & Popular)
- Search functionality
- Movie/Show detail pages with episodes
- Profiles management
- My List page
- Account settings
- Watch page with video player
- Responsive design with Netflix-like styling

## Mock Data Currently Used
**Located in**: `/app/frontend/src/data/mockData.js`

### Movies & Shows Data
- 6 sample movies/shows with metadata
- Categories: Netflix Originals, Trending Now, Action & Adventure, etc.
- User profiles, My List, Continue Watching data

## API Contracts to Implement

### 1. TMDB Integration
**Base URL**: `https://api.themoviedb.org/3/`
**API Keys**: `c8dea14dc917687ac631a52620e4f7ad`, `3cb41ecea3bf606c56552db3d17adefd`

#### Endpoints to Create:
- `GET /api/movies/popular` - Get popular movies
- `GET /api/movies/trending` - Get trending content  
- `GET /api/movies/search?q={query}` - Search movies/shows
- `GET /api/movies/{id}` - Get movie details
- `GET /api/movies/{id}/videos` - Get trailers/videos
- `GET /api/tv/popular` - Get popular TV shows
- `GET /api/genres` - Get all genres

#### Data Transformation:
Transform TMDB response to match frontend structure:
```javascript
{
  id: number,
  title: string,
  description: string,
  year: number,
  rating: string,
  duration: string,
  genre: string[],
  image: string (poster),
  backdrop: string,
  trailer: string (YouTube URL),
  type: 'movie' | 'series'
}
```

### 2. Firebase Authentication
**Integration Required**: Firebase Auth with Google Sign-in
- User registration/login
- Profile management
- Session handling

#### Endpoints:
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register user  
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/profile` - Get user profile

### 3. User Data Management
#### Endpoints:
- `GET /api/user/profiles` - Get user profiles
- `POST /api/user/profiles` - Create profile
- `PUT /api/user/profiles/{id}` - Update profile
- `GET /api/user/mylist` - Get user's saved content
- `POST /api/user/mylist/{movieId}` - Add to My List
- `DELETE /api/user/mylist/{movieId}` - Remove from My List
- `GET /api/user/continue-watching` - Get continue watching list
- `POST /api/user/continue-watching` - Update viewing progress

## Frontend Integration Changes

### Remove Mock Data:
1. Replace `mockMovies` import with API calls
2. Replace `categories` with dynamic TMDB categories
3. Replace `profiles` with Firebase user profiles
4. Replace `mockUser` with authenticated user data

### API Service Layer:
Create `/app/frontend/src/services/api.js`:
- TMDB service functions
- User data service functions  
- Authentication service functions

### Authentication Context:
Create `/app/frontend/src/context/AuthContext.js`:
- Firebase auth integration
- User state management
- Protected routes

## Database Schema (MongoDB)

### Users Collection:
```javascript
{
  _id: ObjectId,
  firebaseUid: string,
  email: string,
  profiles: [{
    id: string,
    name: string,
    avatar: string,
    isKid: boolean,
    myList: [number], // TMDB IDs
    continueWatching: [{
      movieId: number,
      progress: number,
      lastWatched: Date
    }]
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Content Cache Collection (Optional):
```javascript
{
  _id: ObjectId,
  tmdbId: number,
  type: string, // 'movie' or 'tv'
  data: Object, // Cached TMDB data
  cachedAt: Date,
  expiresAt: Date
}
```

## Implementation Priority:
1. **TMDB API Integration** - Replace mock movies with real data
2. **User Authentication** - Firebase setup and user management  
3. **User Data APIs** - My List, profiles, continue watching
4. **Frontend Integration** - Remove mocks, add API calls
5. **YouTube Embed Enhancement** - Better video player integration

## Testing Requirements:
- Test all TMDB API endpoints
- Test Firebase authentication flow
- Test user data persistence
- Test frontend-backend integration
- Test video playback functionality