import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative min-h-screen bg-deep-navy text-white selection:bg-cyber-lime selection:text-black font-sans">
      {/* Dynamic ambient background glow */}
      <div className="pointer-events-none fixed inset-0 flex justify-center z-0">
        <div className="absolute top-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyber-lime/10 blur-[150px]" />
        <div className="absolute top-[40%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-electric-blue/10 blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-sunset-orange/10 blur-[150px]" />
      </div>

      <Navigation />
      
      <main className="relative z-10 flex flex-col items-center">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
