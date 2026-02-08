
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import AIAssistant from './components/AIAssistant';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        
        {/* Quality stats bar */}
        <div className="bg-gray-900 py-10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-white mb-1">100%</div>
                <div className="text-gray-400 text-sm">Quality Guaranteed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">24h</div>
                <div className="text-gray-400 text-sm">Fast Turnaround</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">5.0</div>
                <div className="text-gray-400 text-sm">Customer Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">500+</div>
                <div className="text-gray-400 text-sm">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>

        <Services />
        <AIAssistant />
        
        {/* Testimonial preview */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <svg className="h-12 w-12 text-blue-200 mx-auto mb-6" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>
              <p className="text-2xl font-medium text-gray-900 leading-relaxed mb-8">
                "The sublimation prints we got for our staff t-shirts were incredible. The colors are vibrant even after multiple washes. Digital Globe is the best in Kinniya!"
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">AS</div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">Ahmed S.</div>
                  <div className="text-gray-500 text-sm">Local Business Owner</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
