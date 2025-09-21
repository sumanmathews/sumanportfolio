import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-12 border-t border-slate-700">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div 
            onClick={scrollToTop}
            className="inline-block text-2xl font-bold mb-4 cursor-pointer hover:text-cyan-300 transition-colors duration-300 animate-logo-glow"
          >
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Suman
            </span>
          </div>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Software Developer passionate about creating innovative solutions and building amazing user experiences.
          </p>
          
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" />
            <span>by Suman • © 2025 All rights reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;