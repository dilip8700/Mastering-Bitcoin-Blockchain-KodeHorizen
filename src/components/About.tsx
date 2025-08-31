import React from 'react';
import { Award, Users, Target } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-navy-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16 animate-fade-in">
            About KodeHorizen
          </h2>
          
          <div className="bg-navy-700/40 backdrop-blur-sm rounded-3xl p-10 md:p-16 border border-navy-600/50 shadow-2xl animate-slide-up">
            <p className="text-lg md:text-xl text-gray-300/90 leading-relaxed mb-8 text-center">
              KodeHorizen is a modern ed-tech initiative created to make <span className="text-blue-primary font-semibold">Cloud, DevOps, AI/ML, and Blockchain</span> learning accessible to everyone.
            </p>
            
            <p className="text-lg md:text-xl text-gray-300/90 leading-relaxed mb-10 text-center">
              Founded by a team of Certified DevOps & Cloud Engineers, KodeHorizen has helped numerous students build real-world projects and advance their careers in technology.
            </p>
            
            <div className="bg-gradient-to-r from-blue-primary/20 to-blue-secondary/20 rounded-2xl p-8 border border-blue-primary/30 text-center">
              <p className="text-2xl font-bold text-white mb-3">Our Mission</p>
              <p className="text-xl text-gray-200 font-medium">Affordable, Practical, and Career-Ready Learning</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center group animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-20 h-20 bg-blue-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-primary/30 transition-all duration-300 group-hover:scale-110">
                <Award className="w-10 h-10 text-blue-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Expert-Led</h3>
              <p className="text-gray-300/90 leading-relaxed">Certified professionals with industry experience</p>
            </div>
            
            <div className="text-center group animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="w-20 h-20 bg-blue-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-secondary/30 transition-all duration-300 group-hover:scale-110">
                <Users className="w-10 h-10 text-blue-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Community</h3>
              <p className="text-gray-300/90 leading-relaxed">Join our growing learning community</p>
            </div>
            
            <div className="text-center group animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <div className="w-20 h-20 bg-blue-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-primary/30 transition-all duration-300 group-hover:scale-110">
                <Target className="w-10 h-10 text-blue-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Career-Focused</h3>
              <p className="text-gray-300/90 leading-relaxed">Real-world projects and job-ready skills</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;