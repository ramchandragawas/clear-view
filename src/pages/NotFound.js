import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaSearch, FaPhone, FaGlasses } from 'react-icons/fa';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="error-illustration">
          <FaGlasses className="glasses-icon" />
          <div className="error-code">404</div>
        </div>
        
        <h1>Page Not Found</h1>
        <p>Looks like you need a new prescription! The page you’re looking for doesn’t exist or has been moved. Let us help you find what you need.</p>
        
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <FaHome /> Go Home
          </Link>
          <Link to="/services" className="btn btn-outline">
            <FaSearch /> View Services
          </Link>
          <Link to="/contact" className="btn btn-outline">
            <FaPhone /> Contact Us
          </Link>
        </div>

        <div className="quick-links">
          <h3>Popular Pages</h3>
          <div className="links-grid">
            <Link to="/services">Eye Examinations</Link>
            <Link to="/products">Designer Frames</Link>
            <Link to="/services">Contact Lenses</Link>
            <Link to="/about">About Us</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
