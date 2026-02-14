import React from 'react';
import './LegalPage.css';

const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <section className="page-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>Your privacy is important to us</p>
        </div>
      </section>

      <section className="legal-content">
        <div className="container">
          <div className="legal-body">
            <p className="legal-updated">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

            <h2>1. Information We Collect</h2>
            <p>When you use our website or services, we may collect the following types of information:</p>
            <ul>
              <li><strong>Personal Information:</strong> Name, email address, phone number, and other contact details you provide when booking appointments or subscribing to our newsletter.</li>
              <li><strong>Health Information:</strong> Eye care and vision-related data collected during examinations, strictly for providing our services.</li>
              <li><strong>Usage Data:</strong> Information about how you use our website, including pages visited, time spent, and interaction patterns.</li>
              <li><strong>Cookies:</strong> Small data files stored on your device to enhance your browsing experience.</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Schedule and manage your appointments</li>
              <li>Provide eye care services and maintain your vision records</li>
              <li>Send appointment reminders and follow-up communications</li>
              <li>Send newsletters and promotional offers (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2>3. Information Sharing</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your data with:</p>
            <ul>
              <li>Service providers who assist in operating our website and services</li>
              <li>Insurance providers, with your explicit consent</li>
              <li>Legal authorities when required by law</li>
            </ul>

            <h2>4. Data Security</h2>
            <p>We implement industry-standard security measures to protect your personal information, including encryption, secure servers, and access controls. However, no method of transmission over the Internet is 100% secure.</p>

            <h2>5. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access, update, or delete your personal information</li>
              <li>Opt out of marketing communications at any time</li>
              <li>Request a copy of your data</li>
              <li>Lodge a complaint with a data protection authority</li>
            </ul>

            <h2>6. Cookies</h2>
            <p>Our website uses cookies to enhance your experience. You can control cookie settings through your browser preferences. Essential cookies are required for the website to function properly.</p>

            <h2>7. Children's Privacy</h2>
            <p>Our services are available to individuals of all ages with parental consent for minors. We do not knowingly collect personal information from children under 13 without parental consent.</p>

            <h2>8. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.</p>

            <h2>9. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at:</p>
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

export default PrivacyPolicy;
