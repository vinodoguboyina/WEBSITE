import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Solutions from './components/Solutions';
import IndustryFocus from './components/IndustryFocus';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ 
      background: 'linear-gradient(180deg, #0a0e27 0%, #1a1f3a 50%, #0a0e27 100%)',
      minHeight: '100vh',
      color: '#ffffff'
    }}>
      <Hero />
      <IndustryFocus />
      <Solutions />
      <About />
      <Footer />
    </div>
  );
}

export default App;