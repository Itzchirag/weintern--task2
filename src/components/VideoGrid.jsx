import { useState, useEffect } from "react";
import VideoCard from "./VideoCard";
import { videos } from "../data/videos";
import { Storage } from "../utils/localStorage";
import "./VideoGrid.css";

function VideoGrid() {
  const [filteredVideos, setFilteredVideos] = useState(videos);
  const [activeFilter, setActiveFilter] = useState("Home");

  useEffect(() => {
    const handleSearch = (event) => {
      const query = event.detail.toLowerCase();
      setActiveFilter("Search");
      
      if (!query.trim()) {
        setFilteredVideos(videos);
        return;
      }

      const filtered = videos.filter(
        (video) =>
          video.title.toLowerCase().includes(query) ||
          video.channel.toLowerCase().includes(query)
      );
      setFilteredVideos(filtered);
    };

    const handleFilter = (event) => {
      const filter = event.detail;
      setActiveFilter(filter);

      switch (filter) {
        case "Liked Videos":
          const likedIds = Storage.getLikedVideos();
          setFilteredVideos(videos.filter(v => likedIds.includes(v.id)));
          break;
        case "Watch Later":
          const watchLaterIds = Storage.getWatchLater();
          setFilteredVideos(videos.filter(v => watchLaterIds.includes(v.id)));
          break;
        case "History":
          const historyIds = Storage.getWatchHistory();
          setFilteredVideos(videos.filter(v => historyIds.includes(v.id)));
          break;
        case "Home":
        default:
          setFilteredVideos(videos);
          break;
      }
    };

    window.addEventListener("searchVideos", handleSearch);
    window.addEventListener("filterVideos", handleFilter);
    
    return () => {
      window.removeEventListener("searchVideos", handleSearch);
      window.removeEventListener("filterVideos", handleFilter);
    };
  }, []);

  return (
    <div className="video-grid">
      {filteredVideos.length > 0 ? (
        <>
          {activeFilter !== "Home" && activeFilter !== "Search" && (
            <div className="filter-header">
              <h2>{activeFilter}</h2>
              <span>{filteredVideos.length} video{filteredVideos.length !== 1 ? 's' : ''}</span>
            </div>
          )}
          <div className="videos-container">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </>
      ) : (
        <div className="no-results">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5,14L20.5,19L19,20.5L14,15.5C12.62,16.81 10.78,17.5 8.75,17.5C4.2,17.5 0.5,13.8 0.5,9.25C0.5,4.7 4.2,1 8.75,1C13.3,1 17,4.7 17,9.25C17,11.28 16.31,13.12 15,14.5M8.75,3.5A5.75,5.75 0 0,0 3,9.25A5.75,5.75 0 0,0 8.75,15A5.75,5.75 0 0,0 14.5,9.25A5.75,5.75 0 0,0 8.75,3.5Z" />
          </svg>
          <h3>No videos found</h3>
          <p>
            {activeFilter === "Liked Videos" && "You haven't liked any videos yet"}
            {activeFilter === "Watch Later" && "Your watch later list is empty"}
            {activeFilter === "History" && "You haven't watched any videos yet"}
            {activeFilter === "Search" && "Try adjusting your search terms"}
          </p>
        </div>
      )}
    </div>
  );
}

export default VideoGrid;
