import React from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import "./Account.css";

const Account = () => {
  const navigate = useNavigate();
  const username = Cookies.get("username") || "User";
  const password = Cookies.get("password") || "********";

  const handleLogout = () => {
    Cookies.remove("jwt_token");
    Cookies.remove("username");
    Cookies.remove("password");
    navigate("/login", { replace: true });
  };

  return (
    <div className="account-container">
      <Header />
      <div className="account-content">
        <div className="account-header">
          <img
            src="https://res.cloudinary.com/dxn7nethc/image/upload/v1770374035/Avatar_jellzg.png"
            alt="profile avatar"
            className="account-avatar"
          />
          <h1 className="account-title">Account</h1>
        </div>
        <div className="account-info-section">
          <div className="account-info-card">
            <div className="info-item">
              <p className="info-label">Member ship</p>
              <p className="info-value">{username}</p>
            </div>
            <div className="info-divider"></div>
            <div className="info-item">
              <p className="info-label">Password</p>
              <p className="info-value password-masked">
                {"*".repeat(password.length)}
              </p>
            </div>
          </div>
          <div className="account-plan-card">
            <div className="info-item">
              <p className="info-label">Plan details</p>
              <p className="info-value">
                Premium <span className="plan-badge">Ultra HD</span>
              </p>
            </div>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
      <Footer />
    </div>
  );
};

export default Account;
