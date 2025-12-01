import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import AIPreview from './components/AIPreview';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans selection:bg-blue-500/30">
      <Header />
      <main>
        <Hero />
        <Features />
        <AIPreview />
      </main>
      <Footer />
    </div>
  );
};

export default App;