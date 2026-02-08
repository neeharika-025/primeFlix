import React, { useState, useEffect } from "react";
import { ThreeCircles } from "react-loader-spinner";
import { Link } from "react-router-dom";
import { FaTimes } from "react-icons/fa";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import "./Favourites.css";

const Favourites = () => {
  const [favourites, setFavourites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadFavourites();
  }, []);

  const loadFavourites = () => {
    setIsLoading(true);
    const storedFavourites = localStorage.getItem("favourites");
    if (storedFavourites) {
      setFavourites(JSON.parse(storedFavourites));
    }
    setIsLoading(false);
  };

  const handleRemove = (movieId) => {
    const updatedFavourites = favourites.filter(
      (movie) => movie.id !== movieId,
    );
    setFavourites(updatedFavourites);
    localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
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
        alt="no favourites"
        className="empty-image"
      />
      <p className="empty-text">No favourites added yet</p>
      <p className="empty-description">
        Start adding movies to your favourites to see them here
      </p>
    </div>
  );

  const renderFavourites = () => {
    if (favourites.length === 0) {
      return renderEmptyView();
    }

    return (
      <div className="movies-grid">
        {favourites.map((movie) => (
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
              aria-label="Remove from favourites"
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
      <div className="favourites-container">
        <div className="favourites-content">
          <h1 className="favourites-title">My Favourites</h1>
          {isLoading ? renderLoader() : renderFavourites()}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Favourites;
