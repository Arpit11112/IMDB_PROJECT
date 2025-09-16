import React, { useEffect, useState } from 'react';
import './TopRated.css';

function TopRated() {
  const apiUrl = "https://api.imdbapi.dev/titles?sort=rating.desc"; // Sorted by rating descending
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(apiUrl)
      .then(res => res.json())
      .then(res => setData(res));
  }, []);

  return (
    <>
      <div className="heading">🌟 Top Rated</div>
      <div className="row">
        {data.titles?.map((d, i) => (
          <div className="card" key={i}>
            <div className="content">
              {/* Front */}
              <div className="front">
                <img
                  className="img"
                  src={d.primaryImage?.url || 'https://via.placeholder.com/300x450?text=No+Image'}
                  alt={d.primaryTitle}
                />
                <div className="front-content">
                  <div className="badge">⭐ {d.rating?.averageRating || 'N/A'}</div>
                  <div className="title">
                    <p>{d.primaryTitle}</p>
                  </div>
                  <div className="card-footer">IMDb ID: {d.id}</div>
                </div>
              </div>

              {/* Back */}
              <div className="back">
                <div className="circle" id="bottom"></div>
                <div className="circle" id="right"></div>
                <div className="back-content">
                  <h3>{d.primaryTitle}</h3>
                  <div className="description">
                    <ul>
                      {d.genres?.map((g, index) => (
                        <li key={index}>{g}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default TopRated;
