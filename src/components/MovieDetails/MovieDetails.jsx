import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Cookies from "js-cookie";
import { format } from "date-fns";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { MdAdd, MdCheck, MdThumbUp, MdThumbDown } from "react-icons/md";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import LoaderComponent from "../LoaderComponent/LoaderComponent";
import MovieCard from "../MovieCard/MovieCard";
import "./MovieDetails.css";

const apiStatusConstants = {
  initial: "INITIAL",
  loading: "LOADING",
  success: "SUCCESS",
  failure: "FAILURE",
};

const MovieDetails = () => {
  const { id } = useParams();
  const [movieData, setMovieData] = useState(null);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [isFavourite, setIsFavourite] = useState(false);
  const [isWatchLater, setIsWatchLater] = useState(false);
  const [reaction, setReaction] = useState(null); // 'like' or 'dislike'

  useEffect(() => {
    fetchMovieDetails();
    checkFavouriteStatus();
    checkWatchLaterStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchMovieDetails = async () => {
    setApiStatus(apiStatusConstants.loading);
    const jwtToken = Cookies.get("jwt_token");

    try {
      const response = await fetch(
        `https://apis.ccbp.in/movies-app/movies/${id}`,
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        const formattedData = {
          id: data.movie_details.id,
          backdropPath: data.movie_details.backdrop_path,
          posterPath: data.movie_details.poster_path,
          title: data.movie_details.title,
          runtime: data.movie_details.runtime,
          adult: data.movie_details.adult,
          releaseDate: data.movie_details.release_date,
          overview: data.movie_details.overview,
          genres: data.movie_details.genres.map((genre) => genre.name),
          spokenLanguages: data.movie_details.spoken_languages.map(
            (lang) => lang.english_name,
          ),
          voteCount: data.movie_details.vote_count,
          voteAverage: data.movie_details.vote_average,
          budget: data.movie_details.budget,
          similarMovies: data.movie_details.similar_movies,
        };
        setMovieData(formattedData);
        setApiStatus(apiStatusConstants.success);

        // Add to continue watching
        addToContinueWatching(formattedData);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const addToContinueWatching = (movie) => {
    const continueWatching = JSON.parse(
      localStorage.getItem("continueWatching") || "[]",
    );

    // Remove if already exists
    const filtered = continueWatching.filter((m) => m.id !== movie.id);

    // Add to beginning with timestamp
    const movieToSave = {
      id: movie.id,
      title: movie.title,
      poster_path: movie.posterPath || movie.backdropPath,
      timestamp: Date.now(),
    };

    filtered.unshift(movieToSave);

    // Keep only last 10 movies
    const limited = filtered.slice(0, 10);

    localStorage.setItem("continueWatching", JSON.stringify(limited));
  };

  const checkFavouriteStatus = () => {
    const favourites = JSON.parse(localStorage.getItem("favourites") || "[]");
    setIsFavourite(favourites.some((movie) => movie.id === id));
  };

  const checkWatchLaterStatus = () => {
    const watchLater = JSON.parse(localStorage.getItem("watchLater") || "[]");
    setIsWatchLater(watchLater.some((movie) => movie.id === id));
  };

  const toggleFavourite = () => {
    const favourites = JSON.parse(localStorage.getItem("favourites") || "[]");

    if (isFavourite) {
      const updated = favourites.filter((movie) => movie.id !== movieData.id);
      localStorage.setItem("favourites", JSON.stringify(updated));
      setIsFavourite(false);
    } else {
      const movieToSave = {
        id: movieData.id,
        title: movieData.title,
        poster_path: movieData.posterPath || movieData.backdropPath,
      };
      favourites.push(movieToSave);
      localStorage.setItem("favourites", JSON.stringify(favourites));
      setIsFavourite(true);
    }
  };

  const toggleWatchLater = () => {
    const watchLater = JSON.parse(localStorage.getItem("watchLater") || "[]");

    if (isWatchLater) {
      const updated = watchLater.filter((movie) => movie.id !== movieData.id);
      localStorage.setItem("watchLater", JSON.stringify(updated));
      setIsWatchLater(false);
    } else {
      const movieToSave = {
        id: movieData.id,
        title: movieData.title,
        poster_path: movieData.posterPath || movieData.backdropPath,
      };
      watchLater.push(movieToSave);
      localStorage.setItem("watchLater", JSON.stringify(watchLater));
      setIsWatchLater(true);
    }
  };

  const handleReaction = (reactionType) => {
    setReaction(reaction === reactionType ? null : reactionType);
  };

  const convertRuntime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatBudget = (budget) => {
    if (budget === 0) return "N/A";
    return `$${(budget / 1000000).toFixed(1)}M`;
  };

  const renderMovieDetails = () => {
    const {
      backdropPath,
      title,
      runtime,
      adult,
      releaseDate,
      overview,
      genres,
      spokenLanguages,
      voteCount,
      voteAverage,
      budget,
      similarMovies,
    } = movieData;

    const censorRating = adult ? "A" : "U/A";
    const releaseYear = format(new Date(releaseDate), "yyyy");
    const formattedDate = format(new Date(releaseDate), "do MMMM yyyy");

    return (
      <>
        <div
          className="movie-hero"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.3)), url(${backdropPath})`,
          }}
        >
          <div className="movie-hero-content">
            <h1 className="movie-hero-title">{title}</h1>
            <div className="movie-meta">
              <span className="movie-duration">{convertRuntime(runtime)}</span>
              <span className="movie-censor">{censorRating}</span>
              <span className="movie-year">{releaseYear}</span>
            </div>
            <p className="movie-hero-overview">{overview}</p>
            <div className="action-buttons">
              <button className="play-button">Play</button>
              <button
                className={`action-btn ${isFavourite ? "active" : ""}`}
                onClick={toggleFavourite}
                aria-label="Add to favourites"
              >
                {isFavourite ? <AiFillHeart /> : <AiOutlineHeart />}
              </button>
              <button
                className={`action-btn ${isWatchLater ? "active" : ""}`}
                onClick={toggleWatchLater}
                aria-label="Add to watch later"
              >
                {isWatchLater ? <MdCheck /> : <MdAdd />}
              </button>
              <button
                className={`action-btn ${reaction === "like" ? "active" : ""}`}
                onClick={() => handleReaction("like")}
                aria-label="Like"
              >
                <MdThumbUp />
              </button>
              <button
                className={`action-btn ${reaction === "dislike" ? "active" : ""}`}
                onClick={() => handleReaction("dislike")}
                aria-label="Not for me"
              >
                <MdThumbDown />
              </button>
            </div>
          </div>
        </div>

        <div className="movie-details-content">
          <div className="details-grid">
            <div className="detail-item">
              <h3 className="detail-label">Genres</h3>
              <div className="genre-list">
                {genres.map((genre, index) => (
                  <span key={index} className="genre-tag">
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-item">
              <h3 className="detail-label">Audio Available</h3>
              <div className="language-list">
                {spokenLanguages.map((language, index) => (
                  <span key={index} className="language-tag">
                    {language}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-item">
              <h3 className="detail-label">Rating Count</h3>
              <p className="detail-value">{voteCount}</p>
            </div>

            <div className="detail-item">
              <h3 className="detail-label">Rating Average</h3>
              <p className="detail-value">{voteAverage}</p>
            </div>

            <div className="detail-item">
              <h3 className="detail-label">Budget</h3>
              <p className="detail-value">{formatBudget(budget)}</p>
            </div>

            <div className="detail-item">
              <h3 className="detail-label">Release Date</h3>
              <p className="detail-value">{formattedDate}</p>
            </div>
          </div>

          {similarMovies && similarMovies.length > 0 && (
            <div className="similar-movies-section">
              <h2 className="section-title">More like this</h2>
              <div className="similar-movies-grid">
                {similarMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={{
                      id: movie.id,
                      title: movie.title,
                      poster_path: movie.poster_path,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </>
    );
  };

  const renderFailureView = () => (
    <div className="failure-container">
      <img
        src="https://res.cloudinary.com/dxn7nethc/image/upload/v1770373917/Background-Complete_fczsy1.png"
        alt="failure view"
        className="failure-image"
      />
      <p className="failure-text">Something went wrong. Please try again</p>
      <button className="try-again-button" onClick={fetchMovieDetails}>
        Try Again
      </button>
    </div>
  );

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.loading:
        return <LoaderComponent />;
      case apiStatusConstants.success:
        return renderMovieDetails();
      case apiStatusConstants.failure:
        return renderFailureView();
      default:
        return null;
    }
  };

  return (
    <div className="movie-details-container">
      <Header />
      <div className="movie-details-wrapper">{renderContent()}</div>
      <Footer />
    </div>
  );
};

export default MovieDetails;
