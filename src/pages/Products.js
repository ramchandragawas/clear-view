import React from 'react';
import { Link } from 'react-router-dom';
import './Products.css';

const Products = () => {
  const brands = [
    { name: 'Ray-Ban', description: 'The world\'s most iconic sunglasses — aviators, wayfarers, and beyond', category: 'Premium' },
    { name: 'Oakley', description: 'Performance-driven eyewear built for athletes and adventurers', category: 'Sports' },
    { name: 'Gucci', description: 'Italian luxury with bold, fashion-forward designs', category: 'Designer' },
    { name: 'Prada', description: 'Refined Italian elegance for the style-conscious', category: 'Designer' },
    { name: 'Tom Ford', description: 'Modern luxury frames that make a statement', category: 'Designer' },
    { name: 'Versace', description: 'Bold, glamorous designs with unmistakable Italian flair', category: 'Designer' },
    { name: 'Persol', description: 'Handcrafted Italian eyewear with timeless appeal since 1917', category: 'Premium' },
    { name: 'Maui Jim', description: 'Hawaii-born polarized sunglasses with vivid color technology', category: 'Premium' }
  ];

  const categories = [
    {
      title: 'Designer Frames',
      description: 'Hand-picked luxury eyewear from brands you love — updated every season with the latest collections',
      features: ['Premium materials', 'Latest trends', 'Lifetime warranty', 'Complimentary adjustments']
    },
    {
      title: 'Sports Eyewear',
      description: 'Built tough for runners, cyclists, and weekend warriors — without sacrificing style',
      features: ['Impact resistant', 'UV protection', 'Anti-fog coating', 'Secure fit']
    },
    {
      title: 'Kids\' Collection',
      description: 'Fun, colourful, and virtually indestructible — frames designed to keep up with growing kids',
      features: ['Flexible frames', 'Fun designs', 'Break-resistant', 'Growth warranty']
    },
    {
      title: 'Sunglasses',
      description: 'From beach days to daily driving — prescription and non-prescription styles that protect',
      features: ['UV400 protection', 'Polarized options', 'Prescription available', 'Various tints']
    }
  ];

  return (
    <div className="products-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <h1>Our Eyewear Collection</h1>
          <p>500+ styles from the world’s most loved brands — try them on in store today</p>
        </div>
      </section>

      {/* Brands Showcase */}
      <section className="brands-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Brands</h2>
            <p>Every frame in our store is 100% authentic with full manufacturer warranty</p>
          </div>
          <div className="brands-grid">
            {brands.map((brand, index) => (
              <div key={index} className="brand-card">
                <div className="brand-category">{brand.category}</div>
                <h3>{brand.name}</h3>
                <p>{brand.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>Whether it’s fashion, function, or both — we have your perfect pair</p>
          </div>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <div key={index} className="category-card">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <ul className="category-features">
                  {category.features.map((feature, idx) => (
                    <li key={idx}>✓ {feature}</li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn-primary">Explore Collection</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lens Options */}
      <section className="lens-options">
        <div className="container">
          <div className="section-header">
            <h2>Premium Lens Options</h2>
            <p>Upgrade your lenses to match the way you live — ask us which combination is right for you</p>
          </div>
          <div className="lens-grid">
            <div className="lens-card">
              <h3>Progressive Lenses</h3>
              <p>See near, far, and everything in between — no visible lines, no switching glasses.</p>
              <span className="lens-price">From $200</span>
            </div>
            <div className="lens-card">
              <h3>Blue Light Filter</h3>
              <p>Spend hours on screens? Reduce eye strain and sleep better with blue-light blocking technology.</p>
              <span className="lens-price">From $80</span>
            </div>
            <div className="lens-card">
              <h3>Photochromic Lenses</h3>
              <p>Clear indoors, tinted outdoors — lenses that adapt to every environment automatically.</p>
              <span className="lens-price">From $150</span>
            </div>
            <div className="lens-card">
              <h3>Anti-Reflective</h3>
              <p>Eliminate distracting glare for crisper vision and cleaner-looking lenses in photos.</p>
              <span className="lens-price">From $60</span>
            </div>
            <div className="lens-card">
              <h3>High-Index Lenses</h3>
              <p>Strong prescription? Get thinner, lighter lenses that look and feel better all day.</p>
              <span className="lens-price">From $120</span>
            </div>
            <div className="lens-card">
              <h3>Polarized Lenses</h3>
              <p>Cut harsh glare from roads, water, and snow — a must for drivers and outdoor lovers.</p>
              <span className="lens-price">From $100</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Promise */}
      <section className="quality-promise">
        <div className="container">
          <h2>Our Quality Promise</h2>
          <div className="promise-grid">
            <div className="promise-item">
              <h3>Authentic Products</h3>
              <p>100% genuine brands with manufacturer warranties</p>
            </div>
            <div className="promise-item">
              <h3>Expert Guidance</h3>
              <p>Professional styling and fitting assistance</p>
            </div>
            <div className="promise-item">
              <h3>Competitive Pricing</h3>
              <p>Best value for premium quality eyewear</p>
            </div>
            <div className="promise-item">
              <h3>Satisfaction Guaranteed</h3>
              <p>30-day exchange policy on all frames</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="products-cta">
        <div className="container">
          <h2>Find Your Perfect Pair</h2>
          <p>Not sure what suits you? Visit us for a free styling consultation with our eyewear experts</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary btn-large">Visit Our Store</Link>
            <a href="tel:+1234567890" className="btn btn-outline btn-large">Call Us</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
