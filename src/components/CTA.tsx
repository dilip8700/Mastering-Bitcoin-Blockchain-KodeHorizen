import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-20 w-64 h-64 bg-blue-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-blue-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center space-x-3 bg-blue-primary/20 text-blue-primary px-8 py-4 rounded-full mb-10 border border-blue-primary/30 animate-fade-in">
            <Sparkles className="w-5 h-5" />
            <span className="font-bold text-lg">Limited Time Offer</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight animate-slide-up">
            Start your journey with
            <br />
            <span className="text-transparent bg-gradient-to-r from-blue-primary to-blue-secondary bg-clip-text">
              KodeHorizen today!
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-300/90 mb-16 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Join hundreds of students who have transformed their careers with our expert-led workshops and practical training programs.
          </p>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <button className="group bg-blue-primary hover:bg-blue-secondary text-white px-12 py-6 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-primary/30 flex items-center space-x-4">
              <span>Join Workshop Now</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-primary mb-2">Only ₹299</div>
              <div className="text-gray-400/90 text-lg">Limited seats available</div>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <div className="bg-navy-700/30 rounded-2xl p-8 border border-navy-600/50 hover:border-blue-primary/50 transition-all duration-300">
              <div className="text-2xl md:text-3xl font-bold text-blue-primary mb-3">Live Training</div>
              <div className="text-gray-300/90 text-lg">Interactive sessions with Q&A</div>
            </div>
            <div className="bg-navy-700/30 rounded-2xl p-8 border border-navy-600/50 hover:border-blue-secondary/50 transition-all duration-300">
              <div className="text-2xl md:text-3xl font-bold text-blue-secondary mb-3">Lifetime Access</div>
              <div className="text-gray-300/90 text-lg">Recording & materials forever</div>
            </div>
            <div className="bg-navy-700/30 rounded-2xl p-8 border border-navy-600/50 hover:border-blue-primary/50 transition-all duration-300">
              <div className="text-2xl md:text-3xl font-bold text-blue-primary mb-3">Certificate</div>
              <div className="text-gray-300/90 text-lg">Industry-recognized completion</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;