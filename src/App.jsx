import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DollarPrinter from './components/DollarPrinter';
import CloudMigration from './components/CloudMigration';
import AITestSuite from './components/AITestSuite';
import RoiCalculator from './components/RoiCalculator';
import InteractiveTerminal from './components/InteractiveTerminal';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-dark-bg min-h-screen text-slate-300 relative select-none">
      
      {/* Dynamic Background Grid Pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.8] pointer-events-none z-0"></div>

      {/* Global Glowing Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[30vh] left-0 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Sections */}
      <Header />
      <main className="relative z-10">
        <Hero />
        
        {/* Features divider line */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </div>

        <DollarPrinter />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </div>

        <CloudMigration />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </div>

        <AITestSuite />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </div>

        <RoiCalculator />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </div>

        <InteractiveTerminal />
      </main>
      <Footer />
    </div>
  );
}

export default App;
