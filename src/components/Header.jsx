import { useState, useEffect, useRef } from "react";
import { Storage } from "../utils/localStorage";
import "./Header.css";

function Header({ onLoginClick, user, onLogout }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const searchRef = useRef(null);

  useEffect(() => {
    const history = Storage.getSearchHistory();
    setSearchSuggestions(history);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      Storage.addToSearchHistory(searchQuery);
      setShowSearchSuggestions(false);
      // Filter videos locally (frontend-only)
      window.dispatchEvent(new CustomEvent('searchVideos', { detail: searchQuery }));
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    Storage.addToSearchHistory(suggestion);
    setShowSearchSuggestions(false);
    window.dispatchEvent(new CustomEvent('searchVideos', { detail: suggestion }));
  };

  const clearSearchHistory = () => {
    Storage.clearSearchHistory();
    setSearchSuggestions([]);
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-button" aria-label="Menu">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z" />
          </svg>
        </button>
        <div className="logo-container">
          <div className="logo-icon-wrapper">
            <svg className="logo-icon" viewBox="0 0 200 60" fill="none">
              <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{stopColor:"#6366f1", stopOpacity:1}} />
                  <stop offset="50%" style={{stopColor:"#8b5cf6", stopOpacity:1}} />
                  <stop offset="100%" style={{stopColor:"#ec4899", stopOpacity:1}} />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              {/* Play icon */}
              <circle cx="30" cy="30" r="25" fill="url(#logoGradient)" filter="url(#glow)"/>
              <path d="M22 18L22 42L38 30Z" fill="white"/>
              {/* STREAM text */}
              <text x="65" y="35" fontSize="28" fontWeight="700" fill="url(#logoGradient)" filter="url(#glow)" fontFamily="Arial, sans-serif">STREAM</text>
              {/* TUBE text */}
              <text x="65" y="50" fontSize="28" fontWeight="700" fill="url(#logoGradient)" filter="url(#glow)" fontFamily="Arial, sans-serif">TUBE</text>
            </svg>
          </div>
          <span className="logo-text">STREAMTUBE</span>
        </div>
      </div>
      
      <div className="search-wrapper" ref={searchRef}>
        <form className="search-container" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchSuggestions(true);
            }}
            onFocus={() => setShowSearchSuggestions(true)}
          />
          <button type="submit" className="search-button" aria-label="Search">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.5,14L20.5,19L19,20.5L14,15.5C12.62,16.81 10.78,17.5 8.75,17.5C4.2,17.5 0.5,13.8 0.5,9.25C0.5,4.7 4.2,1 8.75,1C13.3,1 17,4.7 17,9.25C17,11.28 16.31,13.12 15,14.5M8.75,3.5A5.75,5.75 0 0,0 3,9.25A5.75,5.75 0 0,0 8.75,15A5.75,5.75 0 0,0 14.5,9.25A5.75,5.75 0 0,0 8.75,3.5Z" />
            </svg>
          </button>
        </form>
        {showSearchSuggestions && searchSuggestions.length > 0 && (
          <div className="search-suggestions">
            <div className="suggestions-header">
              <span>Recent searches</span>
              <button onClick={clearSearchHistory} className="clear-button">
                Clear
              </button>
            </div>
            {searchSuggestions.map((suggestion, index) => (
              <div
                key={index}
                className="suggestion-item"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.5,14L20.5,19L19,20.5L14,15.5C12.62,16.81 10.78,17.5 8.75,17.5C4.2,17.5 0.5,13.8 0.5,9.25C0.5,4.7 4.2,1 8.75,1C13.3,1 17,4.7 17,9.25C17,11.28 16.31,13.12 15,14.5M8.75,3.5A5.75,5.75 0 0,0 3,9.25A5.75,5.75 0 0,0 8.75,15A5.75,5.75 0 0,0 14.5,9.25A5.75,5.75 0 0,0 8.75,3.5Z" />
                </svg>
                <span>{suggestion}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="header-right">
        <button className="icon-button" aria-label="Create">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M14,13H18V11H14M6,13H10V11H6M16,6V18A2,2 0 0,1 14,20H6A2,2 0 0,1 4,18V6A2,2 0 0,1 6,4H14A2,2 0 0,1 16,6Z" />
          </svg>
        </button>
        <button className="icon-button" aria-label="Notifications">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 10,21" />
          </svg>
        </button>
        {user ? (
          <div className="user-menu">
            <button className="profile-button" aria-label="Account">
              <span>{user.name ? user.name.charAt(0).toUpperCase() : "U"}</span>
            </button>
            <div className="user-dropdown">
              <div className="user-info">
                <p className="user-name">{user.name || "User"}</p>
                <p className="user-email">{user.email}</p>
              </div>
              <button className="logout-button" onClick={onLogout}>
                Logout
              </button>
            </div>
          </div>
        ) : (
          <button className="login-button" onClick={onLoginClick}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" />
            </svg>
            <span>Sign In</span>
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
