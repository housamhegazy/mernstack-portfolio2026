import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";
import { useSelector } from "react-redux";
import { HashLink } from "react-router-hash-link";

const Navbar = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="mock-nav">
      <div className="mock-nav-inner">
        <Link className="mock-logo" to="/" onClick={close} aria-label="Housam Hegazy home">
          <svg className="mock-logo-mark" viewBox="0 0 40 32" aria-hidden="true">
            <path d="M4 30 L16 2 L22 14 L16 30 Z" fill="#22d3ee" />
            <path d="M18 30 L30 2 L36 30 L29 30 L25 18 L21 30 Z" fill="#a5f3fc" opacity=".85" />
          </svg>
          <span>housamhegazy<span className="mock-logo-dot">.</span></span>
        </Link>

        <div className="mock-nav-actions">
          <HashLink smooth className="lets-talk" to="/#contact" onClick={close}>
            Let's Talk <i className="bi bi-arrow-right"></i>
          </HashLink>
          <button
            className={`mock-burger ${open ? "open" : ""}`}
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <div className="mock-menu">
          <HashLink smooth to="/#personal-info" onClick={close}>Home</HashLink>
          <HashLink smooth to="/#projects" onClick={close}>Work</HashLink>
          <HashLink smooth to="/#about" onClick={close}>About</HashLink>
          <HashLink smooth to="/#skills" onClick={close}>Services</HashLink>
          <HashLink smooth to="/#contact" onClick={close}>Contact</HashLink>
          {isAuthenticated && (
            <HashLink smooth to="/admindashboard" onClick={close}>Dashboard</HashLink>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
