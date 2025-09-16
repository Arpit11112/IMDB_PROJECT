import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import './Carousel.css';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

function Carousel() {
  const apiUrl = "https://api.imdbapi.dev/titles";
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(apiUrl)
      .then(res => res.json())
      .then(res => setData(res))
      .catch(err => console.error(err));
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  const moviesToShow = data.titles?.slice(0, 10) || [];

  return (
    <main className="carousel-page">
      <header className="carousel-header">
        <h1>IMDb Trending Movies</h1>
      </header>

      <section className="carousel-section">
        <Slider {...settings} className="carousel-slider">
          {moviesToShow.map(movie => (
            <article key={movie.id} className="movie-card">
              <div className="poster-wrapper">
                <img
                  src={movie.primaryImage?.url || 'https://via.placeholder.com/300x450?text=No+Image'}
                  alt={movie.primaryTitle}
                  className="poster-image"
                />
              </div>
              <div className="movie-info">
                <h2 className="movie-title">{movie.primaryTitle}</h2>
                <p className="movie-year">{movie.releaseYear || 'N/A'}</p>
                <p className="movie-genres">{movie.genres?.join(', ') || 'Unknown Genre'}</p>
              </div>
            </article>
          ))}
        </Slider>
      </section>
    </main>
  );
}

export default Carousel;