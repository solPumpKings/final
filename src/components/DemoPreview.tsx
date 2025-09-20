import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, X } from 'lucide-react';

const DemoPreview: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('down');
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const closeFullscreen = () => {
    setIsFullscreen(false);
  };

  // Hide controls after 3 seconds of no mouse movement
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        if (isPlaying) setShowControls(false);
      }, 3000);
    };

    if (isFullscreen) {
      document.addEventListener('mousemove', handleMouseMove);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        clearTimeout(timeout);
      };
    }
  }, [isFullscreen, isPlaying]);

  return (
    <>
      <section id="demo" ref={sectionRef} className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-4xl md:text-5xl font-bold text-[#e4e4e4] mb-6">
              See PumpKings in Action
            </h2>
            <p className="text-xl text-[#a3a3a3] max-w-3xl mx-auto">
              Watch how PumpKings transforms your stream with real-time pump.fun leaderboards
            </p>
          </div>

          <div className={`max-w-4xl mx-auto transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '300ms' }}>
            <div className="relative bg-[#2d2d2d] border border-[#a3a3a3] rounded-xl overflow-hidden hover:border-[#c4c4c4] transition-all duration-500 hover:shadow-[0_0_30px_rgba(196,196,196,0.1)] group">
              {/* Video Container */}
              <div className="relative aspect-video bg-[#1a1a1a]">
                {/* Local demo video served from public/videos/demo.mp4 */}
                <video
                  ref={videoRef}
                  className="w-full h-full rounded-lg object-cover"
                  src="/videos/demo.mp4"
                  controls
                  muted={isMuted}
                  playsInline
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  aria-label="PumpKings Demo Video"
                >
                  Your browser does not support the video tag.
                </video>

              </div>

              {/* Video Info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#e4e4e4] mb-3">
                  PumpKings Live Demo
                </h3>
                <p className="text-[#a3a3a3] leading-relaxed">
                  Watch a complete walkthrough of PumpKings in action. See how the real-time leaderboard overlay 
                  integrates seamlessly with your stream, showing live pump.fun token buyer rankings and creating instant FOMO.
                </p>
              </div>
            </div>

            {/* Demo Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                {
                  title: "Real-time Updates",
                  description: "See live leaderboard updates as pump.fun transactions happen"
                },
                {
                  title: "Custom Branding",
                  description: "Learn how to customize the overlay to match your stream"
                },
                {
                  title: "FOMO Animations",
                  description: "Discover the animations that create maximum viewer engagement"
                }
              ].map((feature, index) => (
                <div
                  key={index}
                  className={`p-6 bg-[#2d2d2d] border border-[#a3a3a3] rounded-lg hover:border-[#c4c4c4] transition-all duration-500 hover:shadow-[0_0_20px_rgba(196,196,196,0.1)] ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${600 + index * 150}ms` }}
                >
                  <h4 className="text-lg font-semibold text-[#e4e4e4] mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-[#a3a3a3] text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default DemoPreview;