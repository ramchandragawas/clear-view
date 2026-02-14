import React, { useState } from 'react';
import { FaTimes, FaGift } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './PromoBanner.css';

const PromoBanner = () => {
  const [isVisible, setIsVisible] = useState(() => {
    return !sessionStorage.getItem('clearview_promo_dismissed');
  });

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('clearview_promo_dismissed', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="promo-banner" role="banner">
      <div className="promo-content">
        <FaGift className="promo-icon" aria-hidden="true" />
        <span className="promo-text">
          <strong>Limited Time Offer!</strong> 20% OFF all designer frames + FREE eye exam when you buy a complete pair!
        </span>
        <Link to="/contact" className="promo-btn">Book Now</Link>
      </div>
      <button className="promo-close" onClick={handleClose} aria-label="Close promotional banner">
        <FaTimes />
      </button>
    </div>
  );
};

export default PromoBanner;
