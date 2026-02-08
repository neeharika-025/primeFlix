import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  const [showTrailer, setShowTrailer] = useState(false);

  return (
    <Link to={`/movies/${movie.id}`} className="movie-card" testid="movieItem">
      <div
        className="movie-card-inner"
        onMouseEnter={() => setShowTrailer(true)}
        onMouseLeave={() => setShowTrailer(false)}
      >
        <img
          src={movie.poster_path}
          alt={movie.title}
          className="movie-poster"
        />
        {showTrailer && (
          <div className="trailer-overlay">
            <button className="trailer-play-button" aria-label="Play trailer">
              <FaPlay className="play-icon" />
              <span className="trailer-text">Watch Now</span>
            </button>
          </div>
        )}
        <div className="movie-overlay">
          <h3 className="movie-title">{movie.title}</h3>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
