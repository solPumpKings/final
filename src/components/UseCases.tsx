import React, { useEffect, useRef, useState } from 'react';
import { Users, UserCheck, Gamepad2, RotateCcw } from 'lucide-react';

const UseCases: React.FC = () => {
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

  const useCases = [
    {
      icon: Users,
      title: "Crypto Streamers",
      description: "Show live pump.fun leaderboards to create competition and drive viewer engagement"
    },
    {
      icon: UserCheck,
      title: "Token Promoters",
      description: "Display real-time buyer rankings to create FOMO and encourage more purchases"
    },
    {
      icon: Gamepad2,
      title: "Community Builders",
      description: "Gamify token launches with competitive leaderboards that reward top supporters"
    },
    {
      icon: RotateCcw,
      title: "Content Creators",
      description: "Add interactive elements to streams that keep viewers engaged and coming back"
    }
  ];

  return (
    <section id="use-cases" ref={sectionRef} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e4e4e4] mb-6">
            Perfect For
          </h2>
          <p className="text-xl text-[#a3a3a3] max-w-3xl mx-auto">
            Crypto streamers who want to boost engagement and create competitive FOMO
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className={`p-8 bg-[#2d2d2d] border border-[#a3a3a3] rounded-lg hover:border-[#c4c4c4] transition-all duration-500 hover:shadow-[0_0_20px_rgba(196,196,196,0.1)] group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#1a1a1a] rounded-lg">
                  <useCase.icon className="w-6 h-6 text-[#c4c4c4] group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#e4e4e4] mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-[#a3a3a3] leading-relaxed">
                    {useCase.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;