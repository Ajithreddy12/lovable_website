import React from 'react';
import { MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import './Accommodations.css';

const Accommodations = () => {
  const housings = [
    {
      type: "Student Residence",
      location: "Milan, Italy",
      price: "€550 / month",
      tags: ["Private Room", "Wi-Fi", "Laundry"],
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      type: "Modern Apartment",
      location: "Rome, Italy",
      price: "€650 / month",
      tags: ["Shared", "Wi-Fi", "Kitchen"],
      image: "https://images.unsplash.com/photo-1502672260266-1c1c24240f57?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      type: "City View Studio",
      location: "Paris, France",
      price: "€750 / month",
      tags: ["Private Studio", "Wi-Fi", "Secure"],
      image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="accommodation" className="accommodation-section section-padding">
      <div className="container">
        <div className="section-header">
          <div className="header-flex">
            <div>
              <span className="subheading">Safe Accommodation</span>
              <h2 className="section-title">Find Verified and Safe Housing</h2>
              <p className="section-description">
                All our properties are personally verified to ensure a safe, secure and comfortable living environment for students.
              </p>
            </div>
            <a href="#contact" className="btn-outline view-all-btn">
              View All
            </a>
          </div>
        </div>

        <div className="accommodation-grid">
          {housings.map((house, index) => (
            <div className="housing-card" key={index}>
              <div className="housing-image-wrapper">
                <img src={house.image} alt={house.type} className="housing-image img-cover" />
                <div className="verified-badge-light">
                  <CheckCircle2 size={14} className="badge-icon" /> Verified
                </div>
              </div>
              
              <div className="housing-content">
                <div className="housing-meta">
                  <h3 className="housing-title">{house.type}</h3>
                  <span className="housing-location">
                    <MapPin size={14} /> {house.location}
                  </span>
                </div>
                
                <div className="housing-price">
                  <strong>{house.price}</strong>
                </div>

                <div className="housing-tags">
                  {house.tags.map((tag, i) => (
                    <span className="tag" key={i}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="help-banner mt-5">
          <div className="help-content">
            <h3>Need help finding the right place?</h3>
            <p>Our team will help you find a safe place that feels like home.</p>
          </div>
          <a href="#contact" className="btn-primary">Request Assistance</a>
        </div>
      </div>
    </section>
  );
};

export default Accommodations;
