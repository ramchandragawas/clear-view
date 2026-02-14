import React from 'react';
import './LegalPage.css';

const TermsOfService = () => {
  return (
    <div className="legal-page">
      <section className="page-hero">
        <div className="container">
          <h1>Terms of Service</h1>
          <p>Please read these terms carefully before using our services</p>
        </div>
      </section>

      <section className="legal-content">
        <div className="container">
          <div className="legal-body">
            <p className="legal-updated">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

            <h2>1. Acceptance of Terms</h2>
            <p>By accessing and using the ClearView Optical website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our services.</p>

            <h2>2. Services</h2>
            <p>ClearView Optical provides:</p>
            <ul>
              <li>Comprehensive eye examinations</li>
              <li>Contact lens fitting and sales</li>
              <li>Prescription eyeglasses and designer frames</li>
              <li>Lens technology and coatings</li>
              <li>Repairs and adjustments</li>
              <li>Online appointment booking</li>
            </ul>

            <h2>3. Appointments</h2>
            <p>Appointments booked through our website are subject to confirmation. We reserve the right to reschedule or cancel appointments with reasonable notice. Please arrive 10 minutes early for your appointment. Cancellations should be made at least 24 hours in advance.</p>

            <h2>4. Products & Purchases</h2>
            <ul>
              <li>All products are subject to availability</li>
              <li>Prices are subject to change without prior notice</li>
              <li>Prescription eyewear requires a valid prescription</li>
              <li>Custom orders may not be eligible for return or exchange</li>
            </ul>

            <h2>5. Returns & Warranty</h2>
            <p>We offer a satisfaction guarantee on our products:</p>
            <ul>
              <li>30-day return policy for non-prescription items in original condition</li>
              <li>Prescription accuracy guarantee — we'll remake lenses if the prescription is incorrect</li>
              <li>Frame warranty covers manufacturing defects for 1 year</li>
              <li>Lens coatings are warranted for 1 year under normal use</li>
            </ul>

            <h2>6. Insurance</h2>
            <p>We accept most major vision insurance plans. It is your responsibility to verify your coverage and benefits before your visit. Co-pays and deductibles are the patient's responsibility.</p>

            <h2>7. Website Use</h2>
            <p>When using our website, you agree not to:</p>
            <ul>
              <li>Use the site for any unlawful purpose</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with the proper working of the website</li>
              <li>Submit false or misleading information</li>
            </ul>

            <h2>8. Intellectual Property</h2>
            <p>All content on this website, including text, images, logos, and design elements, is the property of ClearView Optical and is protected by copyright and trademark laws. You may not reproduce, distribute, or create derivative works without our written permission.</p>

            <h2>9. Limitation of Liability</h2>
            <p>ClearView Optical shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or services. Our total liability shall not exceed the amount paid for the specific service or product in question.</p>

            <h2>10. Changes to Terms</h2>
            <p>We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to the website. Your continued use of our services constitutes acceptance of the updated terms.</p>

            <h2>11. Contact Us</h2>
            <p>For questions about these Terms of Service, contact us at:</p>
            <ul>
              <li>Email: <a href="mailto:info@clearview.com">info@clearview.com</a></li>
              <li>Phone: <a href="tel:+1234567890">+1 (234) 567-890</a></li>
              <li>Address: 123 Main Street, Your City, ST 12345</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
