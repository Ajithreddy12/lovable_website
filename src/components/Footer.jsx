import React from 'react';
import { Globe } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-light" id="contact">
      <div className="container">
        <div className="footer-top-light">
          <div className="footer-brand-light">
            <div className="logo logo-dark">
              <Globe className="logo-icon-dark" size={24} />
              <span className="logo-text-dark">Maison <span className="logo-text-accent-dark">Sanrakṣā</span></span>
            </div>
            <p className="footer-description-light">
              Premium support services for Indian students and NRIs in France and Italy.
            </p>
            <div className="footer-copyright-light">
              &copy; 2026 Maison Sanrakṣā. All rights reserved.
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col-light">
              <h4 className="footer-title-light">Services</h4>
              <a href="#students" className="footer-link-light">For Students</a>
              <a href="#nris" className="footer-link-light">For NRIs</a>
              <a href="#concierge" className="footer-link-light">Concierge</a>
              <a href="#accommodation" className="footer-link-light">Safe Housing</a>
            </div>
            
            <div className="footer-col-light">
              <h4 className="footer-title-light">Company</h4>
              <a href="#about" className="footer-link-light">About Us</a>
              <a href="#process" className="footer-link-light">How It Works</a>
              <a href="#pricing" className="footer-link-light">Pricing</a>
              <a href="#contact" className="footer-link-light">Contact</a>
            </div>

            <div className="footer-col-light">
              <h4 className="footer-title-light">Locations</h4>
              <span className="footer-info-text">Paris, France</span>
              <span className="footer-info-text">Milan, Italy</span>
              <span className="footer-info-text">Rome, Italy</span>
            </div>
            
            <div className="footer-col-light">
              <h4 className="footer-title-light">Emergency Contact</h4>
              <a href="mailto:help@sanraksa.eu" className="footer-info-text footer-link-light">help@sanraksa.eu</a>
              <a href="tel:+33184800000" className="footer-info-text footer-link-light">+33 1 84 80 00 00</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-line">
          <div className="legal-links-light">
            <a href="#" className="footer-link-light">Privacy Policy</a>
            <a href="#" className="footer-link-light">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
