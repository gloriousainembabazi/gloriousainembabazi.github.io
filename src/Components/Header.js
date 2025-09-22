import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
// Import your image - make sure the path is correct
import profilePic from '../Images/glorious.PNG'; 

const Header = ({ activeSection, scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = ['home', 'about', 'projects', 'contact'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          {/* Profile Picture and Name */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full border-2 border-purple-400 overflow-hidden bg-gray-600">
              <img 
                src={profilePic}  // Using imported image
                alt="Ainembabazi Glorious"
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error('Image failed to load');
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              {/* Fallback initial circle */}
              <div className="w-full h-full bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg hidden">
                AG
              </div>
            </div>
            <div className="text-xl font-bold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
              Ainembabazi Glorious
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize hover:text-purple-300 transition-colors duration-300 ${
                  activeSection === item ? 'text-purple-300' : 'text-white/80'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white/80 hover:text-purple-300 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 space-y-4 bg-black/40 rounded-lg backdrop-blur-lg">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  scrollToSection(item);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 capitalize hover:text-purple-300 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;