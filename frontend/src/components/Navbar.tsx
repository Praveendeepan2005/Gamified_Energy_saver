import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { family, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            🌿 Energy Saver
          </Link>

          <div className="navbar-menu">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="navbar-link">Dashboard</Link>
                <Link to="/leaderboard" className="navbar-link">Leaderboard</Link>
                <Link to="/challenges" className="navbar-link">Challenges</Link>
                <div className="navbar-user">
                  <Link to="/profile" className="navbar-family">{family?.family_name}</Link>
                  <button onClick={handleLogout} className="btn-logout">
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="navbar-link" style={{ fontWeight: 600 }}>Login</Link>
                <Link to="/register" className="btn-logout" style={{ textDecoration: 'none' }}>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
