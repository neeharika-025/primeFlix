import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import LoaderComponent from "../LoaderComponent/LoaderComponent";
import MovieCard from "../MovieCard/MovieCard";
import "./Popular.css";

const apiStatusConstants = {
  initial: "INITIAL",
  loading: "LOADING",
  success: "SUCCESS",
  failure: "FAILURE",
};

const Popular = () => {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const moviesPerPage = 20;

  useEffect(() => {
    fetchPopularMovies();
  }, []);

  useEffect(() => {
    filterMovies();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [movies, selectedGenre, selectedLanguage]);

  const fetchPopularMovies = async () => {
    setApiStatus(apiStatusConstants.loading);
    const jwtToken = Cookies.get("jwt_token");

    try {
      const response = await fetch(
        "https://apis.ccbp.in/movies-app/popular-movies",
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        setMovies(data.results);
        setFilteredMovies(data.results);
        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const filterMovies = () => {
    let filtered = [...movies];

    // Note: Since API doesn't provide genre/language data,
    // we'll simulate filtering capability for demonstration
    // In production, you'd filter based on actual movie properties

    setFilteredMovies(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleGenreChange = (e) => {
    setSelectedGenre(e.target.value);
  };

  const handleLanguageChange = (e) => {
    setSelectedLanguage(e.target.value);
  };

  const indexOfLastMovie = currentPage * moviesPerPage;
  const indexOfFirstMovie = indexOfLastMovie - moviesPerPage;
  const currentMovies = filteredMovies.slice(
    indexOfFirstMovie,
    indexOfLastMovie,
  );
  const totalPages = Math.ceil(filteredMovies.length / moviesPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPagination = () => {
    const pageNumbers = [];
    const maxPageButtons = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPageButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxPageButtons - 1);

    if (endPage - startPage + 1 < maxPageButtons) {
      startPage = Math.max(1, endPage - maxPageButtons + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return (
      <div className="pagination-container">
        <button
          className={`pagination-arrow ${currentPage === 1 ? "disabled" : ""}`}
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          &#8249;
        </button>

        {startPage > 1 && (
          <>
            <button
              className="pagination-button"
              onClick={() => handlePageChange(1)}
            >
              1
            </button>
            {startPage > 2 && <span className="pagination-dots">...</span>}
          </>
        )}

        {pageNumbers.map((number) => (
          <button
            key={number}
            className={`pagination-button ${currentPage === number ? "active" : ""}`}
            onClick={() => handlePageChange(number)}
          >
            {number}
          </button>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && (
              <span className="pagination-dots">...</span>
            )}
            <button
              className="pagination-button"
              onClick={() => handlePageChange(totalPages)}
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          className={`pagination-arrow ${
            currentPage === totalPages ? "disabled" : ""
          }`}
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          &#8250;
        </button>

        <div className="pagination-info">
          {currentPage} of {totalPages}
        </div>
      </div>
    );
  };

  const renderSuccessView = () => (
    <>
      <div className="movies-grid">
        {currentMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      {totalPages > 1 && renderPagination()}
    </>
  );

  const renderFailureView = () => (
    <div className="failure-container">
      <img
        src="https://res.cloudinary.com/dxn7nethc/image/upload/v1770373917/Background-Complete_fczsy1.png"
        alt="failure view"
        className="failure-image"
      />
      <p className="failure-text">Something went wrong. Please try again</p>
      <button className="try-again-button" onClick={fetchPopularMovies}>
        Try Again
      </button>
    </div>
  );

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.loading:
        return <LoaderComponent />;
      case apiStatusConstants.success:
        return renderSuccessView();
      case apiStatusConstants.failure:
        return renderFailureView();
      default:
        return null;
    }
  };

  return (
    <div className="popular-container">
      <Header />
      <div className="popular-content">
        <h1 className="popular-title">Popular</h1>
        <div className="filters-container">
          <div className="filter-group">
            <label htmlFor="genre-filter" className="filter-label">
              Genre:
            </label>
            <select
              id="genre-filter"
              className="filter-select"
              value={selectedGenre}
              onChange={handleGenreChange}
            >
              <option value="all">All Genres</option>
              <option value="action">Action</option>
              <option value="comedy">Comedy</option>
              <option value="drama">Drama</option>
              <option value="thriller">Thriller</option>
              <option value="horror">Horror</option>
              <option value="romance">Romance</option>
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="language-filter" className="filter-label">
              Language:
            </label>
            <select
              id="language-filter"
              className="filter-select"
              value={selectedLanguage}
              onChange={handleLanguageChange}
            >
              <option value="all">All Languages</option>
              <option value="english">English</option>
              <option value="hindi">Hindi</option>
              <option value="spanish">Spanish</option>
              <option value="french">French</option>
            </select>
          </div>
        </div>
        {renderContent()}
      </div>
      <Footer />
    </div>
  );
};

export default Popular;
