import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (hash) => {
    setActiveLink(hash);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="/" className="logo" onClick={() => handleNavClick('')}>
          <Globe className="logo-icon" size={24} />
          <span className="logo-text">Maison <span className="logo-text-accent">Sanrakṣā</span></span>
        </a>

        <div className="desktop-menu">
          <a href="/" className={`nav-link ${activeLink === '' ? 'active' : ''}`} onClick={() => handleNavClick('')}>Home</a>
          <a href="#services" className={`nav-link ${activeLink === '#services' ? 'active' : ''}`} onClick={() => handleNavClick('#services')}>Services</a>
          <a href="#accommodation" className={`nav-link ${activeLink === '#accommodation' ? 'active' : ''}`} onClick={() => handleNavClick('#accommodation')}>Safe Accommodation</a>
          <a href="#safety" className={`nav-link ${activeLink === '#safety' ? 'active' : ''}`} onClick={() => handleNavClick('#safety')}>Safety Support</a>
          <a href="#process" className={`nav-link ${activeLink === '#process' ? 'active' : ''}`} onClick={() => handleNavClick('#process')}>How it Works</a>
          <a href="#about" className={`nav-link ${activeLink === '#about' ? 'active' : ''}`} onClick={() => handleNavClick('#about')}>About Us</a>
        </div>

        <div className="navbar-actions">
          <button className="lang-selector">EN / FR</button>
          <a href="#contact" className="btn-primary nav-btn">Get Assistance</a>
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <a href="#services" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
          <a href="#accommodation" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Safe Accommodation</a>
          <a href="#safety" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Safety Support</a>
          <a href="#process" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>How it Works</a>
          <a href="#about" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>About Us</a>
          <a href="#contact" className="btn-primary mobile-btn" onClick={() => setIsMobileMenuOpen(false)}>Get Assistance</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
