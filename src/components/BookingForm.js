import React, { useState } from 'react';
import { FaCalendarAlt, FaTimes, FaUser, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import { API_ENDPOINTS } from '../config/api';
import './BookingForm.css';

const BookingForm = () => {
  const [isOpen, setIsOpen] = useState(false);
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
  const [isSuccess, setIsSuccess] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formStatus && !isSuccess) setFormStatus('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus('');

    try {
      const response = await fetch(API_ENDPOINTS.createAppointment, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        setFormStatus(data.message || 'Appointment request submitted! We\'ll confirm within a few hours.');
        setFormData({ name: '', email: '', phone: '', service: '', date: '', message: '' });
      } else {
        setFormStatus(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setFormStatus('Connection error. Please check your internet and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setFormStatus('');
    setIsSuccess(false);
  };

  return (
    <>
      {/* Floating Book Button */}
      <button
        className={`booking-fab ${isOpen ? 'hidden' : ''}`}
        onClick={() => setIsOpen(true)}
        aria-label="Book an appointment"
        title="Book Appointment"
      >
        <FaCalendarAlt />
        <span className="fab-label">Book Now</span>
      </button>

      {/* Booking Modal */}
      {isOpen && (
        <div className="booking-overlay" onClick={handleClose}>
          <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
            <button className="booking-close" onClick={handleClose} aria-label="Close booking form">
              <FaTimes />
            </button>

            <div className="booking-header">
              <div className="booking-header-icon">
                <FaCalendarAlt />
              </div>
              <h2>Book Your Appointment</h2>
              <p>Fill in the details below and we'll confirm within a few hours</p>
            </div>

            {isSuccess ? (
              <div className="booking-success">
                <div className="success-checkmark">✓</div>
                <h3>Booking Request Sent!</h3>
                <p>{formStatus}</p>
                <button className="btn btn-primary" onClick={handleClose}>Done</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="booking-form">
                {formStatus && <div className="booking-error">{formStatus}</div>}

                <div className="booking-field">
                  <div className="field-icon"><FaUser /></div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Full Name"
                  />
                </div>

                <div className="booking-row">
                  <div className="booking-field">
                    <div className="field-icon"><FaEnvelope /></div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Email Address"
                    />
                  </div>
                  <div className="booking-field">
                    <div className="field-icon"><FaPhone /></div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="Phone Number"
                    />
                  </div>
                </div>

                <div className="booking-row">
                  <div className="booking-field">
                    <div className="field-icon"><FaClock /></div>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Service</option>
                      <option value="eye-exam">Eye Examination</option>
                      <option value="contact-lens">Contact Lens Fitting</option>
                      <option value="frame-selection">Frame Selection</option>
                      <option value="lens-replacement">Lens Replacement</option>
                      <option value="repair">Repairs & Adjustments</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="booking-field">
                    <div className="field-icon"><FaCalendarAlt /></div>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={today}
                      required
                    />
                  </div>
                </div>

                <div className="booking-field">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Any special requirements? (optional)"
                  ></textarea>
                </div>

                <button type="submit" className="booking-submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <span className="submit-loading">Submitting...</span>
                  ) : (
                    'Book Appointment'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default BookingForm;
