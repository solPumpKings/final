import React, { useState, useEffect } from 'react';
import { FileText, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['hero', 'what-is-claimx', 'demo', 'utility', 'use-cases'];
      const scrollPosition = window.scrollY + 100;
      
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'what-is-claimx', label: 'How It Works' },
    { id: 'demo', label: 'Watch Demo' },
    { id: 'use-cases', label: 'Use Cases' },
    { id: 'download-section', label: 'Download' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${
      isScrolled 
        ? 'bg-[#1a1a1a]/95 backdrop-blur-md border-b border-[#a3a3a3]/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="w-8 h-8 border-2 border-[#a3a3a3] rounded-full flex items-center justify-center relative">
              <div className="text-[#e4e4e4] font-bold text-sm">👑</div>
            </div>
            <span className="text-xl font-bold text-[#e4e4e4]">PumpKings</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative text-[#a3a3a3] hover:text-[#e4e4e4] transition-colors duration-300 ${
                  activeSection === item.id ? 'text-[#e4e4e4]' : ''
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#c4c4c4] rounded-full shadow-[0_0_8px_rgba(196,196,196,0.6)]"></div>
                )}
              </button>
            ))}
            <a
              href="https://solpumpkings.github.io/PumpKings-Docs/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#a3a3a3] hover:text-[#e4e4e4] transition-colors duration-300"
            >
              Docs
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#download-section"
              className="group px-6 py-2 bg-[#2d2d2d] hover:bg-[#3d3d3d] border border-[#a3a3a3] hover:border-[#c4c4c4] rounded-lg text-[#e4e4e4] font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(196,196,196,0.2)] flex items-center gap-2"
            >
              📦 Download
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#a3a3a3] hover:text-[#e4e4e4] transition-colors duration-300"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ease-out ${
          isMobileMenuOpen 
            ? 'max-h-96 opacity-100 border-t border-[#a3a3a3]/20' 
            : 'max-h-0 opacity-0'
        } overflow-hidden`}>
          <div className="py-4 space-y-4">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left text-[#a3a3a3] hover:text-[#e4e4e4] transition-colors duration-300 ${
                  activeSection === item.id ? 'text-[#e4e4e4]' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4">
              <a
                href="#download-section"
                className="inline-flex items-center gap-2 px-6 py-2 bg-[#2d2d2d] hover:bg-[#3d3d3d] border border-[#a3a3a3] hover:border-[#c4c4c4] rounded-lg text-[#e4e4e4] font-semibold transition-all duration-300"
              >
                📦 Download
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;