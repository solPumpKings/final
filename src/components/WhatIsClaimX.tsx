import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Shield, Zap } from 'lucide-react';

const WhatIsClaimX: React.FC = () => {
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
    <section id="what-is-claimx" ref={sectionRef} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e4e4e4] mb-6">
            The Ultimate Stream Overlay
          </h2>
          <p className="text-xl text-[#a3a3a3] max-w-4xl mx-auto leading-relaxed">
            PumpKings transforms your stream with real-time pump.fun token leaderboards. Show top buyers, create FOMO, and watch your viewers compete to claim their spot on the rankings. The perfect tool for crypto streamers who want to drive engagement and boost viewer participation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: "Real-time Rankings",
              description: "Live leaderboards showing top pump.fun token buyers by SOL spent or number of buys"
            },
            {
              icon: Cpu,
              title: "Stream Integration",
              description: "Plug-and-play overlay for OBS, Streamlabs, and all major streaming platforms"
            },
            {
              icon: Zap,
              title: "Flashy Animations",
              description: "Eye-catching animations when viewers climb the ranks, creating maximum FOMO"
            }
          ].map((item, index) => (
            <div
              key={index}
              className={`p-8 bg-[#2d2d2d] border border-[#a3a3a3] rounded-lg hover:border-[#c4c4c4] transition-all duration-500 hover:shadow-[0_0_20px_rgba(196,196,196,0.1)] group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <item.icon className="w-12 h-12 text-[#c4c4c4] mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-semibold text-[#e4e4e4] mb-4">{item.title}</h3>
              <p className="text-[#a3a3a3] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIsClaimX;