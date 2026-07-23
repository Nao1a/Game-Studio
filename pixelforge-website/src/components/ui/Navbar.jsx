import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'HOME', path: '/' },
    { name: 'GAMES', path: '/games' },
    { name: 'ABOUT', path: '/about' },
    { name: 'LAB', path: '/lab' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">PIXELFORGE.EXE</Link>
        
        <div className="navbar-right">
          <div className="navbar-status">ANTI-GRAVITY MODE</div>
          
          <div className="navbar-links">
            {links.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`navbar-link ${location.pathname === link.path ? 'navbar-link--active' : ''}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button 
            className="navbar-hamburger" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="navbar-mobile-menu open">
          {links.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`navbar-link ${location.pathname === link.path ? 'navbar-link--active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
