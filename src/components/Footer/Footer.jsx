import React from "react";
import { FaGoogle, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="social-icons">
          <button className="social-icon-button" aria-label="Google">
            <FaGoogle className="social-icon" />
          </button>
          <button className="social-icon-button" aria-label="Twitter">
            <FaTwitter className="social-icon" />
          </button>
          <button className="social-icon-button" aria-label="Instagram">
            <FaInstagram className="social-icon" />
          </button>
          <button className="social-icon-button" aria-label="YouTube">
            <FaYoutube className="social-icon" />
          </button>
        </div>
        <p className="footer-text">Contact Us</p>
      </div>
    </footer>
  );
};

export default Footer;
