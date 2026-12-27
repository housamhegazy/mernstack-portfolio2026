import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";
import { useSelector } from "react-redux";
import { HashLink } from "react-router-hash-link";

const Navbar = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <nav className="mock-nav">
      <div className="mock-nav-inner">
        <Link className="mock-logo" to="/" aria-label="Housam Hegazy home">
          <svg className="mock-logo-mark" viewBox="0 0 40 32" aria-hidden="true">
            <path d="M4 30 L16 2 L22 14 L16 30 Z" fill="#22d3ee" />
            <path d="M18 30 L30 2 L36 30 L29 30 L25 18 L21 30 Z" fill="#a5f3fc" opacity=".85" />
          </svg>
          <span>housamhegazy<span className="mock-logo-dot">.</span></span>
        </Link>

        <div className="mock-nav-actions">
          <HashLink smooth className="lets-talk" to="/#contact">
            Let's Talk <i className="bi bi-arrow-right"></i>
          </HashLink>
          {isAuthenticated && (
            <Link className="dashboard-icon" to="/admindashboard" aria-label="Dashboard" title="Dashboard">
              <i className="bi bi-speedometer2"></i>
            </Link>
          )}
        </div>
      </div>

    </nav>
  );
};

export default Navbar;
