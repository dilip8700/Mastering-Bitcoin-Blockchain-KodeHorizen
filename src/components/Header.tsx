import React from 'react';
import { Code2 } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy-900/95 backdrop-blur-md border-b border-navy-700/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-primary to-blue-secondary rounded-xl flex items-center justify-center shadow-lg">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">KodeHorizen</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-white/90 hover:text-blue-secondary transition-all duration-300 font-medium">About</a>
            <a href="#workshops" className="text-white/90 hover:text-blue-secondary transition-all duration-300 font-medium">Workshops</a>
            <a href="#impact" className="text-white/90 hover:text-blue-secondary transition-all duration-300 font-medium">Impact</a>
            <a href="#contact" className="text-white/90 hover:text-blue-secondary transition-all duration-300 font-medium">Contact</a>
          </nav>

          <button className="bg-blue-primary hover:bg-blue-secondary text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-primary/25">
            Join Workshop
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;