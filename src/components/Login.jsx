import { useState } from "react";
import "./Login.css";

function Login({ isOpen, onClose, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple login logic (frontend-only)
    if (isSignUp) {
      if (name && email && password) {
        localStorage.setItem("user", JSON.stringify({ name, email }));
        onLogin({ name, email });
        onClose();
        setEmail("");
        setPassword("");
        setName("");
      }
    } else {
      if (email && password) {
        const user = localStorage.getItem("user");
        if (user) {
          onLogin(JSON.parse(user));
          onClose();
          setEmail("");
          setPassword("");
        } else {
          // Create demo user
          const demoUser = { name: "User", email };
          localStorage.setItem("user", JSON.stringify(demoUser));
          onLogin(demoUser);
          onClose();
          setEmail("");
          setPassword("");
        }
      }
    }
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <button className="login-close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
          </svg>
        </button>
        
        <div className="login-header">
          <div className="login-logo">
            <svg viewBox="0 0 200 60" fill="none">
              <defs>
                <linearGradient id="loginLogoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{stopColor:"#6366f1", stopOpacity:1}} />
                  <stop offset="50%" style={{stopColor:"#8b5cf6", stopOpacity:1}} />
                  <stop offset="100%" style={{stopColor:"#ec4899", stopOpacity:1}} />
                </linearGradient>
                <filter id="loginGlow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <circle cx="30" cy="30" r="25" fill="url(#loginLogoGradient)" filter="url(#loginGlow)"/>
              <path d="M22 18L22 42L38 30Z" fill="white"/>
              <text x="65" y="35" fontSize="28" fontWeight="700" fill="url(#loginLogoGradient)" filter="url(#loginGlow)" fontFamily="Arial, sans-serif">STREAM</text>
              <text x="65" y="50" fontSize="28" fontWeight="700" fill="url(#loginLogoGradient)" filter="url(#loginGlow)" fontFamily="Arial, sans-serif">TUBE</text>
            </svg>
          </div>
          <h2>{isSignUp ? "Create Account" : "Welcome Back"}</h2>
          <p>{isSignUp ? "Sign up to continue" : "Sign in to your account"}</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </div>
          )}
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="login-submit">
            {isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>

        <div className="login-footer">
          <p>
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <button
              type="button"
              className="login-toggle"
              onClick={() => setIsSignUp(!isSignUp)}
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

