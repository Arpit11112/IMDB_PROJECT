import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { Link, useNavigate } from 'react-router-dom';
import ImdbMenu from './ImdbMenu';

function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
      closeMenu(); // optional: close menu after search
    }
  };

  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Prevent background scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <Link className="navbar-brand" to="/">🎬 IMDb Explorer</Link>

          <div className="navbar-links">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/Popular">Popular</Link>
            <Link className="nav-link" to="/TopRated">Top Rated</Link>
            <Link className="nav-link" to="/ImdbPro">IMDb Pro</Link>
          </div>
        </div>

        <div className="navbar-right">
          <form className="search-form" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Search movies, shows..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search"
            />
            <button type="submit" aria-label="Submit search">🔍</button>
          </form>

          <button
            className="menu-toggle-btn"
            onClick={toggleMenu}
            aria-label="Toggle IMDb Menu"
          >
            ☰ Menu
          </button>
        </div>
      </nav>

      {/* Backdrop */}
      {menuOpen && <div className="backdrop" onClick={closeMenu} />}

      {/* IMDb Menu Overlay */}
      <ImdbMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}

export default Navbar;
