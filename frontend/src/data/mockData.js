// Mock data for Netflix clone
export const mockMovies = [
  {
    id: 1,
    title: "Stranger Things",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    year: 2016,
    rating: "TV-14",
    duration: "8 Seasons",
    genre: ["Sci-Fi", "Horror", "Drama"],
    image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1478720568477-b0bcc36e1554?w=1920&h=1080&fit=crop",
    trailer: "https://www.youtube.com/watch?v=b9EkMc79ZSU",
    type: "series",
    featured: true
  },
  {
    id: 2,
    title: "The Crown",
    description: "This drama follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
    year: 2016,
    rating: "TV-MA",
    duration: "6 Seasons",
    genre: ["Drama", "History"],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=750&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=1920&h=1080&fit=crop",
    trailer: "https://www.youtube.com/watch?v=JWtnJjn6ng0",
    type: "series"
  },
  {
    id: 3,
    title: "Black Mirror",
    description: "An anthology series exploring a twisted, high-tech multiverse where humanity's greatest innovations and darkest instincts collide.",
    year: 2011,
    rating: "TV-MA",
    duration: "6 Seasons",
    genre: ["Sci-Fi", "Thriller", "Drama"],
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&h=750&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1920&h=1080&fit=crop",
    trailer: "https://www.youtube.com/watch?v=jROLrhQkK78",
    type: "series"
  },
  {
    id: 4,
    title: "The Witcher",
    description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
    year: 2019,
    rating: "TV-MA",
    duration: "3 Seasons",
    genre: ["Fantasy", "Adventure", "Drama"],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=750&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop",
    trailer: "https://www.youtube.com/watch?v=ndl1W4ltcmg",
    type: "series"
  },
  {
    id: 5,
    title: "Extraction",
    description: "A hardened mercenary's mission becomes a soul-searching race to survive when he's sent into Bangladesh to rescue a drug lord's kidnapped son.",
    year: 2020,
    rating: "R",
    duration: "1h 56m",
    genre: ["Action", "Thriller"],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=750&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop",
    trailer: "https://www.youtube.com/watch?v=L6P3nI6VnlY",
    type: "movie"
  },
  {
    id: 6,
    title: "Bird Box",
    description: "Five years after an ominous unseen presence drives most of society to suicide, a mother and her two children make a desperate bid to reach safety.",
    year: 2018,
    rating: "R",
    duration: "2h 4m",
    genre: ["Horror", "Thriller", "Drama"],
    image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1920&h=1080&fit=crop",
    trailer: "https://www.youtube.com/watch?v=o2AsIXSh2xo",
    type: "movie"
  }
];

export const categories = [
  {
    id: 1,
    title: "Netflix Originals",
    movies: mockMovies.filter(movie => [1, 2, 3, 4].includes(movie.id))
  },
  {
    id: 2,
    title: "Trending Now",
    movies: mockMovies.filter(movie => [1, 5, 6, 2].includes(movie.id))
  },
  {
    id: 3,
    title: "Action & Adventure",
    movies: mockMovies.filter(movie => movie.genre.includes("Action") || movie.genre.includes("Adventure"))
  },
  {
    id: 4,
    title: "Sci-Fi & Fantasy",
    movies: mockMovies.filter(movie => movie.genre.includes("Sci-Fi") || movie.genre.includes("Fantasy"))
  },
  {
    id: 5,
    title: "Horror Movies",
    movies: mockMovies.filter(movie => movie.genre.includes("Horror"))
  },
  {
    id: 6,
    title: "Drama Series",
    movies: mockMovies.filter(movie => movie.type === "series" && movie.genre.includes("Drama"))
  }
];

export const profiles = [
  {
    id: 1,
    name: "John",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    isKid: false
  },
  {
    id: 2,
    name: "Sarah",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b25e5a4a?w=150&h=150&fit=crop&crop=face",
    isKid: false
  },
  {
    id: 3,
    name: "Kids",
    avatar: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=150&h=150&fit=crop&crop=face",
    isKid: true
  }
];

// Mock user data
export const mockUser = {
  id: 1,
  email: "user@netflix.com",
  currentProfile: profiles[0],
  myList: [1, 3, 5], // movie IDs in user's list
  continueWatching: [
    { movieId: 1, progress: 45 },
    { movieId: 2, progress: 23 },
    { movieId: 4, progress: 67 }
  ]
};