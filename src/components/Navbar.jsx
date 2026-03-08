import React from 'react';
import './Navbar.css';

/**
 * Navbar component - Application header
 * @param {string} title - Application title
 */
export function Navbar({ title }) {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h1 className="navbar-title">
          <span className="navbar-icon">🌡️</span>
          {title}
        </h1>
      </div>
    </nav>
  );
}
