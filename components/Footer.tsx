
import React from 'react';
import { CONTACT_DETAILS } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-between items-center mb-12">
          <div className="w-full md:w-auto mb-8 md:mb-0">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">DG</div>
              <span className="text-xl font-bold tracking-tight">DIGITAL<span className="text-blue-500">GLOBE</span></span>
            </div>
            <p className="text-gray-400 max-w-xs">Your trusted partner for high-quality printing services in Kinniya and beyond.</p>
          </div>
          
          <div className="flex gap-8">
            <a href="#" className="text-gray-400 hover:text-white transition">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-white transition">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-white transition">WhatsApp</a>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-wrap justify-between text-sm text-gray-500">
          <p>© {currentYear} {CONTACT_DETAILS.name}. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
