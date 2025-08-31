import React from 'react';
import { Mail, Phone, MessageCircle, Code2 } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-navy-900 border-t border-navy-700/50">
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-primary to-blue-secondary rounded-xl flex items-center justify-center shadow-lg">
                <Code2 className="w-7 h-7 text-white" />
              </div>
              <span className="text-3xl font-bold text-white tracking-tight">KodeHorizen</span>
            </div>
            <p className="text-gray-300/90 mb-8 leading-relaxed text-lg">
              Making tech education simple, affordable, and career-focused.
            </p>
            <div className="text-blue-secondary font-bold text-xl">
              Learn, Build, Grow
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">Contact</h3>
            <div className="space-y-6">
              <a 
                href="mailto:kodehorizen@gmail.com" 
                className="flex items-center space-x-4 text-gray-300/90 hover:text-blue-secondary transition-all duration-300 group text-lg"
              >
                <div className="w-10 h-10 bg-blue-primary/20 rounded-xl flex items-center justify-center group-hover:bg-blue-primary/30 transition-all duration-300">
                  <Mail className="w-5 h-5 text-blue-primary" />
                </div>
                <span>kodehorizen@gmail.com</span>
              </a>
              
              <a 
                href="tel:+919021096385" 
                className="flex items-center space-x-4 text-gray-300/90 hover:text-blue-secondary transition-all duration-300 group text-lg"
              >
                <div className="w-10 h-10 bg-blue-secondary/20 rounded-xl flex items-center justify-center group-hover:bg-blue-secondary/30 transition-all duration-300">
                  <Phone className="w-5 h-5 text-blue-secondary" />
                </div>
                <span>+91 9021096385</span>
              </a>
              
              <a 
                href="https://wa.me/919021096385" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-4 text-gray-300/90 hover:text-blue-secondary transition-all duration-300 group text-lg"
              >
                <div className="w-10 h-10 bg-blue-primary/20 rounded-xl flex items-center justify-center group-hover:bg-blue-primary/30 transition-all duration-300">
                  <MessageCircle className="w-5 h-5 text-blue-primary" />
                </div>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">Quick Links</h3>
            <div className="space-y-6">
              <a href="#about" className="block text-gray-300/90 hover:text-blue-secondary transition-all duration-300 text-lg font-medium">About Us</a>
              <a href="#workshops" className="block text-gray-300/90 hover:text-blue-secondary transition-all duration-300 text-lg font-medium">Workshops</a>
              <a href="#impact" className="block text-gray-300/90 hover:text-blue-secondary transition-all duration-300 text-lg font-medium">Student Impact</a>
              <button className="text-blue-primary hover:text-blue-secondary transition-all duration-300 font-bold text-lg">
                Join Workshop
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-navy-700/50 pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400/90 text-lg mb-6 md:mb-0">
              © 2025 KodeHorizen. All rights reserved.
            </p>
            <div className="flex space-x-8 text-lg text-gray-400/90">
              <a href="#" className="hover:text-blue-secondary transition-all duration-300 font-medium">Privacy Policy</a>
              <a href="#" className="hover:text-blue-secondary transition-all duration-300 font-medium">Terms of Service</a>
              <a href="#" className="hover:text-blue-secondary transition-all duration-300 font-medium">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;