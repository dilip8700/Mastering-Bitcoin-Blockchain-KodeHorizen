import React from 'react';
import { Star, Quote } from 'lucide-react';

const Impact: React.FC = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "DevOps Intern at TechCorp",
      content: "KodeHorizen made complex topics simple. The live mentoring and projects helped me land my internship.",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      role: "Blockchain Developer",
      content: "The Bitcoin workshop was incredible. I finally understood how blockchain actually works behind the scenes.",
      rating: 5
    },
    {
      name: "Anita Patel",
      role: "Cloud Engineer",
      content: "The teaching style is amazing. Practical, clear, and focused on real-world applications.",
      rating: 5
    }
  ];

  return (
    <section id="impact" className="py-20 bg-navy-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-6 animate-fade-in">
            Student Impact
          </h2>
          
          <div className="text-center mb-20 animate-slide-up">
            <p className="text-2xl md:text-3xl text-blue-secondary font-bold mb-6">
              Transforming careers in Cloud, DevOps, AI, and Blockchain
            </p>
            <div className="w-32 h-1.5 bg-gradient-to-r from-blue-primary to-blue-secondary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-navy-700/40 backdrop-blur-sm rounded-2xl p-8 border border-navy-600/50 hover:border-blue-primary/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <Quote className="w-8 h-8 text-blue-primary" />
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-blue-primary text-blue-primary" />
                    ))}
                  </div>
                </div>
                
                <blockquote className="text-gray-300/90 text-lg mb-8 leading-relaxed italic">
                  "{testimonial.content}"
                </blockquote>
                
                <div className="border-t border-navy-600/50 pt-6">
                  <p className="font-bold text-white text-lg">{testimonial.name}</p>
                  <p className="text-blue-secondary font-medium">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="bg-gradient-to-r from-blue-primary/15 to-blue-secondary/15 rounded-3xl p-10 md:p-12 border border-blue-primary/30 animate-slide-up" style={{ animationDelay: '0.8s' }}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-blue-primary mb-3">95%</div>
                <div className="text-gray-300/90 text-lg font-medium">Satisfaction Rate</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-blue-secondary mb-3">4.8</div>
                <div className="text-gray-300/90 text-lg font-medium">Average Rating</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-blue-primary mb-3">50+</div>
                <div className="text-gray-300/90 text-lg font-medium">Job Placements</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-blue-secondary mb-3">Expert</div>
                <div className="text-gray-300/90 text-lg font-medium">Industry Mentors</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;