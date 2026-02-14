import React from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaGlasses, FaUserMd, FaCog, FaCheckCircle } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  return (
    <div className="services-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Our Services</h1>
          <p>From routine check-ups to advanced lens technology — everything your eyes need under one roof</p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="services-detail">
        <div className="container">
          <div className="service-detail-card">
            <div className="service-detail-icon">
              <FaEye />
            </div>
            <div className="service-detail-content">
              <h2>Comprehensive Eye Examinations</h2>
              <p>A full eye health assessment using digital retinal imaging, OCT scans, and automated refraction — not just a prescription check, but a complete look at your vision and eye health.</p>
              <ul className="service-features">
                <li><FaCheckCircle /> Visual acuity testing</li>
                <li><FaCheckCircle /> Refraction assessment</li>
                <li><FaCheckCircle /> Eye pressure measurement</li>
                <li><FaCheckCircle /> Retinal examination</li>
                <li><FaCheckCircle /> Color vision testing</li>
                <li><FaCheckCircle /> Peripheral vision assessment</li>
              </ul>
              <div className="service-cta">
                <Link to="/contact" className="btn btn-primary">Book Eye Exam</Link>
                <span className="service-price">Starting from $50</span>
              </div>
            </div>
          </div>

          <div className="service-detail-card reverse">
            <div className="service-detail-icon">
              <FaUserMd />
            </div>
            <div className="service-detail-content">
              <h2>Contact Lens Fitting & Care</h2>
              <p>Struggling with comfort? Our fitting process measures your cornea shape and tear film to find the lens that feels invisible — with training and follow-up care included.</p>
              <ul className="service-features">
                <li><FaCheckCircle /> Professional lens fitting</li>
                <li><FaCheckCircle /> Insertion and removal training</li>
                <li><FaCheckCircle /> Care and maintenance guidance</li>
                <li><FaCheckCircle /> Follow-up consultations</li>
                <li><FaCheckCircle /> Specialized lenses (toric, multifocal)</li>
                <li><FaCheckCircle /> Colored contact lenses</li>
              </ul>
              <div className="service-cta">
                <Link to="/contact" className="btn btn-primary">Get Fitted</Link>
                <span className="service-price">Fitting from $75</span>
              </div>
            </div>
          </div>

          <div className="service-detail-card">
            <div className="service-detail-icon">
              <FaGlasses />
            </div>
            <div className="service-detail-content">
              <h2>Frame Selection & Styling</h2>
              <p>Finding "the one" matters. Our eyewear specialists consider your face shape, skin tone, and lifestyle to recommend frames you'll actually love wearing every day.</p>
              <ul className="service-features">
                <li><FaCheckCircle /> Personalized frame consultation</li>
                <li><FaCheckCircle /> Face shape analysis</li>
                <li><FaCheckCircle /> Designer and premium brands</li>
                <li><FaCheckCircle /> Budget-friendly options</li>
                <li><FaCheckCircle /> Sports and safety eyewear</li>
                <li><FaCheckCircle /> Kids' frames</li>
              </ul>
              <div className="service-cta">
                <Link to="/products" className="btn btn-primary">View Collection</Link>
                <span className="service-price">Frames from $99</span>
              </div>
            </div>
          </div>

          <div className="service-detail-card reverse">
            <div className="service-detail-icon">
              <FaCog />
            </div>
            <div className="service-detail-content">
              <h2>Advanced Lens Technology</h2>
              <p>Your lenses matter as much as your frames. From blue-light filtering for screen-heavy days to ultra-thin high-index lenses for strong prescriptions — we customize for how you live.</p>
              <ul className="service-features">
                <li><FaCheckCircle /> Progressive (no-line bifocal) lenses</li>
                <li><FaCheckCircle /> Anti-reflective coating</li>
                <li><FaCheckCircle /> Blue light filtering</li>
                <li><FaCheckCircle /> Photochromic (transition) lenses</li>
                <li><FaCheckCircle /> Scratch-resistant coating</li>
                <li><FaCheckCircle /> High-index thin lenses</li>
              </ul>
              <div className="service-cta">
                <Link to="/contact" className="btn btn-primary">Learn More</Link>
                <span className="service-price">Upgrades from $50</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="additional-services">
        <div className="container">
          <h2>Additional Services</h2>
          <div className="additional-grid">
            <div className="additional-card">
              <h3>Repairs & Adjustments</h3>
              <p>Loose nose pads, bent frames, or scratched lenses? We'll fix them while you wait — most repairs in 15 minutes.</p>
              <span className="price">From $15</span>
            </div>
            <div className="additional-card">
              <h3>Lens Replacement</h3>
              <p>Love your frames but need new lenses? We'll fit updated prescriptions into your existing pair.</p>
              <span className="price">From $80</span>
            </div>
            <div className="additional-card">
              <h3>Prescription Sunglasses</h3>
              <p>See clearly outdoors with 100% UV-blocking prescription sunglasses in your favorite styles.</p>
              <span className="price">From $150</span>
            </div>
            <div className="additional-card">
              <h3>Urgent Eye Care</h3>
              <p>Red eye, sudden vision change, or foreign object? Same-day appointments available for urgent cases.</p>
              <span className="price">Call for details</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div className="container">
          <h2>Ready to Experience Premium Eye Care?</h2>
          <p>Most appointments available within 48 hours — book online or call us directly</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary btn-large">Schedule Appointment</Link>
            <a href="tel:+1234567890" className="btn btn-outline btn-large">Call: +1 (234) 567-890</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
