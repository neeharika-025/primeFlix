import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import Cookies from "js-cookie";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import LoaderComponent from "../LoaderComponent/LoaderComponent";
import MovieCard from "../MovieCard/MovieCard";
import AutoScrollRow from "./AutoScrollRow";
import "./Home.css";

const apiStatusConstants = {
  initial: "INITIAL",
  loading: "LOADING",
  success: "SUCCESS",
  failure: "FAILURE",
};

const Home = () => {
  const [continueWatching, setContinueWatching] = useState([]);

  const [trendingMovies, setTrendingMovies] = useState([]);
  const [trendingApiStatus, setTrendingApiStatus] = useState(
    apiStatusConstants.initial,
  );

  const [originalsMovies, setOriginalsMovies] = useState([]);
  const [originalsApiStatus, setOriginalsApiStatus] = useState(
    apiStatusConstants.initial,
  );

  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [topRatedApiStatus, setTopRatedApiStatus] = useState(
    apiStatusConstants.initial,
  );

  const [randomOriginal, setRandomOriginal] = useState(null);

  useEffect(() => {
    loadContinueWatching();
    fetchTrendingMovies();
    fetchOriginalsMovies();
    fetchTopRatedMovies();
  }, []);

  const loadContinueWatching = () => {
    const stored = localStorage.getItem("continueWatching");
    if (stored) {
      setContinueWatching(JSON.parse(stored));
    }
  };

  const fetchTrendingMovies = async () => {
    setTrendingApiStatus(apiStatusConstants.loading);
    const jwtToken = Cookies.get("jwt_token");

    try {
      const response = await fetch(
        "https://apis.ccbp.in/movies-app/trending-movies",
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        setTrendingMovies(data.results);
        setTrendingApiStatus(apiStatusConstants.success);
      } else {
        setTrendingApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setTrendingApiStatus(apiStatusConstants.failure);
    }
  };

  const fetchOriginalsMovies = async () => {
    setOriginalsApiStatus(apiStatusConstants.loading);
    const jwtToken = Cookies.get("jwt_token");

    try {
      const response = await fetch(
        "https://apis.ccbp.in/movies-app/originals",
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        setOriginalsMovies(data.results);
        setOriginalsApiStatus(apiStatusConstants.success);

        if (data.results.length > 0) {
          const randomIndex = Math.floor(Math.random() * data.results.length);
          setRandomOriginal(data.results[randomIndex]);
        }
      } else {
        setOriginalsApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setOriginalsApiStatus(apiStatusConstants.failure);
    }
  };

  const fetchTopRatedMovies = async () => {
    setTopRatedApiStatus(apiStatusConstants.loading);
    const jwtToken = Cookies.get("jwt_token");

    try {
      const response = await fetch(
        "https://apis.ccbp.in/movies-app/top-rated-movies",
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        setTopRatedMovies(data.results);
        setTopRatedApiStatus(apiStatusConstants.success);
      } else {
        setTopRatedApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setTopRatedApiStatus(apiStatusConstants.failure);
    }
  };

  const renderHeroBanner = () => {
    if (!randomOriginal) return null;

    return (
      <div className="hero-banner">
        {/* Background Video */}
        <video
          className="hero-video"
          src="https://v1.pinimg.com/videos/mc/720p/28/e2/99/28e299adb3794cb5a712ddc80415364a.mp4"
          autoPlay
          muted
          loop
          playsInline
        />

        {/* Overlay */}
        <div className="hero-overlay" />

        {/* Content */}
        <div className="hero-content">
          <h1 className="hero-title">Titanic</h1>
          <p className="hero-overview">{randomOriginal.overview}</p>
          <button className="play-button">Play</button>
        </div>
      </div>
    );
  };

  const renderFailureView = (retryFunction) => (
    <div className="failure-container">
      <img
        src="https://res.cloudinary.com/dxn7nethc/image/upload/v1770373917/Background-Complete_fczsy1.png"
        alt="failure view"
        className="failure-image"
      />
      <p className="failure-text">Something went wrong. Please try again</p>
      <button className="try-again-button" onClick={retryFunction}>
        Try Again
      </button>
    </div>
  );

  const renderMoviesSection = (movies, apiStatus, retryFunction, title) => {
    switch (apiStatus) {
      case apiStatusConstants.loading:
        return <LoaderComponent />;
      case apiStatusConstants.success:
        return (
          <div className="movies-section">
            <h2 className="section-title">{title}</h2>
            <Slider {...sliderSettings}>
              {movies.map((movie) => (
                <div key={movie.id} className="slider-item">
                  <MovieCard movie={movie} />
                </div>
              ))}
            </Slider>
          </div>
        );
      case apiStatusConstants.failure:
        return renderFailureView(retryFunction);
      default:
        return null;
    }
  };

  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 6,
    responsive: [
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 5,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
    ],
  };

  return (
    <div className="home-container">
      <Header />
      <div className="home-content">
        {renderHeroBanner()}

        {continueWatching.length > 0 && (
          <div className="movies-section">
            <h2 className="section-title">Continue Watching</h2>
            <Slider {...sliderSettings}>
              {continueWatching.map((movie) => (
                <div key={movie.id} className="slider-item">
                  <MovieCard movie={movie} />
                </div>
              ))}
            </Slider>
          </div>
        )}
        {renderMoviesSection(
          trendingMovies,
          trendingApiStatus,
          fetchTrendingMovies,
          "Trending Now",
        )}
        {renderMoviesSection(
          topRatedMovies,
          topRatedApiStatus,
          fetchTopRatedMovies,
          "Top Rated",
        )}
        {renderMoviesSection(
          originalsMovies,
          originalsApiStatus,
          fetchOriginalsMovies,
          "Originals",
        )}

        {trendingMovies.length > 0 && <AutoScrollRow movies={trendingMovies} />}
      </div>
      <Footer />
    </div>
  );
};

export default Home;
