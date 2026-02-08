import React, { useState, useEffect } from "react";
import { ThreeCircles } from "react-loader-spinner";
import { Link } from "react-router-dom";
import { FaTimes } from "react-icons/fa";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import "./WatchLater.css";

const WatchLater = () => {
  const [watchLater, setWatchLater] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadWatchLater();
  }, []);

  const loadWatchLater = () => {
    setIsLoading(true);
    const storedWatchLater = localStorage.getItem("watchLater");
    if (storedWatchLater) {
      setWatchLater(JSON.parse(storedWatchLater));
    }
    setIsLoading(false);
  };

  const handleRemove = (movieId) => {
    const updatedWatchLater = watchLater.filter(
      (movie) => movie.id !== movieId,
    );
    setWatchLater(updatedWatchLater);
    localStorage.setItem("watchLater", JSON.stringify(updatedWatchLater));
  };

  const renderLoader = () => (
    <div className="loader-container" testid="loader">
      <ThreeCircles
        height="60"
        width="60"
        color="#d81f26"
        ariaLabel="circles-loading"
      />
    </div>
  );

  const renderEmptyView = () => (
    <div className="empty-view">
      <img
        src="https://res.cloudinary.com/dxn7nethc/image/upload/v1770373747/Group_7394_smygbz.png"
        alt="no watch later"
        className="empty-image"
      />
      <p className="empty-text">No movies in watch later</p>
      <p className="empty-description">
        Add movies to watch later to see them here
      </p>
    </div>
  );

  const renderWatchLater = () => {
    if (watchLater.length === 0) {
      return renderEmptyView();
    }

    return (
      <div className="movies-grid">
        {watchLater.map((movie) => (
          <div key={movie.id} className="movie-card-wrapper">
            <Link
              to={`/movies/${movie.id}`}
              className="movie-card"
              testid="movieItem"
            >
              <div className="movie-card-inner">
                <img
                  src={movie.poster_path}
                  alt={movie.title}
                  className="movie-poster"
                />
                <div className="movie-overlay">
                  <h3 className="movie-title">{movie.title}</h3>
                </div>
              </div>
            </Link>
            <button
              className="remove-button"
              onClick={() => handleRemove(movie.id)}
              aria-label="Remove from watch later"
            >
              <FaTimes className="remove-icon" />
              Remove
            </button>
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <Header />
      <div className="watch-later-container">
        <div className="watch-later-content">
          <h1 className="watch-later-title">Watch Later</h1>
          {isLoading ? renderLoader() : renderWatchLater()}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default WatchLater;
