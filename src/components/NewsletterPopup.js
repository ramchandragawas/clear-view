import React, { useState, useEffect, useCallback } from 'react';
import { FaTimes, FaEnvelope, FaGift } from 'react-icons/fa';import { API_ENDPOINTS } from '../config/api';import './NewsletterPopup.css';

const NewsletterPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    localStorage.setItem('clearview_newsletter_popup', 'true');
  }, []);

  useEffect(() => {
    // Check if user has already seen the popup
    const hasSeenPopup = localStorage.getItem('clearview_newsletter_popup');
    
    if (!hasSeenPopup) {
      // Show popup after 5 seconds
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isVisible) {
        handleClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isVisible, handleClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitting(true);
      setErrorMessage('');
      try {
        const response = await fetch(API_ENDPOINTS.subscribeNewsletter, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email })
        });

        const data = await response.json();

        if (response.ok) {
          setIsSubmitted(true);
          setTimeout(() => {
            handleClose();
          }, 2500);
        } else {
          setErrorMessage(data.message || 'Failed to subscribe. Please try again.');
        }
      } catch (error) {
        console.error('Error subscribing to newsletter:', error);
        setErrorMessage('Failed to subscribe. Please check your connection and try again.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  if (!isVisible) return null;

  return (
    <div className="newsletter-overlay" onClick={handleClose} role="dialog" aria-modal="true" aria-label="Newsletter subscription">
      <div className="newsletter-popup" onClick={(e) => e.stopPropagation()}>
        <button className="newsletter-close" onClick={handleClose} aria-label="Close newsletter popup">
          <FaTimes />
        </button>
        
        <div className="newsletter-content">
          <div className="newsletter-icon">
            <FaGift />
          </div>
          
          {!isSubmitted ? (
            <>
              <h2>Get 15% Off Your First Visit!</h2>
              <p>Subscribe to our newsletter for exclusive offers, eye care tips, and new arrival updates.</p>
              
              <form onSubmit={handleSubmit} className="newsletter-form">
                <div className="input-wrapper">
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrorMessage(''); }}
                    required
                    aria-label="Email address"
                  />
                </div>
                {errorMessage && <p className="newsletter-error" role="alert">{errorMessage}</p>}
                <button type="submit" className="newsletter-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Subscribing...' : 'Get My 15% Off'}
                </button>
              </form>
              
              <p className="newsletter-note">No spam, unsubscribe anytime.</p>
            </>
          ) : (
            <div className="newsletter-success">
              <div className="success-icon">✓</div>
              <h2>Welcome to ClearView!</h2>
              <p>Check your email for your 15% discount code.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsletterPopup;
