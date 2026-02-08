import React, { useState } from "react";
import Cookies from "js-cookie";
import { HiOutlineSearch } from "react-icons/hi";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import LoaderComponent from "../LoaderComponent/LoaderComponent";
import MovieCard from "../MovieCard/MovieCard";
import "./Search.css";

const apiStatusConstants = {
  initial: "INITIAL",
  loading: "LOADING",
  success: "SUCCESS",
  failure: "FAILURE",
};

const Search = () => {
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [currentPage, setCurrentPage] = useState(1);
  const moviesPerPage = 20;

  const fetchSearchMovies = async (query) => {
    setApiStatus(apiStatusConstants.loading);
    const jwtToken = Cookies.get("jwt_token");

    try {
      const response = await fetch(
        `https://apis.ccbp.in/movies-app/movies-search?search=${query}`,
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        setMovies(data.results);
        setApiStatus(apiStatusConstants.success);
        setCurrentPage(1);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchQuery(searchInput);
      fetchSearchMovies(searchInput);
    }
  };

  const indexOfLastMovie = currentPage * moviesPerPage;
  const indexOfFirstMovie = indexOfLastMovie - moviesPerPage;
  const currentMovies = movies.slice(indexOfFirstMovie, indexOfLastMovie);
  const totalPages = Math.ceil(movies.length / moviesPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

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

  const renderNoResults = () => (
    <div className="no-results-container">
      <img
        src="https://res.cloudinary.com/dxn7nethc/image/upload/v1770373678/Group_7394_1_mk3pcr.png"
        alt="no movies"
        className="no-results-image"
      />
      <p className="no-results-text">
        Your search for {searchQuery} did not find any matches.
      </p>
    </div>
  );

  const renderSuccessView = () => {
    if (movies.length === 0) {
      return renderNoResults();
    }

    return (
      <>
        <div className="movies-grid">
          {currentMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        {renderPagination()}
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
      <button
        className="try-again-button"
        onClick={() => fetchSearchMovies(searchQuery)}
      >
        Try Again
      </button>
    </div>
  );

  const renderInitialView = () => (
    <div className="initial-view">
      <p className="initial-text">Search for your favorite movies</p>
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
        return renderInitialView();
    }
  };

  return (
    <div className="search-container">
      <Header />
      <div className="search-content">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Search movies..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button
            type="submit"
            className="search-submit-button"
            testid="searchButton"
            aria-label="Search"
          >
            <HiOutlineSearch className="search-submit-icon" />
          </button>
        </form>
        {renderContent()}
      </div>
      <Footer />
    </div>
  );
};

export default Search;
