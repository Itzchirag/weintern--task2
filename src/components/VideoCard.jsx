import { useState, useEffect } from "react";
import { Storage } from "../utils/localStorage";
import "./VideoCard.css";

function VideoCard({ video }) {
  const [showMenu, setShowMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isInWatchLater, setIsInWatchLater] = useState(false);

  useEffect(() => {
    setIsLiked(Storage.isLiked(video.id));
    setIsInWatchLater(Storage.isInWatchLater(video.id));
  }, [video.id]);

  const copyToClipboard = (e) => {
    e.stopPropagation();
    const videoUrl = `https://streamtube.com/watch?v=${video.id}`;
    navigator.clipboard.writeText(videoUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
    setShowMenu(false);
  };

  const toggleLike = (e) => {
    e.stopPropagation();
    const newLikeState = Storage.toggleLike(video.id);
    setIsLiked(newLikeState);
    setShowMenu(false);
  };

  const toggleWatchLater = (e) => {
    e.stopPropagation();
    const newState = Storage.toggleWatchLater(video.id);
    setIsInWatchLater(newState);
    setShowMenu(false);
  };

  const handleCardClick = () => {
    Storage.addToWatchHistory(video.id);
    // Video opens in new tab (you can customize this behavior)
    // For now, just track the view
  };

  return (
    <div className="video-card" onClick={handleCardClick}>
      <div className="thumbnail-container">
        <img src={video.thumbnail} alt={video.title} />
        <div className="duration-badge">{video.duration}</div>
        {isLiked && <div className="liked-badge">❤️</div>}
        <div className="video-menu-container">
          <button
            className="menu-button"
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            aria-label="More options"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,16.5c0.83,0,1.5-0.67,1.5-1.5s-0.67-1.5-1.5-1.5S10.5,14.17,10.5,15S11.17,16.5,12,16.5z M12,10.5c0.83,0,1.5-0.67,1.5-1.5S12.83,7.5,12,7.5S10.5,8.17,10.5,9S11.17,10.5,12,10.5z M12,4.5c0.83,0,1.5-0.67,1.5-1.5S12.83,1.5,12,1.5S10.5,2.17,10.5,3S11.17,4.5,12,4.5z" />
            </svg>
          </button>
          {showMenu && (
            <div className="video-menu" onClick={(e) => e.stopPropagation()}>
              <button className="menu-item" onClick={copyToClipboard}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16,1H4C2.9,1,2,1.9,2,3v14h2V3h12V1z M19,5H8C6.9,5,6,5.9,6,7v12c0,1.1,0.9,2,2,2h11c1.1,0,2-0.9,2-2V7C21,5.9,20.1,5,19,5z M19,19H8V7h11V19z" />
                </svg>
                {copied ? "Copied!" : "Copy link"}
              </button>
              <button className="menu-item" onClick={toggleWatchLater}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" />
                </svg>
                {isInWatchLater ? "Remove from Watch later" : "Save to Watch later"}
              </button>
              <button className="menu-item" onClick={toggleLike}>
                <svg viewBox="0 0 24 24" fill={isLiked ? "#ff0000" : "currentColor"}>
                  <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z" />
                </svg>
                {isLiked ? "Remove from Liked videos" : "Save to Liked videos"}
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="video-info">
        <div className="channel-avatar">
          <img src={video.channelAvatar} alt={video.channel} />
        </div>
        <div className="video-details">
          <h3 className="video-title" title={video.title}>
            {video.title}
          </h3>
          <p className="channel-name">{video.channel}</p>
          <p className="video-stats">
            {video.views} • {video.timeAgo}
          </p>
        </div>
      </div>
    </div>
  );
}

export default VideoCard;
