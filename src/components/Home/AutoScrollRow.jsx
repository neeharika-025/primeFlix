import React from "react";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import "./AutoScrollRow.css";

const AutoScrollRow = ({ movies }) => {
  // Duplicate the movies array to create seamless infinite loop
  const duplicatedMovies = [...movies, ...movies];

  return (
    <div className="auto-scroll-container">
      <h2 className="auto-scroll-title">Trending Worldwide</h2>
      <div className="auto-scroll-wrapper">
        <div className="auto-scroll-track">
          {duplicatedMovies.map((movie, index) => (
            <Link
              to={`/movies/${movie.id}`}
              key={`${movie.id}-${index}`}
              className="auto-scroll-card"
            >
              <img
                src={movie.posterPath || movie.backdrop_path}
                alt={movie.title}
                className="auto-scroll-poster"
              />
              <div className="auto-scroll-overlay">
                <p className="auto-scroll-movie-title">{movie.title}</p>
                <span className="watch-trailer-btn">
                  <FaPlay />
                  <span>Watch Trailer</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AutoScrollRow;
