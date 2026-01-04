import { useState, useEffect } from "react";
import { Storage } from "../utils/localStorage";
import "./Sidebar.css";

function Sidebar() {
  const [activeItem, setActiveItem] = useState("Home");
  const [likedCount, setLikedCount] = useState(0);
  const [watchLaterCount, setWatchLaterCount] = useState(0);
  const [historyCount, setHistoryCount] = useState(0);

  useEffect(() => {
    const updateCounts = () => {
      setLikedCount(Storage.getLikedVideos().length);
      setWatchLaterCount(Storage.getWatchLater().length);
      setHistoryCount(Storage.getWatchHistory().length);
    };

    updateCounts();
    // Update counts when storage changes
    const interval = setInterval(updateCounts, 500);
    return () => clearInterval(interval);
  }, []);

  const handleItemClick = (id) => {
    setActiveItem(id);
    // Dispatch custom event to filter videos
    window.dispatchEvent(new CustomEvent('filterVideos', { detail: id }));
  };

  const menuItems = [
    { id: "Home", icon: "M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z", label: "Home" },
    { id: "Shorts", icon: "M10,14.66V9.33L15,12L10,14.66M22,8V16A2,2 0 0,1 20,18H4A2,2 0 0,1 2,16V8A2,2 0 0,1 4,6H20A2,2 0 0,1 22,8Z", label: "Shorts" },
    { id: "Subscriptions", icon: "M20,7L12,3L4,7V11C4,15.55 7.16,19.74 12,20.85C16.84,19.74 20,15.55 20,11V7M12,19.5C8.24,19.5 5.5,16.76 5.5,13C5.5,9.24 8.24,6.5 12,6.5C15.76,6.5 18.5,9.24 18.5,13C18.5,16.76 15.76,19.5 12,19.5M12,8.5A4.5,4.5 0 0,0 7.5,13A4.5,4.5 0 0,0 12,17.5A4.5,4.5 0 0,0 16.5,13A4.5,4.5 0 0,0 12,8.5Z", label: "Subscriptions" },
    { id: "Library", icon: "M4,6H2V20A2,2 0 0,0 4,22H18V20H4V6M20,2H8A2,2 0 0,0 6,4V16A2,2 0 0,0 8,18H20A2,2 0 0,0 22,16V4A2,2 0 0,0 20,2M20,16H8V4H20V16Z", label: "Library" },
    { id: "History", icon: "M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3M12,8V13L16.28,15.54L17,14.33L13.5,12.25V8H12Z", label: "History", badge: historyCount },
    { id: "Your Videos", icon: "M17,10.5V7A1,1 0 0,0 16,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16A1,1 0 0,0 17,17V13.5L21,17.5V6.5L17,10.5Z", label: "Your videos" },
    { id: "Watch Later", icon: "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", label: "Watch later", badge: watchLaterCount },
    { id: "Liked Videos", icon: "M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z", label: "Liked videos", badge: likedCount },
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`sidebar-item ${activeItem === item.id ? "active" : ""}`}
            onClick={() => handleItemClick(item.id)}
          >
            <div className="sidebar-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d={item.icon} />
              </svg>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="sidebar-badge">{item.badge}</span>
              )}
            </div>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
      <div className="sidebar-divider"></div>
      <div className="sidebar-section">
        <h3 className="sidebar-title">Explore</h3>
        <div className="sidebar-item" onClick={() => handleItemClick("Trending")}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" />
          </svg>
          <span>Trending</span>
        </div>
        <div className="sidebar-item" onClick={() => handleItemClick("Music")}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M15,3H9V9H15V3M19,10V7H17V10H19M20,13A2,2 0 0,1 18,11H16V14A2,2 0 0,1 14,16H10A2,2 0 0,1 8,14V11H6A2,2 0 0,1 4,13V20A2,2 0 0,1 6,22H18A2,2 0 0,1 20,20V13Z" />
          </svg>
          <span>Music</span>
        </div>
        <div className="sidebar-item" onClick={() => handleItemClick("Gaming")}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M21,6V8H3V6H21M7,10V12H5V10H7M19,10V12H9V10H19M3,14V16H5V14H3M21,14V16H7V14H21M11,18V20H9V18H11M21,18V20H13V18H21Z" />
          </svg>
          <span>Gaming</span>
        </div>
        <div className="sidebar-item" onClick={() => handleItemClick("Sports")}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z" />
          </svg>
          <span>Sports</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
