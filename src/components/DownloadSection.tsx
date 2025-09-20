import React, { useEffect, useRef, useState } from 'react';
import { Download, Clock, Shield, CheckCircle, X } from 'lucide-react';

const DownloadSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('down');
  const [lastScrollY, setLastScrollY] = useState(0);
  const [downloadStep, setDownloadStep] = useState(0); // 0: initial, 1: rules, 2: waiting, 3: terms, 4: agreeing, 5: download
  const [countdown, setCountdown] = useState(30);
  const [agreeCountdown, setAgreeCountdown] = useState(5);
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

  // Countdown timer for waiting period
  useEffect(() => {
    if (downloadStep === 2 && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (downloadStep === 2 && countdown === 0) {
      setDownloadStep(3);
    }
  }, [downloadStep, countdown]);

  // Countdown timer for agreement period
  useEffect(() => {
    if (downloadStep === 4 && agreeCountdown > 0) {
      const timer = setTimeout(() => setAgreeCountdown(agreeCountdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (downloadStep === 4 && agreeCountdown === 0) {
      setDownloadStep(5);
    }
  }, [downloadStep, agreeCountdown]);

  const startDownload = () => {
    setDownloadStep(1);
  };

  const acceptRules = () => {
    setDownloadStep(2);
    setCountdown(30);
  };

  const acceptTerms = () => {
    setDownloadStep(4);
    setAgreeCountdown(5);
  };

  const closeModal = () => {
    setDownloadStep(0);
    setCountdown(30);
    setAgreeCountdown(5);
  };

  const finalDownload = () => {
    // Here you would trigger the actual download
    alert('Download started! (ZIP file would be downloaded here)');
    closeModal();
  };

  return (
    <section id="download-section" ref={sectionRef} className="py-20 px-4 border-t border-[#a3a3a3]/20">
      <div className="max-w-4xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e4e4e4] mb-6">
            Download PumpKings
          </h2>
          <p className="text-xl text-[#a3a3a3] max-w-3xl mx-auto">
            Get the complete overlay package and start creating FOMO on your stream
          </p>
        </div>

        <div className={`text-center transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '300ms' }}>
          <div className="p-12 bg-[#2d2d2d] border border-[#a3a3a3] rounded-xl hover:border-[#c4c4c4] transition-all duration-500 hover:shadow-[0_0_20px_rgba(196,196,196,0.1)] group max-w-2xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-8 bg-[#1a1a1a] border border-[#a3a3a3] rounded-full flex items-center justify-center group-hover:border-[#c4c4c4] transition-colors duration-300">
              <Download className="w-10 h-10 text-[#c4c4c4] group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-3xl font-bold text-[#e4e4e4] mb-6">
              PumpKings Overlay v1.0
            </h3>
            <p className="text-[#a3a3a3] mb-8 leading-relaxed text-lg">
              Complete stream overlay package with setup instructions, examples, and customization options
            </p>
            <button
              onClick={startDownload}
              className="px-12 py-4 bg-[#e4e4e4] hover:bg-[#c4c4c4] text-[#1a1a1a] font-bold text-lg rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(228,228,228,0.3)] flex items-center justify-center gap-3 mx-auto"
            >
              <Download className="w-6 h-6" />
              Download Now
            </button>
          </div>
        </div>
      </div>

      {/* Download Modal */}
      {downloadStep > 0 && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#2d2d2d] border border-[#a3a3a3] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-[#e4e4e4]">
                  {downloadStep === 1 && "Download Rules"}
                  {downloadStep === 2 && "Please Wait"}
                  {downloadStep === 3 && "Terms & Conditions"}
                  {downloadStep === 4 && "Finalizing..."}
                  {downloadStep === 5 && "Ready to Download"}
                </h3>
                <button
                  onClick={closeModal}
                  className="p-2 text-[#a3a3a3] hover:text-[#e4e4e4] transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Step 1: Rules */}
              {downloadStep === 1 && (
                <div className="space-y-6">
                  <div className="p-6 bg-[#1a1a1a] border border-[#a3a3a3] rounded-lg">
                    <h4 className="text-lg font-semibold text-[#e4e4e4] mb-4 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-[#c4c4c4]" />
                      Important Rules
                    </h4>
                    <ul className="space-y-3 text-[#a3a3a3]">
                      <li>• This software is for educational and entertainment purposes only</li>
                      <li>• Do not use for financial advice or investment recommendations</li>
                      <li>• Users are responsible for compliance with local regulations</li>
                      <li>• No warranty or guarantee of performance is provided</li>
                      <li>• Use at your own risk - cryptocurrency trading involves significant risk</li>
                      <li>• Respect pump.fun's terms of service and API limits</li>
                    </ul>
                  </div>
                  <button
                    onClick={acceptRules}
                    className="w-full px-8 py-4 bg-[#e4e4e4] hover:bg-[#c4c4c4] text-[#1a1a1a] font-semibold rounded-lg transition-all duration-300"
                  >
                    I Understand and Accept
                  </button>
                </div>
              )}

              {/* Step 2: Waiting */}
              {downloadStep === 2 && (
                <div className="space-y-6">
                  <div className="w-24 h-24 mx-auto bg-[#1a1a1a] border border-[#a3a3a3] rounded-full flex items-center justify-center">
                    <Clock className="w-12 h-12 text-[#c4c4c4] animate-pulse" />
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-[#e4e4e4] mb-2">{countdown}</div>
                    <p className="text-lg text-[#e4e4e4] mb-4">Preparing Download Package</p>
                    <p className="text-[#a3a3a3] mb-6">Please wait while we prepare your files...</p>
                  </div>
                  
                  <div className="space-y-3 text-sm text-[#a3a3a3]">
                    <div className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg">
                      <div className="w-2 h-2 bg-[#c4c4c4] rounded-full animate-pulse"></div>
                      <span>Compressing overlay files...</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg">
                      <div className="w-2 h-2 bg-[#c4c4c4] rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                      <span>Generating setup instructions...</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg">
                      <div className="w-2 h-2 bg-[#c4c4c4] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                      <span>Verifying package integrity...</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg">
                      <div className="w-2 h-2 bg-[#c4c4c4] rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                      <span>Preparing customization templates...</span>
                    </div>
                  </div>
                  
                  <div className="w-full bg-[#1a1a1a] rounded-full h-2">
                    <div 
                      className="bg-[#c4c4c4] h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${((30 - countdown) / 30) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Step 3: Terms */}
              {downloadStep === 3 && (
                <div className="space-y-6">
                  <div className="p-6 bg-[#1a1a1a] border border-[#a3a3a3] rounded-lg max-h-60 overflow-y-auto">
                    <h4 className="text-lg font-semibold text-[#e4e4e4] mb-4">Terms & Conditions</h4>
                    <div className="text-sm text-[#a3a3a3] space-y-3">
                      <p>By downloading and using PumpKings, you agree to the following terms:</p>
                      <p>1. <strong>License:</strong> This software is provided under a limited license for personal use only.</p>
                      <p>2. <strong>Liability:</strong> The developers are not liable for any financial losses incurred through use of this software.</p>
                      <p>3. <strong>Data:</strong> The software may collect anonymous usage statistics to improve performance.</p>
                      <p>4. <strong>Updates:</strong> Software may receive automatic updates. Users can opt out in settings.</p>
                      <p>5. <strong>Compliance:</strong> Users must comply with all applicable laws and regulations in their jurisdiction.</p>
                      <p>6. <strong>Termination:</strong> This license may be terminated at any time by uninstalling the software.</p>
                    </div>
                  </div>
                  <button
                    onClick={acceptTerms}
                    className="w-full px-8 py-4 bg-[#e4e4e4] hover:bg-[#c4c4c4] text-[#1a1a1a] font-semibold rounded-lg transition-all duration-300"
                  >
                    Accept Terms & Conditions
                  </button>
                </div>
              )}

              {/* Step 4: Agreeing */}
              {downloadStep === 4 && (
                <div className="space-y-6">
                  <div className="w-24 h-24 mx-auto bg-[#1a1a1a] border border-[#a3a3a3] rounded-full flex items-center justify-center">
                    <CheckCircle className="w-12 h-12 text-[#c4c4c4] animate-pulse" />
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-[#e4e4e4] mb-2">{agreeCountdown}</div>
                    <p className="text-lg text-[#e4e4e4] mb-4">Finalizing Download</p>
                    <p className="text-[#a3a3a3] mb-6">Processing your agreement...</p>
                  </div>
                  
                  <div className="space-y-3 text-sm text-[#a3a3a3]">
                    <div className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg">
                      <div className="w-2 h-2 bg-[#c4c4c4] rounded-full animate-pulse"></div>
                      <span>Validating license agreement...</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg">
                      <div className="w-2 h-2 bg-[#c4c4c4] rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                      <span>Generating download link...</span>
                    </div>
                  </div>
                  
                  <div className="w-full bg-[#1a1a1a] rounded-full h-2">
                    <div 
                      className="bg-[#c4c4c4] h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${((5 - agreeCountdown) / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}

{/* Step 5: Final Download */}
{downloadStep === 5 && (
  <div className="text-center space-y-6">
    <div className="w-24 h-24 mx-auto bg-[#1a1a1a] border border-[#c4c4c4] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(196,196,196,0.3)]">
      <Download className="w-12 h-12 text-[#c4c4c4]" />
    </div>
    <div>
      <h4 className="text-2xl font-bold text-[#e4e4e4] mb-2">Ready to Download!</h4>
      <p className="text-[#a3a3a3]">Your download is ready. Click below to start.</p>
    </div>
    {/* Updated Download Button */}
    <a
      href="https://mega.nz/file/W5oDRJKD#enRYyo6MkO_95mi4xsPmfYB6_RoSmAPZ8HTz_fr4uz4" // Replace this with your actual download link
      download="PumpKings.zip" // Optional: Makes the browser treat the link as a direct download
      className="px-12 py-4 bg-[#e4e4e4] hover:bg-[#c4c4c4] text-[#1a1a1a] font-bold text-lg rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(228,228,228,0.3)] flex items-center justify-center gap-3 mx-auto"
    >
      <Download className="w-6 h-6" />
      Download PumpKings.zip
    </a>
  </div>
       )}

            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default DownloadSection;