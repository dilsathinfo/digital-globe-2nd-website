
import React, { useState } from 'react';
import { getPrintConsultation } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse('');
    const result = await getPrintConsultation(query);
    setResponse(result);
    setLoading(false);
  };

  return (
    <section id="ai-assistant" className="py-24 bg-blue-600 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-wrap lg:flex-nowrap">
          <div className="w-full lg:w-1/3 bg-blue-50 p-10 flex flex-col justify-center">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">AI Print Assistant</h3>
            <p className="text-gray-600 leading-relaxed">
              Not sure which printing method to choose? Tell our AI what you're making, and it will recommend the best solution from our catalog.
            </p>
          </div>
          
          <div className="w-full lg:w-2/3 p-10 bg-white">
            <form onSubmit={handleSubmit} className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-2">What are you planning to print?</label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. I want to print durable stickers for my car"
                  className="flex-grow bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                />
                <button 
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center min-w-[120px]"
                >
                  {loading ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : 'Ask AI'}
                </button>
              </div>
            </form>

            {response && (
              <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100 animate-fadeIn">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">AI</div>
                  <div>
                    <p className="text-gray-800 leading-relaxed italic">"{response}"</p>
                  </div>
                </div>
              </div>
            )}
            
            {!response && !loading && (
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setQuery('I need wedding cards')} className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-full transition">"I need wedding cards"</button>
                <button onClick={() => setQuery('How to print on t-shirts?')} className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-full transition">"How to print on t-shirts?"</button>
                <button onClick={() => setQuery('Need business cards fast')} className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-full transition">"Need business cards fast"</button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 transform origin-bottom"></div>
    </section>
  );
};

export default AIAssistant;
