import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import "./Top10MovieCard.css";

const Top10MovieCard = ({ movie, rank }) => {
  const [showTrailer, setShowTrailer] = useState(false);

  return (
    <Link
      to={`/movies/${movie.id}`}
      className="top10-movie-card"
      testid="movieItem"
    >
      <div
        className="top10-movie-card-inner"
        onMouseEnter={() => setShowTrailer(true)}
        onMouseLeave={() => setShowTrailer(false)}
      >
        <div className="rank-badge">
          <span className="rank-number">{rank}</span>
        </div>
        <img
          src={movie.poster_path}
          alt={movie.title}
          className="top10-movie-poster"
        />
        {movie.recently_added && (
          <div className="recently-added-badge">Recently added</div>
        )}
        {showTrailer && (
          <div className="top10-trailer-overlay">
            <button
              className="top10-trailer-play-button"
              aria-label="Play trailer"
            >
              <FaPlay className="play-icon" />
              <span className="trailer-text">Watch Now</span>
            </button>
          </div>
        )}
        <div className="top10-movie-overlay">
          <h3 className="top10-movie-title">{movie.title}</h3>
        </div>
      </div>
    </Link>
  );
};

export default Top10MovieCard;
