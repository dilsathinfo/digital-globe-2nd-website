
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-20 pb-32 overflow-hidden bg-white">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-wrap items-center -mx-4">
          <div className="w-full lg:w-1/2 px-4 mb-16 lg:mb-0">
            <span className="inline-block py-1 px-3 mb-4 text-xs font-semibold text-blue-600 bg-blue-50 rounded-full uppercase">Premium Printing Solutions</span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
              Transforming Ideas into <span className="text-blue-600">Perfect Prints.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
              From business cards to massive banners, Digital Globe delivers precision and quality for all your personal and corporate printing needs in Kinniya.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#services" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition transform hover:-translate-y-1 shadow-xl">
                Explore Services
              </a>
              <a href="#contact" className="bg-gray-100 text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition">
                Get a Quote
              </a>
            </div>
          </div>
          <div className="w-full lg:w-1/2 px-4">
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/printing-hero/800/600" 
                alt="Modern Printing" 
                className="rounded-3xl shadow-2xl relative z-10 object-cover w-full h-[400px] md:h-[500px]"
              />
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse delay-700"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
