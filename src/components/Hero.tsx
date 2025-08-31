import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen bg-navy-900 relative overflow-hidden flex items-start pt-32">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(43,184,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(43,184,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in">
            <span className="block mb-2">KodeHorizen</span>
            <span className="text-transparent bg-gradient-to-r from-blue-primary to-blue-secondary bg-clip-text">Learn, Build, Grow</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300/90 mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Making tech education simple, affordable, and career-focused.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <button className="group bg-blue-primary hover:bg-blue-secondary text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-primary/30 flex items-center space-x-3">
              <span>Join Our ₹299 Workshop</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button className="group border-2 border-blue-secondary/80 text-blue-secondary hover:bg-blue-secondary hover:text-navy-900 px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center space-x-3 hover:border-blue-secondary">
              <Play className="w-5 h-5" />
              <span>Watch Demo</span>
            </button>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-bold text-blue-primary mb-3 group-hover:scale-110 transition-transform duration-300">Expert</div>
              <div className="text-gray-300/90 text-lg">Industry Professionals</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-bold text-blue-secondary mb-3 group-hover:scale-110 transition-transform duration-300">4.5</div>
              <div className="text-gray-300/90 text-lg">Hours Live Training</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-bold text-blue-primary mb-3 group-hover:scale-110 transition-transform duration-300">₹299</div>
              <div className="text-gray-300/90 text-lg">Affordable Pricing</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;