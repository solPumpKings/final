import React from 'react';
import { Twitter, FileText } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-4 border-t border-[#a3a3a3]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border-2 border-[#a3a3a3] rounded-full flex items-center justify-center relative">
              <div className="text-[#e4e4e4] font-bold text-sm">👑</div>
            </div>
            <span className="text-xl font-bold text-[#e4e4e4]">PumpKings</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a
              href="https://twitter.com/solpumpkings"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#a3a3a3] hover:text-[#c4c4c4] transition-colors duration-300"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-[#a3a3a3] text-center">
          <p className="text-[#a3a3a3] text-sm">
            © 2025 PumpKings. Rule the pump.fun leaderboards.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;