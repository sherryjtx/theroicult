import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import DiscoveryCall from './components/DiscoveryCall';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-background w-full">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Philosophy />
        <Protocol />
        <DiscoveryCall />
      </main>
      <Footer />
    </div>
  );
}

export default App;
