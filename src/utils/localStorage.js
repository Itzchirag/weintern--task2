// Frontend-only storage utilities using localStorage

export const Storage = {
  // Watch History
  getWatchHistory: () => {
    const history = localStorage.getItem('watchHistory');
    return history ? JSON.parse(history) : [];
  },

  addToWatchHistory: (videoId) => {
    const history = Storage.getWatchHistory();
    const newHistory = [videoId, ...history.filter(id => id !== videoId)].slice(0, 50); // Keep last 50
    localStorage.setItem('watchHistory', JSON.stringify(newHistory));
  },

  clearWatchHistory: () => {
    localStorage.removeItem('watchHistory');
  },

  // Liked Videos
  getLikedVideos: () => {
    const liked = localStorage.getItem('likedVideos');
    return liked ? JSON.parse(liked) : [];
  },

  toggleLike: (videoId) => {
    const liked = Storage.getLikedVideos();
    const isLiked = liked.includes(videoId);
    if (isLiked) {
      localStorage.setItem('likedVideos', JSON.stringify(liked.filter(id => id !== videoId)));
      return false;
    } else {
      localStorage.setItem('likedVideos', JSON.stringify([...liked, videoId]));
      return true;
    }
  },

  isLiked: (videoId) => {
    const liked = Storage.getLikedVideos();
    return liked.includes(videoId);
  },

  // Watch Later
  getWatchLater: () => {
    const watchLater = localStorage.getItem('watchLater');
    return watchLater ? JSON.parse(watchLater) : [];
  },

  toggleWatchLater: (videoId) => {
    const watchLater = Storage.getWatchLater();
    const isInList = watchLater.includes(videoId);
    if (isInList) {
      localStorage.setItem('watchLater', JSON.stringify(watchLater.filter(id => id !== videoId)));
      return false;
    } else {
      localStorage.setItem('watchLater', JSON.stringify([...watchLater, videoId]));
      return true;
    }
  },

  isInWatchLater: (videoId) => {
    const watchLater = Storage.getWatchLater();
    return watchLater.includes(videoId);
  },

  // Search History
  getSearchHistory: () => {
    const history = localStorage.getItem('searchHistory');
    return history ? JSON.parse(history) : [];
  },

  addToSearchHistory: (query) => {
    if (!query.trim()) return;
    const history = Storage.getSearchHistory();
    const newHistory = [query, ...history.filter(q => q !== query)].slice(0, 10);
    localStorage.setItem('searchHistory', JSON.stringify(newHistory));
  },

  clearSearchHistory: () => {
    localStorage.removeItem('searchHistory');
  }
};

