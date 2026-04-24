import React from 'react';
import './Process.css';

const Process = () => {
  const steps = [
    {
      num: "01",
      title: "Consultation",
      desc: "We understand your needs, objectives, city, and dates.",
    },
    {
      num: "02",
      title: "Assignment",
      desc: "Assigning the right expert and curating verified housing.",
    },
    {
      num: "03",
      title: "Execution",
      desc: "Local partners assist with arrival and registration.",
    },
    {
      num: "04",
      title: "Reporting",
      desc: "Regular updates and 24/7 continuous support.",
    }
  ];

  return (
    <section id="process" className="process-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">A Simple Process. Maximum Reliability.</h2>
          <p className="section-description" style={{maxWidth: '500px', margin: '0 auto'}}>
            We follow a structured approach to deliver seamless and reliable support.
          </p>
        </div>

        <div className="process-horizontal">
          {steps.map((step, index) => (
            <div className="process-step-hz" key={index}>
              <div className="step-circle">
                <span className="step-number">{step.num}</span>
              </div>
              <h4 className="step-hz-title">{step.title}</h4>
              <p className="step-hz-desc">{step.desc}</p>
              {index < steps.length - 1 && <div className="step-line"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
