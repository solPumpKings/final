import React, { useEffect, useState } from 'react';
import { ArrowRight, FileText, Twitter } from 'lucide-react';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 pt-20 relative overflow-hidden">
      {/* Animated background grain */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#2d2d2d] to-transparent animate-pulse"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23a3a3a3%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%227%22%20cy%3D%227%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
      </div>

      {/* Vault particle animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#c4c4c4] rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-[#a3a3a3] rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-[#c4c4c4] rounded-full opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className={`space-y-8 transition-all duration-1500 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h1 className="text-5xl md:text-7xl font-bold text-[#e4e4e4] leading-tight">
            Rule the
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e4e4e4] to-[#c4c4c4]">
              Pump Leaderboard
            </span>
          </h1>
          
          <p className={`text-xl md:text-2xl text-[#a3a3a3] max-w-2xl mx-auto leading-relaxed transition-all duration-1500 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '300ms' }}>
            Real-time stream overlay showing top pump.fun token buyers. Create FOMO, drive competition, and watch your viewers ape harder to claim their spot on the leaderboard.
          </p>
          
          <div className={`flex flex-col sm:flex-row gap-4 justify-center pt-8 transition-all duration-1500 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '600ms' }}>
            <a
              href="#download-section"
              className="group px-8 py-4 bg-[#e4e4e4] hover:bg-[#c4c4c4] text-[#1a1a1a] font-semibold rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(228,228,228,0.3)] flex items-center justify-center gap-2"
            >
              📦 Download Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="https://twitter.com/solpumpkings"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 border border-[#a3a3a3] hover:border-[#c4c4c4] rounded-lg text-[#e4e4e4] font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(196,196,196,0.1)] flex items-center justify-center gap-2"
            >
              <Twitter className="w-5 h-5" />
              Follow us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;