
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">DG</div>
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">DIGITAL<span className="text-blue-600">GLOBE</span></span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-600 hover:text-blue-600 font-medium transition">Home</a>
            <a href="#services" className="text-gray-600 hover:text-blue-600 font-medium transition">Services</a>
            <a href="#ai-assistant" className="text-gray-600 hover:text-blue-600 font-medium transition">AI Help</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600 font-medium transition">Contact</a>
          </div>
          <a 
            href="https://wa.me/94774134984" 
            target="_blank" 
            className="bg-blue-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
          >
            Order Now
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
