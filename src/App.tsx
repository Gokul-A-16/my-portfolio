import React, { useCallback, useState } from 'react';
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
import { HolographicCursor } from './components/HolographicCursor';
import { PortfolioLoader } from './components/PortfolioLoader';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  const finishLoading = useCallback(() => {
    setIsLeaving(true);
    window.setTimeout(() => setIsLoading(false), 650);
  }, []);

  return (
    <div className="min-h-screen bg-studio-950 text-studio-100 flex flex-col relative">
      <HolographicCursor />
      {isLoading && <PortfolioLoader isLeaving={isLeaving} onEnded={finishLoading} />}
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
