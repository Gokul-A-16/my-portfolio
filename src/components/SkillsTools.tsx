import React from 'react';
import { 
  Sliders, 
  Film, 
  Cpu, 
  Palette
} from 'lucide-react';
import { skillGroups } from '../data/portfolioData';

export const SkillsTools: React.FC = () => {
  return (
    <section id="skills" className="section-with-motion relative overflow-hidden py-24 bg-studio-950 border-b border-studio-800">
      <video className="section-motion-video" autoPlay muted loop playsInline aria-hidden="true"><source src="/images/contact-background.mp4" type="video/mp4" /></video>
      <div className="section-motion-overlay" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-studio-800">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-cinema-amber mb-1">
              <Sliders className="w-3.5 h-3.5 text-cinema-amber" />
              <span>SEQUENCE 04 // CAPABILITIES & INSTRUMENTATION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">
              Skills
            </h2>
            <p className="text-studio-400 text-sm sm:text-base mt-2 max-w-2xl">
              My programming, web-development, design, and everyday workflow skills.
            </p>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-studio-400">
            <span>FULLY CONFIGURABLE IN DATA FILE</span>
          </div>
        </div>

        {/* Distinct Skill Groups */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, groupIdx) => {
            const isEditingSuite = groupIdx === 1;
            const isTechnical = groupIdx === 2;

            return (
              <div
                key={groupIdx}
                className="rounded-2xl bg-studio-900/80 border border-studio-750 p-6 flex flex-col justify-between hover:border-studio-600 transition-all duration-300 shadow-xl"
              >
                <div>
                  {/* Group Header */}
                  <div className="pb-4 mb-6 border-b border-studio-800">
                    <div className="flex items-center space-x-2 font-mono text-xs text-cinema-amber mb-1">
                      {groupIdx === 0 && <Film className="w-4 h-4 text-cinema-amber" />}
                      {groupIdx === 1 && <Palette className="w-4 h-4 text-cinema-gold" />}
                      {groupIdx === 2 && <Cpu className="w-4 h-4 text-cinema-cyan" />}
                      <span className="uppercase tracking-wider">TRACK 0{groupIdx + 1}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white">
                      {group.category}
                    </h3>
                    <p className="text-xs text-studio-400 mt-1">
                      {group.subtitle}
                    </p>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-4">
                    {group.skills.map((skill, skillIdx) => (
                      <div
                        key={skillIdx}
                        className="p-3.5 rounded-xl bg-studio-950/70 border border-studio-800/80 hover:border-studio-700 transition-colors group"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-sm font-semibold text-studio-100 group-hover:text-white transition-colors">
                            {skill.name}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${
                            isTechnical
                              ? 'bg-cinema-cyan/15 text-cinema-cyan border border-cinema-cyan/30'
                              : isEditingSuite
                              ? 'bg-cinema-gold/15 text-cinema-gold border border-cinema-gold/30'
                              : 'bg-cinema-amber/15 text-cinema-amber border border-cinema-amber/30'
                          }`}>
                            {skill.level}
                          </span>
                        </div>

                        {skill.description && (
                          <p className="text-xs text-studio-400 leading-relaxed pt-0.5">
                            {skill.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Note */}
                <div className="pt-6 mt-6 border-t border-studio-800/80 flex items-center justify-between text-[11px] font-mono text-studio-500">
                  <span>TOOLSET VERIFIED</span>
                  <span className="text-emerald-400">● ACTIVE PIPELINE</span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
