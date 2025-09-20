import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatIsClaimX from './components/WhatIsClaimX';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import TechnicalSpecs from './components/TechnicalSpecs';
import DemoPreview from './components/DemoPreview';
import UseCases from './components/UseCases';
import DownloadSection from './components/DownloadSection';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  if (loading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-[#e4e4e4] font-sans">
      <Navbar />
      <Hero />
      <WhatIsClaimX />
      <HowItWorks />
      <Features />
      <DemoPreview />
      <TechnicalSpecs />
      <UseCases />
      <DownloadSection />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;