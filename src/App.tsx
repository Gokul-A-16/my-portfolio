import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { EditingShowcase } from './components/EditingShowcase.tsx';
import { TechnicalProjects } from './components/TechnicalProjects';
import { SkillsTools } from './components/SkillsTools';
import { AchievementsCertificates } from './components/AchievementsCertificates';
import { PhotoGallery } from './components/PhotoGallery.tsx';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PortfolioLoader } from './components/PortfolioLoader';
import { HolographicCursor } from './components/HolographicCursor';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const finishLoading = window.setTimeout(() => setIsLeaving(true), 4200);
    const removeLoader = window.setTimeout(() => setIsLoading(false), 4850);

    return () => {
      window.clearTimeout(finishLoading);
      window.clearTimeout(removeLoader);
    };
  }, []);

  return (
    <div className="min-h-screen bg-studio-950 text-studio-100 flex flex-col relative">
      <HolographicCursor />
      {isLoading && <PortfolioLoader isLeaving={isLeaving} />}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-1 w-full">
        <Hero />
        <About />
        <Education />
        <EditingShowcase />
        <TechnicalProjects />
        <SkillsTools />
        <AchievementsCertificates />
        <PhotoGallery />
        <Contact />
      </main>

      {/* Connect With Me & Cinematic Slate Footer */}
      <Footer />
    </div>
  );
};

export default App;
