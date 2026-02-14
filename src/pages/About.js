import React from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaHeart, FaUsers, FaAward } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>About ClearView</h1>
          <p>A family-run practice with 12 years of trusted eye care in our community</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>ClearView Optical opened its doors in 2013 with one goal: give our neighbours the kind of eye care we’d want for our own families — thorough, honest, and never rushed.</p>
              <p>What started as a two-person practice has grown into a full-service optical centre trusted by over 15,000 patients. We’ve invested in the latest diagnostic technology so you get accurate prescriptions, and we hand-pick every frame brand so you’ll find styles you actually love.</p>
              <p>Whether it’s your child’s first eye exam, a new pair of progressive lenses, or an emergency repair before a big meeting — our team is here to help you see clearly and feel confident.</p>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                <FaEye />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="our-values">
        <div className="container">
          <div className="section-header">
            <h2>Our Values</h2>
            <p>The principles behind every exam and every frame we fit</p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <FaEye />
              </div>
              <h3>Vision Excellence</h3>
              <p>We use digital retinal imaging, OCT scans, and automated refraction — the same technology used in leading eye hospitals.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <FaHeart />
              </div>
              <h3>Patient-Centered Care</h3>
              <p>Every appointment is unhurried. We listen first, explain everything, and make sure you leave feeling 100% confident in your care.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <FaUsers />
              </div>
              <h3>Community Focus</h3>
              <p>We sponsor local school vision screenings and sports teams — because healthy eyes should be accessible to everyone.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <FaAward />
              </div>
              <h3>Quality You Can Trust</h3>
              <p>Every product is 100% authentic with full manufacturer warranty. We never compromise on what goes on your face.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="our-team">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Team</h2>
            <p>The people behind your care — experienced, friendly, and always learning</p>
          </div>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">👨‍⚕️</div>
              </div>
              <h3>Dr. James Wilson</h3>
              <p className="member-title">Lead Optometrist</p>
              <p className="member-bio">15+ years of experience specialising in comprehensive diagnostics, glaucoma screening, and complex prescriptions.</p>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">👩‍⚕️</div>
              </div>
              <h3>Dr. Sarah Martinez</h3>
              <p className="member-title">Senior Optometrist</p>
              <p className="member-bio">10 years specialising in children’s vision, vision therapy, and contact lens fitting for hard-to-fit eyes.</p>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">👨‍💼</div>
              </div>
              <h3>Michael Chen</h3>
              <p className="member-title">Eyewear Stylist</p>
              <p className="member-bio">Trained in fashion and optics — he’ll match your face shape, skin tone, and personality to the perfect frame.</p>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">👩‍💼</div>
              </div>
              <h3>Emily Roberts</h3>
              <p className="member-title">Customer Care Manager</p>
              <p className="member-bio">Your first point of contact — Emily handles scheduling, insurance questions, and makes sure every visit runs smoothly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <div className="container">
          <h2>Why Choose ClearView?</h2>
          <div className="why-grid">
            <div className="why-item">
              <h3>Latest Technology</h3>
              <p>Advanced diagnostic equipment for accurate, comprehensive eye exams</p>
            </div>
            <div className="why-item">
              <h3>Premium Brands</h3>
              <p>Extensive collection of designer and quality eyewear from top brands</p>
            </div>
            <div className="why-item">
              <h3>Expert Staff</h3>
              <p>Certified optometrists and trained eyewear specialists</p>
            </div>
            <div className="why-item">
              <h3>Convenient Hours</h3>
              <p>Flexible scheduling including evenings and Saturdays</p>
            </div>
            <div className="why-item">
              <h3>Insurance Accepted</h3>
              <p>We work with most major vision insurance providers</p>
            </div>
            <div className="why-item">
              <h3>Same-Day Service</h3>
              <p>Many prescriptions available for same-day pickup</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <h2>Experience the ClearView Difference</h2>
          <p>Book your visit and see why 15,000+ patients trust us with their vision</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary btn-large">Schedule Visit</Link>
            <Link to="/services" className="btn btn-outline btn-large">View Services</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
