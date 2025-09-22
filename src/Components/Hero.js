import React from 'react';
import backgroundImage from '../Images/office-material2.jpg';
import "../index.css"; 


const Hero = ({ data, scrollToSection }) => {
  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative bg-cover bg-center bg-fixed"
      style={{ 
        backgroundImage: `url(${backgroundImage})`,
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-purple-900/50 to-black/70"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
          {data.name}
        </h1>
        <p className="text-xl md:text-2xl text-purple-200 mb-10 font-light">
          {data.title}
        </p>
        <button 
          onClick={() => scrollToSection('projects')}
          className="bg-purple-500 hover:bg-purple-600 px-10 py-4 rounded-lg text-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-purple-500/30"
        >
          View My Work
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-purple-300 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-purple-300 rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;