import React from "react";
import { useNavigate } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <img
          src="https://res.cloudinary.com/dxn7nethc/image/upload/v1770373725/snow-removal-machine-working-high-ski-slope-snowstorm_454047-2149_1_1_hqhkmd.png"
          alt="not found"
          className="not-found-image"
        />
        <h1 className="not-found-title">Lost Your Way ?</h1>
        <p className="not-found-text">
          We are sorry, the page you requested could not be found. Please go
          back to the homepage.
        </p>
        <button className="go-home-button" onClick={handleGoHome}>
          Go Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
