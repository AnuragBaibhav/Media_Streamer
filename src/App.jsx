import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './Pages/Home';
import Profile from './Pages/Profile';
import Watch from './Pages/Watch';
import Upload from './Pages/Upload';
import Trending from './Pages/Trending';

import Navbar from './Components/Navbar';
import Sidebar from './Components/Sidebar';
import SearchHistory from './Components/SearchHistory';
import WatchHistory from './Components/WatchHistory';

function SearchHistoryPage({ history, onDelete, onSelect }) {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-white">Search History</h2>
      <SearchHistory
        history={history}
        onDelete={onDelete}
        onSelect={onSelect}
      />
    </div>
  );
}

function WatchHistoryPage({ history, onDelete }) {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-white">Watch History</h2>
      <WatchHistory history={history} onDelete={onDelete} />
    </div>
  );
}

function App() {
  const [search, setSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('music');
  const [pageToken, setPageToken] = useState('');
  const [nextPageToken, setNextPageToken] = useState('');
  const [prevPageToken, setPrevPageToken] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [searchHistory, setSearchHistory] = useState(() => {
    const saved = localStorage.getItem('searchHistory');
    return saved ? JSON.parse(saved) : [];
  });

  const [watchHistory, setWatchHistory] = useState(() => {
    const saved = localStorage.getItem('watchHistory');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
  }, [searchHistory]);

  useEffect(() => {
    localStorage.setItem('watchHistory', JSON.stringify(watchHistory));
  }, [watchHistory]);

  const handleSearch = e => {
    e.preventDefault();
    setSearchQuery(search);
    setPageToken('');
    setCurrentPage(1);
    if (search && !searchHistory.includes(search)) {
      setSearchHistory([search, ...searchHistory]);
    }
  };

  const handlePageChange = (token, direction) => {
    setPageToken(token);
    setCurrentPage(prev => prev + direction);
  };

  const handleTokens = (next, prev) => {
    setNextPageToken(next || '');
    setPrevPageToken(prev || '');
  };

  const handleDeleteSearch = idx => {
    setSearchHistory(searchHistory.filter((_, i) => i !== idx));
  };

  const handleSelectSearch = item => {
    setSearch(item);
    setSearchQuery(item);
    setPageToken('');
    setCurrentPage(1);
  };

  const handleDeleteWatch = idx => {
    setWatchHistory(watchHistory.filter((_, i) => i !== idx));
  };

  const handleWatch = videoTitle => {
    if (videoTitle && !watchHistory.includes(videoTitle)) {
      setWatchHistory([videoTitle, ...watchHistory]);
    }
  };

  return (
    <div className="flex h-screen bg-black">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar search={search} setSearch={setSearch} onSearch={handleSearch} />

        {search && (
          <div className="relative w-full max-w-xl mx-auto">
            <SearchHistory
              history={searchHistory}
              onDelete={handleDeleteSearch}
              onSelect={handleSelectSearch}
            />
          </div>
        )}

        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  searchQuery={searchQuery}
                  pageToken={pageToken}
                  onTokens={handleTokens}
                  onPageChange={handlePageChange}
                  nextPageToken={nextPageToken}
                  prevPageToken={prevPageToken}
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                  onWatch={handleWatch}
                />
              }
            />
            <Route path="/watch" element={<Watch />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/trending" element={<Trending />} />
            <Route
              path="/search-history"
              element={
                <SearchHistoryPage
                  history={searchHistory}
                  onDelete={handleDeleteSearch}
                  onSelect={handleSelectSearch}
                />
              }
            />
            <Route
              path="/watch-history"
              element={
                <WatchHistoryPage
                  history={watchHistory}
                  onDelete={handleDeleteWatch}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
