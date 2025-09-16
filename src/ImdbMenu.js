import React from 'react';
import './ImdbMenu.css';

function ImdbMenu({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="imdb-menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="IMDb menu"
    >
      <div className="imdb-menu-content">
        <div className="menu-header">
          <img src="/path-to-imdb-logo.png" alt="IMDb" className="imdb-logo" />
          <button className="close-btn" onClick={onClose} aria-label="Close menu">×</button>
        </div>

        <div className="menu-columns">
          <div className="menu-column">
            <h3><span role="img" aria-label="film">🎞️</span> Movies</h3>
            <ul>
              <li>Release calendar</li>
              <li>Top 250 movies</li>
              <li>Most popular movies</li>
              <li>Browse movies by genre</li>
              <li>Top box office</li>
              <li>Showtimes & tickets</li>
              <li>Movie news</li>
              <li>India movie spotlight</li>
            </ul>
          </div>
          <div className="menu-column">
            <h3><span role="img" aria-label="tv">📺</span> TV shows</h3>
            <ul>
              <li>What's on TV & streaming</li>
              <li>Top 250 TV shows</li>
              <li>Most popular TV shows</li>
              <li>Browse TV shows by genre</li>
              <li>TV news</li>
            </ul>

            <h3><span role="img" aria-label="watch">▶️</span> Watch</h3>
            <ul>
              <li>What to watch</li>
              <li>Latest trailers</li>
              <li>IMDb Originals</li>
              <li>IMDb Picks</li>
              <li>IMDb Spotlight</li>
              <li>Family entertainment guide</li>
              <li>IMDb Podcasts</li>
            </ul>
          </div>
          <div className="menu-column">
            <h3><span role="img" aria-label="star">⭐</span> Awards & events</h3>
            <ul>
              <li>Oscars</li>
              <li>Emmys</li>
              <li>Toronto Int'l Film Festival</li>
              <li>IMDb Stars to Watch</li>
              <li>STARmeter Awards</li>
              <li>Awards Central</li>
              <li>Festival Central</li>
              <li>All events</li>
            </ul>

            <h3><span role="img" aria-label="community">🌐</span> Community</h3>
            <ul>
              <li>Help center</li>
              <li>Contributor zone</li>
              <li>Polls</li>
              <li>Community Standards</li>
              <li>IMDbPro</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImdbMenu;