import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Bell, ChevronDown } from 'lucide-react';
import { profiles } from '../data/mockData';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setShowSearch(false);
      setSearchQuery('');
    }
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'TV Shows', path: '/browse/tv' },
    { name: 'Movies', path: '/browse/movies' },
    { name: 'New & Popular', path: '/browse/new' },
    { name: 'My List', path: '/my-list' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/90 backdrop-blur-sm' : 'bg-gradient-to-b from-black/70 to-transparent'
    }`}>
      <div className="flex items-center justify-between px-4 md:px-16 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-8">
          <Link to="/" className="text-red-600 text-2xl font-bold">
            NETFLIX
          </Link>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm transition-colors duration-200 hover:text-gray-300 ${
                  location.pathname === item.path ? 'text-white font-medium' : 'text-gray-300'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            {showSearch ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search titles..."
                  className="bg-black/70 border border-white/20 text-white px-4 py-2 pr-10 rounded-sm text-sm focus:outline-none focus:border-white/50 w-64"
                  autoFocus
                  onBlur={() => {
                    setTimeout(() => setShowSearch(false), 200);
                  }}
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              </form>
            ) : (
              <button
                onClick={() => setShowSearch(true)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <Search className="w-5 h-5 text-white" />
              </button>
            )}
          </div>

          {/* Notifications */}
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Bell className="w-5 h-5 text-white" />
          </button>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-2 hover:bg-white/10 rounded-sm p-1 transition-colors"
            >
              <img
                src={profiles[0].avatar}
                alt="Profile"
                className="w-8 h-8 rounded"
              />
              <ChevronDown className={`w-4 h-4 text-white transition-transform ${
                showProfileMenu ? 'rotate-180' : ''
              }`} />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-black/90 backdrop-blur-sm border border-white/20 rounded-sm py-2">
                <div className="px-4 py-2 border-b border-white/20">
                  <div className="text-white text-sm font-medium">Profiles</div>
                </div>
                {profiles.map((profile) => (
                  <Link
                    key={profile.id}
                    to="/profiles"
                    className="flex items-center space-x-3 px-4 py-2 hover:bg-white/10 transition-colors"
                  >
                    <img src={profile.avatar} alt={profile.name} className="w-6 h-6 rounded" />
                    <span className="text-white text-sm">{profile.name}</span>
                  </Link>
                ))}
                <div className="border-t border-white/20 mt-2 pt-2">
                  <Link to="/account" className="block px-4 py-2 text-white text-sm hover:bg-white/10 transition-colors">
                    Account
                  </Link>
                  <button className="block w-full text-left px-4 py-2 text-white text-sm hover:bg-white/10 transition-colors">
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;