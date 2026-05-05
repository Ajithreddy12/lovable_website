import React from 'react';
import { Home, ShieldCheck, MapPin, Users, HeartPulse, Shield, Map } from 'lucide-react';
import './Services.css';

const Services = () => {
  return (
    <section id="services">
      {/* Core Services Section */}
      <div className="section-padding bg-secondary">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Core Services</h2>
            <p className="section-description">
              Tailored support combining premium connectivity and verified safety across Europe.
            </p>
          </div>

          <div className="core-services-grid">
            {/* Service Card 1 */}
            <div className="core-service-card" id="students">
              <div className="service-img-wrapper">
                <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" alt="For Students" className="img-cover" />
              </div>
              <div className="service-content">
                <h3>For Students</h3>
                <p>From pre-arrival to career support, we oversee verified housing, bank setups, and local orientation with end-to-end guidance.</p>
                <a href="#accommodation" className="service-link">Learn More &rarr;</a>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="core-service-card" id="nris">
              <div className="service-img-wrapper">
                <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800" alt="For NRIs" className="img-cover" />
              </div>
              <div className="service-content">
                <h3>For NRIs</h3>
                <p>Manage your responsibilities in India with complete peace of mind. Property management, tax liaison, and legal compliance.</p>
                <a href="#process" className="service-link">Learn More &rarr;</a>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="core-service-card" id="concierge">
              <div className="service-img-wrapper">
                <img src="https://images.unsplash.com/photo-1533750516457-a7eb68c3ab23?auto=format&fit=crop&q=80&w=800" alt="Concierge Services" className="img-cover" />
              </div>
              <div className="service-content">
                <h3>Concierge Services</h3>
                <p>Personalized, efficient, and discreet support whenever you need. Travel planning, family wellness checks, and bespoke requests.</p>
                <a href="#contact" className="service-link">Learn More &rarr;</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Safety is Our Promise Banner */}
      <div className="safety-banner" id="safety">
        <div className="container">
          <div className="safety-banner-content">
            <h2 className="safety-title">Safety is Our Promise</h2>
            
            <div className="safety-icons-grid">
              <div className="safety-icon-box">
                <div className="icon-circle"><Home size={28} /></div>
                <span>Verified Property Checks</span>
              </div>
              <div className="safety-icon-box">
                <div className="icon-circle"><Map size={28} /></div>
                <span>Safe Neighborhood Assurance</span>
              </div>
              <div className="safety-icon-logo">
                <div className="shield-logo"><Shield size={48} /></div>
              </div>
              <div className="safety-icon-box">
                <div className="icon-circle"><HeartPulse size={28} /></div>
                <span>24/7 Emergency Support</span>
              </div>
              <div className="safety-icon-box">
                <div className="icon-circle"><Users size={28} /></div>
                <span>Trusted Local Partners</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
