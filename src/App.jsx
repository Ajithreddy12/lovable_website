import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Accommodations from './components/Accommodations';
import Process from './components/Process';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Accommodations />
        <Process />
        <About />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
