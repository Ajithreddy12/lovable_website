import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section section-padding">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
              alt="Team at Maison Sanrakṣā" 
              className="about-img img-cover" 
            />
            <div className="about-experience-badge">
              <span className="badge-number">10+</span>
              <span className="badge-text">Years of<br/>Excellence</span>
            </div>
          </div>
          <div className="about-content">
            <span className="subheading">About Us</span>
            <h2 className="section-title">Your Trusted Partner in Europe</h2>
            <p className="about-description">
              Maison Sanrakṣā was founded with a singular vision: to bridge the gap between India and Europe, providing seamless, premium support for students and Non-Resident Indians (NRIs) in France and Italy.
            </p>
            <p className="about-description">
              We understand the challenges of navigating a new culture, language, and administrative system. Our team of local experts and dedicated professionals ensures that every transition is smooth, every property is verified, and every individual is supported 24/7.
            </p>
            
            <div className="about-features">
              <div className="about-feature">
                <h4 className="feature-title">Local Expertise</h4>
                <p className="feature-desc">Deep knowledge of local laws, housing, and administrative processes.</p>
              </div>
              <div className="about-feature">
                <h4 className="feature-title">Uncompromising Quality</h4>
                <p className="feature-desc">We meticulously vet all our partners and accommodations to guarantee your safety.</p>
              </div>
            </div>
            
            <a href="#contact" className="btn-primary mt-4">Connect With Us</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
