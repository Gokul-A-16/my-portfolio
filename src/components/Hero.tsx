import React, { useState } from 'react';
import { 
  Play, 
  Award, 
  Mail, 
  Cpu, 
  MapPin, 
  GraduationCap, 
  Film,
  Camera,
  ChevronDown
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);
  const nameLetters = personalInfo.name.split('');

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] pt-24 pb-16 flex items-center justify-center overflow-hidden border-b border-studio-800"
    >
      {/* Personal photo backdrop with a cinematic dark treatment for legible content. */}
      <div
        className="absolute inset-0 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: "url('/images/hero-background.jpg')", backgroundPosition: 'center 58%' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-studio-950/75 pointer-events-none" aria-hidden="true" />

      {/* Background Studio Grid & Ambient Lighting */}
      <div className="absolute inset-0 safe-margins pointer-events-none opacity-40" />
      
      {/* Cinematic Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-96 h-96 bg-cinema-amber/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 w-96 h-96 bg-cinema-cyan/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Studio Frame Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Simple portfolio header */}
          <div className="flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-3 mb-8 pb-4 border-b border-white/15 text-xs">
          <div className="flex items-center space-x-2 text-studio-400">
            <span className="w-2.5 h-2.5 rounded-full bg-cinema-amber" />
            <span className="text-cinema-gold font-semibold uppercase tracking-[0.2em]">Gokul&apos;s Portfolio</span>
          </div>

          <span className="text-studio-300">Designing, learning &amp; building</span>
        </div>

        {/* Hero Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bold Typography, Titles, Institution & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Institution & Department Badges */}
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-studio-900/90 border border-cinema-amber/40 shadow-sm">
                <GraduationCap className="w-4 h-4 text-cinema-amber" />
                <span className="text-xs sm:text-sm font-medium text-studio-200">
                  {personalInfo.institution}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-studio-850 border border-studio-750 text-xs font-mono text-cinema-cyan">
                  <Cpu className="w-3.5 h-3.5 text-cinema-cyan" />
                  <span>{personalInfo.department}</span>
                </span>
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-studio-850 border border-studio-750 text-xs font-mono text-studio-300">
                  <MapPin className="w-3 h-3 text-studio-400" />
                  <span>{personalInfo.location}</span>
                </span>
              </div>
            </div>

            {/* Bold Name: "GOKUL" with Keyframe Sequence Entrance & Interactive Letter Hover */}
            <div className="space-y-2">
              <div className="flex items-center space-x-1 font-mono text-[11px] text-studio-500 tracking-wider">
                <span>[KEYFRAME IN]</span>
                <span className="text-cinema-amber">◆</span>
                <span className="w-16 h-[1px] bg-studio-700 inline-block" />
                <span>00:00:00:01</span>
              </div>

              <h1 
                className="font-display font-extrabold text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tighter text-white flex select-none"
                aria-label={personalInfo.name}
              >
                {nameLetters.map((letter, idx) => (
                  <span
                    key={idx}
                    onMouseEnter={() => setHoveredLetter(idx)}
                    onMouseLeave={() => setHoveredLetter(null)}
                    className={`inline-block transition-all duration-300 transform cursor-pointer relative ${
                      hoveredLetter === idx 
                        ? 'text-cinema-amber scale-110 -translate-y-2 drop-shadow-[0_10px_20px_rgba(245,166,35,0.4)]'
                        : 'hover:text-cinema-gold'
                    }`}
                    style={{
                      textShadow: hoveredLetter === idx 
                        ? '-2px 0 #FF334B, 2px 0 #00E5FF' 
                        : '0 4px 20px rgba(0,0,0,0.8)'
                    }}
                  >
                    {letter}
                    {/* Keyframe diamond marker underneath letter on hover */}
                    <span 
                      className={`absolute -bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 keyframe-diamond bg-cinema-amber transition-opacity duration-200 ${
                        hoveredLetter === idx ? 'opacity-100' : 'opacity-0'
                      }`} 
                    />
                  </span>
                ))}
              </h1>

              {/* Tagline / Roles */}
              <div className="flex min-w-0 items-start space-x-2 text-lg sm:items-center sm:text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cinema-amber via-cinema-gold to-white">
                <Film className="w-5 h-5 sm:w-6 sm:h-6 text-cinema-amber shrink-0" />
                <h2 className="min-w-0">{personalInfo.tagline}</h2>
              </div>
            </div>

            {/* Editable Supporting Bio & Philosophy */}
            <p className="text-sm sm:text-base text-studio-300 max-w-xl leading-relaxed font-normal">
              {personalInfo.bioShort}
            </p>

            {/* Dynamic Role Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {personalInfo.roles.map((role, idx) => (
                <span 
                  key={idx}
                  className="px-2.5 py-1 rounded bg-studio-900 border border-studio-750 text-xs font-medium text-studio-300 hover:border-cinema-amber/50 hover:text-white transition-colors"
                >
                  {role}
                </span>
              ))}
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap gap-3 sm:gap-4 pt-4">
              {/* Explore My Work (Main Primary CTA) */}
              <a
                href="#showcase"
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cinema-amber to-cinema-gold text-studio-950 font-bold text-sm sm:text-base shadow-[0_4px_20px_rgba(245,166,35,0.35)] hover:shadow-[0_6px_25px_rgba(245,166,35,0.5)] hover:scale-[1.02] active:scale-95 transition-all"
              >
                <Play className="w-4 h-4 fill-studio-950" />
                <span>Explore My Work</span>
              </a>

              {/* View Achievements */}
              <a
                href="#achievements"
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-studio-900 hover:bg-studio-850 text-studio-100 font-semibold text-sm sm:text-base border border-studio-700 hover:border-cinema-amber/50 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <Award className="w-4 h-4 text-cinema-amber" />
                <span>View Achievements</span>
              </a>

              {/* Contact Me */}
              <a
                href="#contact"
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-studio-900/60 hover:bg-studio-850 text-studio-300 hover:text-white font-medium text-sm sm:text-base border border-studio-800 hover:border-studio-600 transition-all"
              >
                <Mail className="w-4 h-4 text-studio-400" />
                <span>Contact Me</span>
              </a>
            </div>

          </div>

          {/* Right Column: Profile portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm sm:max-w-md relative group">
              
              <div className="relative rounded-3xl bg-studio-900/90 border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.65)] overflow-hidden transition-all duration-300 group-hover:border-cinema-amber/60">
                
                <div className="px-5 py-3 bg-studio-950/75 border-b border-white/10 flex items-center justify-between text-xs text-studio-300">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-cinema-amber" />
                    <span className="text-white font-semibold">Gokul</span>
                  </div>
                  <div className="flex items-center space-x-2 text-studio-400">
                    <span className="text-cinema-gold">Creative Portfolio</span>
                  </div>
                </div>

                {/* Aspect Ratio 4:5 Image Frame */}
                <div className="relative aspect-[4/5] bg-studio-950 overflow-hidden flex items-center justify-center">
                  
                  {/* Portrait image */}
                  <img
                    src={personalInfo.heroPortraitPlaceholder}
                    alt="Gokul - Graphic Designer and Software Developer"
                    className="w-full h-full object-cover object-center filter contrast-105 transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                  />

                  {/* Portrait label */}
                  <div className="absolute bottom-4 inset-x-4 py-3 px-3 rounded-xl bg-studio-950/85 backdrop-blur-md border border-white/15 text-center text-xs text-studio-300 opacity-90 group-hover:opacity-100 group-hover:border-cinema-amber/50 transition-all">
                    <div className="flex items-center justify-center space-x-1.5 text-cinema-amber font-semibold">
                      <Camera className="w-3.5 h-3.5" />
                      <span>GOKUL</span>
                    </div>
                    <span className="text-studio-400 text-[10px] block mt-0.5">
                      Poster Designer · Graphic Designer · Software Developer
                    </span>
                  </div>

                </div>

                <div className="px-5 py-3 bg-studio-950 border-t border-white/10 text-center text-xs text-studio-400">Learning through creative work and code</div>

              </div>

              {/* Decorative Film Strip Accents on sides */}
              <div className="absolute -bottom-4 -right-4 -z-10 w-full h-full rounded-2xl border border-studio-800 bg-studio-950/40 pointer-events-none" />
            </div>
          </div>

        </div>

        {/* Section Transition Bar / Timeline Ruler at base of Hero */}
        <div className="mt-14 pt-6 border-t border-studio-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-studio-500">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="text-cinema-amber font-bold">TIMELINE MARKERS:</span>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a href="#about" className="hover:text-cinema-amber transition-colors flex items-center space-x-1">
                  <span className="text-cinema-amber">◆</span>
                  <span>About</span>
                </a>
                <span>→</span>
                <a href="#showcase" className="hover:text-cinema-amber transition-colors flex items-center space-x-1">
                  <span className="text-cinema-amber">◆</span>
                  <span>Showcase</span>
                </a>
                <span>→</span>
                <a href="#projects" className="hover:text-cinema-amber transition-colors flex items-center space-x-1">
                  <span className="text-cinema-amber">◆</span>
                  <span>Projects</span>
                </a>
                <span>→</span>
                <a href="#achievements" className="hover:text-cinema-amber transition-colors flex items-center space-x-1">
                  <span className="text-cinema-amber">◆</span>
                  <span>Certificates</span>
                </a>
              </div>
            </div>

            <a 
              href="#about" 
              className="group inline-flex items-center space-x-1 text-studio-400 hover:text-white transition-colors self-start sm:self-auto"
            >
              <span>Scroll to Begin Sequence</span>
              <ChevronDown className="w-4 h-4 animate-bounce text-cinema-amber transition-transform duration-300 group-hover:translate-y-1 group-hover:drop-shadow-[0_0_8px_rgba(245,166,35,0.9)]" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
