import React, { useEffect, useRef, useState } from 'react';
import { Code, Database, Lock, Cpu, Network, Timer, Shield, CheckCircle, DollarSign, FileText, Github, Zap } from 'lucide-react';

const TechnicalSpecs: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('down');
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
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

  const tabs = [
    {
      id: 'architecture',
      label: 'Architecture',
      icon: Cpu,
      content: {
        title: 'Modular ClaimNode Architecture',
        description: 'Built on Solana for maximum performance and composability',
        specs: [
          { label: 'Network', value: 'Solana', icon: Timer },
          { label: 'Language', value: 'Rust', icon: Network },
          { label: 'Framework', value: 'Anchor', icon: Zap },
          { label: 'Type', value: 'On-chain', icon: Database }
        ]
      }
    },
    {
      id: 'security',
      label: 'Security',
      icon: Lock,
      content: {
        title: 'Enterprise-Grade Security',
        description: 'Multi-layered security with zk-proofs and oracle verification',
        specs: [
          { label: 'Proof Systems', value: 'zk-SNARKs', icon: Shield },
          { label: 'Oracle Network', value: 'Chainlink', icon: Network },
          { label: 'Audit Status', value: 'Planned', icon: CheckCircle },
          { label: 'Open Source', value: 'MIT License', icon: Github }
        ]
      }
    },
    {
      id: 'integration',
      label: 'Integration',
      icon: Code,
      content: {
        title: 'Developer-First Integration',
        description: 'Simple APIs and SDKs for seamless protocol integration',
        specs: [
          { label: 'SDK Languages', value: 'JS/TS, Rust', icon: Code },
          { label: 'API Type', value: 'REST + RPC', icon: Database },
          { label: 'Documentation', value: 'Complete', icon: FileText },
          { label: 'Support', value: 'Community', icon: Github }
        ]
      }
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e4e4e4] mb-6">
            Technical Specifications
          </h2>
          <p className="text-xl text-[#a3a3a3] max-w-3xl mx-auto">
            Built for scale, security, and seamless integration
          </p>
        </div>

        {/* Tab Navigation */}
        <div className={`flex flex-col md:flex-row gap-4 mb-12 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '300ms' }}>
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(index)}
              className={`flex-1 p-4 rounded-lg border transition-all duration-300 flex items-center gap-3 ${
                activeTab === index
                  ? 'bg-[#2d2d2d] border-[#c4c4c4] shadow-[0_0_20px_rgba(196,196,196,0.1)]'
                  : 'bg-[#2d2d2d]/50 border-[#a3a3a3] hover:border-[#c4c4c4]'
              }`}
            >
              <tab.icon className={`w-5 h-5 ${
                activeTab === index ? 'text-[#c4c4c4]' : 'text-[#a3a3a3]'
              }`} />
              <span className={`font-semibold ${
                activeTab === index ? 'text-[#e4e4e4]' : 'text-[#a3a3a3]'
              }`}>
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className={`transition-all duration-500 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '600ms' }}>
          {tabs.map((tab, index) => (
            <div
              key={tab.id}
              className={`transition-all duration-500 ${
                activeTab === index ? 'opacity-100 block' : 'opacity-0 hidden'
              }`}
            >
              <div className="bg-[#2d2d2d] border border-[#a3a3a3] rounded-xl p-8">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#e4e4e4] mb-4">
                    {tab.content.title}
                  </h3>
                  <p className="text-lg text-[#a3a3a3]">
                    {tab.content.description}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {tab.content.specs.map((spec, specIndex) => (
                    <div
                      key={specIndex}
                      className="p-6 bg-[#1a1a1a] border border-[#a3a3a3] rounded-lg hover:border-[#c4c4c4] transition-all duration-300 hover:shadow-[0_0_15px_rgba(196,196,196,0.1)] group"
                    >
                      <spec.icon className="w-8 h-8 text-[#c4c4c4] mb-4 group-hover:scale-110 transition-transform duration-300" />
                      <div className="text-2xl font-bold text-[#e4e4e4] mb-2">
                        {spec.value}
                      </div>
                      <div className="text-sm text-[#a3a3a3]">
                        {spec.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalSpecs;