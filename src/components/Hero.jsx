import React from 'react';
import { Home, ShieldCheck, Users, Globe } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-split">
        {/* Left Side Content */}
        <div className="hero-content">
          <div className="container hero-inner-container">
            <h1 className="hero-title animate-fade-in">
              Seamless Living & <br/>
              Safe Support <br/>
              in Europe
            </h1>
            
            <p className="hero-description animate-fade-in delay-100">
              Premium services for Indian students and NRIs in France and Italy. We simplify complexities so you can focus on what matters most.
            </p>
            
            <div className="hero-actions animate-fade-in delay-200">
              <a href="#services" className="btn-primary">
                Find Safe Accommodation
              </a>
              <a href="#contact" className="btn-outline">
                Request Assistance
              </a>
            </div>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="hero-image-side">
          <img 
            src="https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&q=80&w=1200" 
            alt="Eiffel Tower Paris" 
            className="hero-img img-cover"
          />
          <div className="hero-image-overlay"></div>
        </div>
      </div>

      {/* Feature Bar Overlapping Hero */}
      <div className="container feature-bar-container animate-fade-in delay-300">
        <div className="feature-bar">
          <div className="feature-item">
            <Home className="feature-icon" size={24} />
            <div className="feature-text">
              <strong>Verified Housing</strong>
              <span>100% Verified Properties</span>
            </div>
          </div>
          <div className="feature-divider"></div>
          
          <div className="feature-item">
            <ShieldCheck className="feature-icon" size={24} />
            <div className="feature-text">
              <strong>Safety First</strong>
              <span>Your safety is our priority</span>
            </div>
          </div>
          <div className="feature-divider"></div>
          
          <div className="feature-item">
            <Users className="feature-icon" size={24} />
            <div className="feature-text">
              <strong>Trusted Local Support</strong>
              <span>On-ground assistance</span>
            </div>
          </div>
          <div className="feature-divider"></div>
          
          <div className="feature-item">
            <Globe className="feature-icon" size={24} />
            <div className="feature-text">
              <strong>France & Italy Focus</strong>
              <span>Specialized for India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
