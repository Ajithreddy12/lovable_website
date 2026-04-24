import React from 'react';
import { Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const reviews = [
    { name: "Aarav K.", role: "Master's student, Bocconi", text: "The seamless visa coordination and safe housing setup allowed me to focus entirely on my studies from day one." },
    { name: "Mrs. Mehra", role: "NRI family, Paris", text: "Having someone manage our property in India while ensuring our children's safety here in France has given us immense peace of mind." },
    { name: "Ananya R.", role: "Sciences Po, Paris", text: "The Sanrakṣā emergency line and their pre-verified studio made settling into Paris completely stress-free." },
  ];

  return (
    <section className="testimonials-section section-padding bg-secondary">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-description">
            Trust built on continuous reliability.
          </p>
        </div>

        <div className="testimonials-wrap">
          {reviews.map((review, index) => (
            <div className="testimonial-box" key={index}>
              <Quote className="quote-icon-light" size={24} />
              <p className="testimonial-text-light">"{review.text}"</p>
              <div className="testimonial-author-light">
                <h4 className="author-name-light">{review.name}</h4>
                <span className="author-role-light">{review.role}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="testimonials-cta mt-5">
          <div className="cta-left">
            <h3 className="cta-title">Ready to Experience Seamless Support?</h3>
            <p className="cta-desc">Let our experts take care of the rest.</p>
          </div>
          <a href="#contact" className="btn-dark">Book a Consultation</a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
