import React, { useEffect, useRef, useState } from 'react';
import { Monitor, Zap, Users } from 'lucide-react';

const HowItWorks: React.FC = () => {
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

  const steps = [
    {
      icon: Monitor,
      title: "1. Add to OBS",
      description: "Simply add the overlay URL as a browser source in OBS or Streamlabs"
    },
    {
      icon: Zap,
      title: "2. Configure Token",
      description: "Enter the pump.fun token address you want to track"
    },
    {
      icon: Users,
      title: "3. Watch the FOMO",
      description: "Live leaderboard updates create competition as viewers ape to climb ranks"
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e4e4e4] mb-6">
            How It Works
          </h2>
          <p className="text-xl text-[#a3a3a3] max-w-3xl mx-auto">
            Get your competitive pump.fun leaderboard running in minutes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="p-8 bg-[#2d2d2d] border border-[#a3a3a3] rounded-lg hover:border-[#c4c4c4] transition-all duration-500 hover:shadow-[0_0_20px_rgba(196,196,196,0.1)] group">
                <div className="w-16 h-16 mx-auto mb-6 bg-[#1a1a1a] border border-[#a3a3a3] rounded-full flex items-center justify-center group-hover:border-[#c4c4c4] transition-colors duration-300">
                  <step.icon className="w-8 h-8 text-[#c4c4c4] group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-[#e4e4e4] mb-4">{step.title}</h3>
                <p className="text-[#a3a3a3] leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-[#a3a3a3]"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;