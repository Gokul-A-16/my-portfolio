import React from 'react';
import { 
  GraduationCap, 
  Film, 
  Cpu, 
  Heart, 
  Workflow
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="section-with-motion relative overflow-hidden py-16 sm:py-24 bg-studio-900/60 border-b border-studio-800">
      <video className="section-motion-video" autoPlay muted loop playsInline aria-hidden="true"><source src="/images/contact-background.mp4" type="video/mp4" /></video>
      <div className="section-motion-overlay" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-studio-800">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-cinema-amber mb-1">
              <span className="w-2 h-2 rounded-full bg-cinema-amber" />
              <span>GET TO KNOW ME</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">
              About Me
            </h2>
          </div>
          <div className="mt-2 sm:mt-0 font-mono text-xs text-studio-400">
            <span>RAMCO INSTITUTE OF TECHNOLOGY · CSBS</span>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Photo & academic summary */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Photo frame */}
            <div className="relative rounded-2xl bg-studio-950 border border-studio-750 overflow-hidden p-2 group hover:border-cinema-amber/40 transition-all">
              
              <div className="flex justify-between items-center px-4 py-2 border-b border-studio-800/80 bg-studio-900/90 text-xs text-studio-400">
                <span className="flex items-center gap-1.5 text-cinema-amber">
                  <Film className="w-3.5 h-3.5" />
                  <span>CREATIVE JOURNEY</span>
                </span>
                <span className="text-studio-500">GOKUL</span>
              </div>

              {/* Photo Display / Placeholder */}
              <div className="relative aspect-[4/5] sm:aspect-square bg-studio-900 rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src={personalInfo.aboutPortraitPlaceholder}
                  alt="Gokul"
                  className="w-full h-full object-cover object-top sm:object-center filter contrast-105 group-hover:scale-102 transition-transform duration-500"
                  loading="lazy"
                />

              </div>

              <div className="p-3 bg-studio-950 flex items-center justify-between text-xs text-studio-400">
                <span>Student · Creator · Developer</span>
                <span className="text-emerald-400">Learning</span>
              </div>
            </div>

            {/* Creative Profile Card */}
            <div className="relative overflow-hidden rounded-2xl border border-studio-800 bg-studio-950/70 p-6">
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cinema-cyan/10 blur-2xl" aria-hidden="true" />
              <div className="relative flex items-start justify-between gap-4 border-b border-studio-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cinema-amber/25 to-cinema-cyan/20 border border-cinema-amber/35 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-cinema-amber" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Creative Profile</h3>
                    <p className="text-xs font-mono text-cinema-cyan">Ideas. Purpose. Progress.</p>
                  </div>
                </div>
                <span className="h-2 w-2 mt-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" title="Active learner" />
              </div>

              <div className="relative mt-5 space-y-3 text-xs sm:text-sm">
                <div className="rounded-xl border border-cinema-amber/20 bg-cinema-amber/5 px-4 py-3">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-cinema-amber">Focus</span>
                  <span className="mt-1 block font-semibold text-studio-100">Creativity &amp; Learning</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="border-l-2 border-cinema-cyan/70 pl-3">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-studio-500">Department</span>
                    <span className="mt-1 block leading-snug text-studio-200">Computer Science and Business Systems</span>
                  </div>
                  <div className="border-l-2 border-cinema-amber/70 pl-3">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-studio-500">Location</span>
                    <span className="mt-1 block leading-snug text-studio-200">Rajapalayam, Tamil Nadu, India</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Bio Narrative, Synergy of Edit & Tech, and Interests */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* The Creative Narrative */}
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-studio-850 border border-studio-700 text-xs font-mono text-cinema-amber">
                <Workflow className="w-3.5 h-3.5" />
                <span>DIRECTOR'S STATEMENT & NARRATIVE</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cinema-amber via-cinema-gold to-cinema-cyan">
                    Curiosity in mind. Purpose in action.
                  </span>
                </h3>
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-1 w-12 rounded-full bg-cinema-amber" />
                  <span className="h-1 w-5 rounded-full bg-cinema-cyan" />
                  <span className="h-px w-20 bg-studio-700" />
                </div>
              </div>

              <div className="space-y-4 text-studio-300 text-sm sm:text-base leading-relaxed">
                {personalInfo.aboutBio.map((paragraph, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Synergy Feature: Cut & Code Comparison */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              
              {/* Creative Editing Philosophy */}
              <div className="p-5 rounded-xl bg-studio-950/80 border border-studio-800 hover:border-cinema-amber/40 transition-colors space-y-3">
                <div className="flex items-center space-x-2 text-cinema-amber">
                  <Film className="w-4 h-4" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">The Creative Editor</span>
                </div>
                <p className="text-xs sm:text-sm text-studio-300 leading-relaxed">
                  Focusing on the unseen architecture of video: pace, sound dynamics, narrative friction, and mood-setting color grading that keeps audiences engaged down to the millisecond.
                </p>
              </div>

              {/* Development mindset */}
              <div className="p-5 rounded-xl bg-studio-950/80 border border-studio-800 hover:border-cinema-cyan/40 transition-colors space-y-3">
                <div className="flex items-center space-x-2 text-cinema-cyan">
                  <Cpu className="w-4 h-4" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">Design &amp; Development</span>
                </div>
                <p className="text-xs sm:text-sm text-studio-300 leading-relaxed">
                  Grounded in computational logic, systematic problem solving, business systems architecture, and web development to build resilient, elegant software.
                </p>
              </div>

            </div>

            {/* Core Interests Tags */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-2 text-xs font-mono text-studio-400">
                <Heart className="w-3.5 h-3.5 text-cinema-rec" />
                <span className="uppercase tracking-wider">Core Creative & Technical Interests</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {personalInfo.interests.map((interest, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-studio-850 border border-studio-750 text-xs font-medium text-studio-200 hover:border-cinema-amber/50 hover:bg-studio-800 transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
