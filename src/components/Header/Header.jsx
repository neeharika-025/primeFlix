import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiOutlineSearch } from "react-icons/hi";
import "./Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  const handleSearchClick = () => {
    navigate("/search");
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <nav className="nav-container">
        <div className="nav-content">
          <Link to="/" className="logo-link">
            <img
              src="https://res.cloudinary.com/dxn7nethc/image/upload/v1770373532/Group_7399_kozcxq.png"
              alt="website logo"
              className="nav-logo"
            />
          </Link>

          <div className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
            <Link
              to="/"
              className={`nav-link ${isActive("/")}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/popular"
              className={`nav-link ${isActive("/popular")}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Popular
            </Link>
            <Link
              to="/favourites"
              className={`nav-link ${isActive("/favourites")}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Favourites
            </Link>
            <Link
              to="/watch-later"
              className={`nav-link ${isActive("/watch-later")}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Watch Later
            </Link>
          </div>

          <div className="nav-actions">
            <button
              className="search-button"
              onClick={handleSearchClick}
              testid="searchButton"
              aria-label="Search"
            >
              <HiOutlineSearch className="search-icon" />
            </button>
            <Link to="/account" className="profile-link">
              <img
                src="https://res.cloudinary.com/dxn7nethc/image/upload/v1770374035/Avatar_jellzg.png"
                alt="profile"
                className="profile-avatar"
              />
            </Link>
            <button className="hamburger" onClick={toggleMenu}>
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
