import React, { useEffect, useRef, useState } from 'react';
import { Blocks, Eye, Vault, Globe } from 'lucide-react';

const Features: React.FC = () => {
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

  const features = [
    {
      icon: Blocks,
      title: "Live Leaderboards",
      description: "Real-time rankings of top token buyers"
    },
    {
      icon: Eye,
      title: "Custom Branding",
      description: "Personalize overlay with your colors & logo"
    },
    {
      icon: Vault,
      title: "FOMO Animations",
      description: "Flashy effects when rankings change"
    },
    {
      icon: Globe,
      title: "Multi-Platform",
      description: "Works with OBS, Streamlabs, and more"
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e4e4e4] mb-6">
            Powerful Overlay Features
          </h2>
          <p className="text-xl text-[#a3a3a3] max-w-3xl mx-auto">
            Everything you need to create engaging pump.fun leaderboards for your stream
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`p-6 bg-[#2d2d2d] border border-[#a3a3a3] rounded-lg hover:border-[#c4c4c4] transition-all duration-500 hover:shadow-[0_0_20px_rgba(196,196,196,0.1)] group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <feature.icon className="w-10 h-10 text-[#c4c4c4] mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-lg font-semibold text-[#e4e4e4] mb-3">
                {feature.title}
              </h3>
              <p className="text-[#a3a3a3] text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;