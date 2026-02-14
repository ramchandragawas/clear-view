import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaWhatsapp } from 'react-icons/fa';
import { API_ENDPOINTS } from '../config/api';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus('');
    
    try {
      const response = await fetch(API_ENDPOINTS.createAppointment, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setFormStatus(data.message || 'Thank you! We will contact you shortly to confirm your appointment.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          date: '',
          message: ''
        });
      } else {
        setFormStatus(data.message || 'Failed to submit appointment. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting appointment:', error);
      setFormStatus('Failed to submit appointment. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get today's date in YYYY-MM-DD for min date attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Book an appointment, ask a question, or just stop by — we’d love to hear from you</p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            <div className="info-card">
              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Visit Us</h3>
              <p>123 Main Street</p>
              <p>Your City, ST 12345</p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="info-link">
                Get Directions →
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaPhone />
              </div>
              <h3>Call Us</h3>
              <p><a href="tel:+1234567890">+1 (234) 567-890</a></p>
              <p className="info-subtext">Mon-Sat: 9 AM - 7 PM</p>
              <a href="tel:+1234567890" className="info-link">
                Call Now →
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaWhatsapp />
              </div>
              <h3>WhatsApp</h3>
              <p>Quick & Easy</p>
              <p className="info-subtext">Chat with us instantly</p>
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="info-link">
                Message Us →
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaEnvelope />
              </div>
              <h3>Email Us</h3>
              <p><a href="mailto:info@clearview.com">info@clearview.com</a></p>
              <p className="info-subtext">We'll respond within 24 hours</p>
              <a href="mailto:info@clearview.com" className="info-link">
                Send Email →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Form and Hours */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-section">
              <h2>Book an Appointment</h2>
              <p className="form-description">Pick your preferred date and service — we’ll confirm your appointment within a few hours.</p>
              
              {formStatus && (
                <div className="form-success">
                  {formStatus}
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+1 (234) 567-890"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="service">Service *</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a service</option>
                      <option value="eye-exam">Eye Examination</option>
                      <option value="contact-lens">Contact Lens Fitting</option>
                      <option value="frame-selection">Frame Selection</option>
                      <option value="lens-replacement">Lens Replacement</option>
                      <option value="repair">Repairs & Adjustments</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="date">Preferred Date *</label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={today}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Additional Information</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Any specific requirements or questions..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-large btn-block" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit Request'}
                </button>
              </form>
            </div>

            {/* Hours and Map */}
            <div className="hours-map-section">
              <div className="hours-card">
                <div className="hours-icon">
                  <FaClock />
                </div>
                <h3>Business Hours</h3>
                <div className="hours-list">
                  <div className="hours-item">
                    <span className="day">Monday - Friday</span>
                    <span className="time">9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span className="day">Saturday</span>
                    <span className="time">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span className="day">Sunday</span>
                    <span className="time">Closed</span>
                  </div>
                </div>
                <p className="hours-note">* Emergency services available by appointment</p>
              </div>

              <div className="map-card">
                <h3>Find Us</h3>
                <div className="map-placeholder">
                  <FaMapMarkerAlt />
                  <p>123 Main Street, Your City, ST 12345</p>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                    Open in Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>Do I need an appointment?</h4>
              <p>While walk-ins are welcome, we recommend booking an appointment to minimize wait time.</p>
            </div>
            <div className="faq-item">
              <h4>Do you accept insurance?</h4>
              <p>Yes, we work with most major vision insurance providers. Please bring your insurance card to your appointment.</p>
            </div>
            <div className="faq-item">
              <h4>How long does an eye exam take?</h4>
              <p>A comprehensive eye examination typically takes 30-45 minutes.</p>
            </div>
            <div className="faq-item">
              <h4>Can I get glasses the same day?</h4>
              <p>For many prescriptions, yes! We offer same-day service for select frames and lenses.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
