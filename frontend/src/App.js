import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import SearchPage from './pages/SearchPage';
import MovieDetailPage from './pages/MovieDetailPage';
import WatchPage from './pages/WatchPage';
import ProfilesPage from './pages/ProfilesPage';
import MyListPage from './pages/MyListPage';
import AccountPage from './pages/AccountPage';
import { Toaster } from './components/ui/toaster';

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/profiles" element={<ProfilesPage />} />
            <Route path="/browse/:type" element={<BrowsePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/title/:id" element={<MovieDetailPage />} />
            <Route path="/watch/:id" element={<WatchPage />} />
            <Route path="/my-list" element={<MyListPage />} />
            <Route path="/account" element={<AccountPage />} />
          </Routes>
          <Toaster />
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;