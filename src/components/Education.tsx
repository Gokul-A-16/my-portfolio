import React from 'react';
import { BookOpen, CheckCircle2, GraduationCap, School } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Education: React.FC = () => (
  <section id="education" className="section-with-motion relative overflow-hidden py-24 bg-studio-950 border-b border-studio-800">
    <video className="section-motion-video certificates-motion-video" autoPlay muted loop playsInline aria-hidden="true"><source src="/images/certificates-background.mp4" type="video/mp4" /></video>
    <div className="section-motion-overlay" aria-hidden="true" />
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-studio-800">
        <div><div className="flex items-center gap-2 text-xs font-mono text-cinema-amber mb-1"><GraduationCap className="w-3.5 h-3.5" /> EDUCATION JOURNEY</div><h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">Education</h2><p className="text-studio-400 text-sm sm:text-base mt-2">My academic path—from school foundations to my current CSBS degree.</p></div>
        <span className="mt-4 md:mt-0 font-mono text-xs text-cinema-cyan">LEARNING · BUILDING · GROWING</span>
      </div>
      <div className="relative grid gap-6 lg:grid-cols-3 before:absolute before:top-9 before:left-[12%] before:right-[12%] before:h-px before:bg-gradient-to-r before:from-transparent before:via-cinema-amber/60 before:to-transparent">
        {personalInfo.educationTrack.map((item, index) => { const isCurrent = index === 0; return <article key={item.degree} className={`relative rounded-2xl border p-6 pt-10 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-2 ${isCurrent ? 'bg-cinema-amber/10 border-cinema-amber/50' : 'bg-studio-900/80 border-studio-700'}`}>
          <span className={`absolute top-4 left-6 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider ${isCurrent ? 'border-cinema-amber/50 text-cinema-gold bg-cinema-amber/10' : 'border-cinema-cyan/40 text-cinema-cyan bg-cinema-cyan/10'}`}>{isCurrent ? <GraduationCap className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}{item.status}</span>
          <div className={`mb-5 grid h-12 w-12 place-items-center rounded-xl border ${isCurrent ? 'border-cinema-amber/40 bg-cinema-amber/15 text-cinema-amber' : 'border-cinema-cyan/35 bg-cinema-cyan/10 text-cinema-cyan'}`}>{isCurrent ? <BookOpen className="w-6 h-6" /> : <School className="w-6 h-6" />}</div>
          <h3 className="text-xl font-bold text-white">{item.degree}</h3><p className="mt-2 text-sm font-mono text-cinema-gold">{item.institution}</p><p className="mt-4 text-sm leading-relaxed text-studio-300">{item.description}</p>
        </article>; })}
      </div>
    </div>
  </section>
);
