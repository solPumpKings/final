import React, { useEffect, useRef, useState } from 'react';
import { FileText, ArrowRight } from 'lucide-react';

const CallToAction: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('down');
  const [lastScrollY, setLastScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else if (scrollDirection === 'up') {
          setIsVisible(false);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [scrollDirection]);

  return (
    <section ref={sectionRef} className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className={`space-y-8 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-6xl font-bold text-[#e4e4e4] leading-tight">
            Rule the leaderboard.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e4e4e4] to-[#c4c4c4]">
              Create the FOMO.
            </span>
          </h2>
          
          <p className={`text-xl text-[#a3a3a3] max-w-2xl mx-auto transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '300ms' }}>
            Transform your stream with competitive pump.fun leaderboards. 
            Start creating FOMO today.
          </p>
          
          <div className={`flex flex-col sm:flex-row gap-4 justify-center pt-8 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '600ms' }}>
            <a
              href="#download-section"
              className="group px-8 py-4 bg-[#e4e4e4] hover:bg-[#c4c4c4] text-[#1a1a1a] font-semibold rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(228,228,228,0.3)] flex items-center justify-center gap-2"
            >
              📦 Download Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;