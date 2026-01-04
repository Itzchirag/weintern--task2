import { useState, useEffect } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import VideoGrid from "./components/VideoGrid";
import Login from "./components/Login";
import "./App.css";

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // Generate rain drops
  const rainDrops = Array.from({ length: 20 }, (_, i) => (
    <div key={i} className="rain-drop"></div>
  ));

  // Generate lightning bolts
  const lightningBolts = Array.from({ length: 8 }, (_, i) => (
    <div key={i} className="lightning-bolt"></div>
  ));

  return (
    <>
      {/* Red Atmospheric Glow */}
      <div className="red-atmosphere"></div>
      
      {/* Red Fog/Mist */}
      <div className="red-fog"></div>
      
      {/* Rain Effects */}
      <div className="rain-container">
        {rainDrops}
      </div>
      
      {/* Enhanced Lightning Effects */}
      <div className="lightning">
        {lightningBolts}
      </div>
      
      <Header 
        onLoginClick={() => setIsLoginOpen(true)} 
        user={user} 
        onLogout={handleLogout}
      />
      <div className="main">
        <Sidebar />
        <VideoGrid />
      </div>
      <Login 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLogin={handleLogin}
      />
    </>
  );
}

export default App;
