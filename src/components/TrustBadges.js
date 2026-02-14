import React from 'react';
import { FaShieldAlt, FaCertificate, FaMedal, FaCheckCircle } from 'react-icons/fa';
import './TrustBadges.css';

const TrustBadges = () => {
  const badges = [
    { icon: <FaShieldAlt />, text: 'Licensed & Insured' },
    { icon: <FaCertificate />, text: 'Board Certified' },
    { icon: <FaMedal />, text: 'Award Winning' },
    { icon: <FaCheckCircle />, text: '100% Authentic' }
  ];

  return (
    <div className="trust-badges">
      <div className="container">
        <div className="badges-grid">
          {badges.map((badge, index) => (
            <div key={index} className="badge-item" data-aos="fade-up" data-aos-delay={index * 100}>
              <span className="badge-icon">{badge.icon}</span>
              <span className="badge-text">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBadges;
