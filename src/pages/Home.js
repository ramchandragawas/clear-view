import React from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaGlasses, FaUserMd, FaAward, FaPhone, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa';
import StatsCounter from '../components/StatsCounter';
import TrustBadges from '../components/TrustBadges';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="hero-title" data-aos="fade-up">See the World Clearly</h1>
          <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="100">Expert Eye Care &amp; Handpicked Designer Eyewear — Trusted by 15,000+ Patients</p>
          <div className="hero-buttons" data-aos="fade-up" data-aos-delay="200">
            <Link to="/contact" className="btn btn-primary">Book an Appointment</Link>
            <Link to="/services" className="btn btn-secondary">Our Services</Link>
          </div>
        </div>
      </section>

      {/* Quick Contact Bar */}
      <section className="quick-contact">
        <div className="container">
          <div className="quick-contact-grid">
            <a href="tel:+1234567890" className="quick-contact-item" data-aos="fade-up" data-aos-delay="0">
              <FaPhone className="icon" />
              <div>
                <h4>Call Us</h4>
                <p>+1 (234) 567-890</p>
              </div>
            </a>
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="quick-contact-item" data-aos="fade-up" data-aos-delay="100">
              <FaWhatsapp className="icon" />
              <div>
                <h4>WhatsApp</h4>
                <p>Quick Response</p>
              </div>
            </a>
            <Link to="/contact" className="quick-contact-item" data-aos="fade-up" data-aos-delay="200">
              <FaMapMarkerAlt className="icon" />
              <div>
                <h4>Visit Us</h4>
                <p>123 Main Street</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <StatsCounter />

      {/* Trust Badges */}
      <TrustBadges />

      {/* Services Section */}
      <section className="services-preview">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Our Services</h2>
            <p>Everything you need for healthy eyes and great-looking eyewear</p>
          </div>
          <div className="services-grid">
            <div className="service-card" data-aos="fade-up" data-aos-delay="0">
              <FaEye className="service-icon" />
              <h3>Eye Examinations</h3>
              <p>Thorough 30-minute exams using digital retinal imaging and OCT scans — not just a quick prescription check.</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card" data-aos="fade-up" data-aos-delay="100">
              <FaGlasses className="service-icon" />
              <h3>Designer Frames</h3>
              <p>Ray-Ban, Gucci, Prada, Tom Ford, and 500+ styles — with free styling advice to find your perfect match.</p>
              <Link to="/products" className="service-link">View Collection →</Link>
            </div>
            <div className="service-card" data-aos="fade-up" data-aos-delay="200">
              <FaUserMd className="service-icon" />
              <h3>Contact Lenses</h3>
              <p>Expert fitting for daily, monthly, toric, and multifocal lenses — find the comfort you’ve been missing.</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card" data-aos="fade-up" data-aos-delay="300">
              <FaAward className="service-icon" />
              <h3>Lens Technology</h3>
              <p>Blue-light filters, progressives, photochromics, and high-index — customised lenses for how you live.</p>
              <Link to="/services" className="service-link">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Why Choose ClearView?</h2>
            <p>Over a decade of trusted eye care in our community</p>
          </div>
          <div className="features-grid">
            <div className="feature" data-aos="fade-up" data-aos-delay="0">
              <div className="feature-number">01</div>
              <h3>Expert Optometrists</h3>
              <p>Board-certified doctors with 10–15 years of hands-on experience in vision diagnostics and treatment.</p>
            </div>
            <div className="feature" data-aos="fade-up" data-aos-delay="100">
              <div className="feature-number">02</div>
              <h3>500+ Frame Styles</h3>
              <p>Ray-Ban, Gucci, Prada, Tom Ford, and more — curated collections you won't find at chain stores.</p>
            </div>
            <div className="feature" data-aos="fade-up" data-aos-delay="200">
              <div className="feature-number">03</div>
              <h3>Latest Technology</h3>
              <p>Digital retinal imaging, automated refraction, and OCT scanning for the most accurate results.</p>
            </div>
            <div className="feature" data-aos="fade-up" data-aos-delay="300">
              <div className="feature-number">04</div>
              <h3>Personalized Service</h3>
              <p>One-on-one styling consultations and same-day service on many prescriptions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>What Our Customers Say</h2>
            <p>Real stories from patients who trust us with their vision</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card" data-aos="fade-up" data-aos-delay="0">
              <div className="stars">★★★★★</div>
              <p>"Dr. Wilson caught an issue during my exam that my previous optometrist missed. The whole team made me feel at ease, and I found gorgeous Tom Ford frames at a great price."</p>
              <h4>Sarah Johnson</h4>
              <span>Patient since 2019</span>
            </div>
            <div className="testimonial-card" data-aos="fade-up" data-aos-delay="100">
              <div className="stars">★★★★★</div>
              <p>"Switched to ClearView for contact lenses after struggling with comfort for years. Dr. Martinez fitted me with daily lenses that feel invisible — I should have come here sooner!"</p>
              <h4>Michael Chen</h4>
              <span>Verified Patient</span>
            </div>
            <div className="testimonial-card" data-aos="fade-up" data-aos-delay="200">
              <div className="stars">★★★★★</div>
              <p>"My whole family comes here — from my 8-year-old's first pair of glasses to my husband's progressive lenses. Always friendly, always on time, and the kids love picking out frames."</p>
              <h4>Emily Davis</h4>
              <span>Family of 4 • Patient since 2021</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container" data-aos="zoom-in">
          <h2>Ready to See Clearly?</h2>
          <p>Book your comprehensive eye exam — most appointments available within 48 hours</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary btn-large">Book Appointment</Link>
            <a href="tel:+1234567890" className="btn btn-outline btn-large">Call Now</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
