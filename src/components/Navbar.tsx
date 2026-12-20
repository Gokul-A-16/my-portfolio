import React, { useEffect, useState } from 'react';
import { Award, Code2, Download, Image as ImageIcon, Mail, Menu, Sliders, User, X, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  useEffect(() => {
    const handleScroll = () => {
      for (const id of ['contact', 'gallery', 'achievements', 'skills', 'projects', 'showcase', 'education', 'about', 'hero']) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 150) { setActiveSection(id); break; }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true }); handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
    { name: 'About', href: '#about', id: 'about', icon: User }, { name: 'Education', href: '#education', id: 'education', icon: GraduationCap },
    { name: 'Projects', href: '#projects', id: 'projects', icon: Code2 }, { name: 'Skills', href: '#skills', id: 'skills', icon: Sliders },
    { name: 'Achievements', href: '#achievements', id: 'achievements', icon: Award }, { name: 'Gallery', href: '#gallery', id: 'gallery', icon: ImageIcon }, { name: 'Contact', href: '#contact', id: 'contact', icon: Mail },
  ];
  return <header className="fixed top-0 left-0 right-0 z-50 bg-studio-950/85 backdrop-blur-xl border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <a href="#hero" className="flex items-center gap-2.5 group rounded-lg"><img src="/images/brand-avatar.png" alt="Gokul creative avatar" className="w-9 h-9 rounded-full object-cover border border-cinema-amber/50" /><span><span className="block font-display font-extrabold tracking-wider text-white group-hover:text-cinema-gold transition-colors">GOKUL</span><span className="hidden sm:block text-[10px] uppercase tracking-[0.18em] text-studio-400">Creative portfolio</span></span></a>
      <nav className="hidden lg:flex items-center gap-1">{navLinks.map(({ icon: Icon, ...link }) => <a key={link.id} href={link.href} className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs transition-colors ${activeSection === link.id ? 'text-cinema-gold bg-white/10' : 'text-studio-300 hover:text-white hover:bg-white/5'}`}><Icon className="w-3.5 h-3.5" />{link.name}</a>)}</nav>
      <div className="flex items-center gap-2"><a href={personalInfo.resumeUrl} target="_blank" rel="noreferrer" className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cinema-amber text-studio-950 text-xs font-bold hover:bg-cinema-gold transition-colors"><Download className="w-3.5 h-3.5" />This is my resume</a><button type="button" onClick={() => setMobileMenuOpen(open => !open)} className="lg:hidden p-2 rounded-lg text-studio-200 hover:bg-white/10" aria-label="Toggle navigation">{mobileMenuOpen ? <X /> : <Menu />}</button></div>
    </div>
    {mobileMenuOpen && <nav className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto px-4 pb-5 pt-2 bg-studio-950/95 border-t border-white/10 grid gap-1">{navLinks.map(({ icon: Icon, ...link }) => <a key={link.id} href={link.href} onClick={() => setMobileMenuOpen(false)} className={`flex items-center gap-3 p-3 rounded-lg text-sm ${activeSection === link.id ? 'bg-white/10 text-cinema-gold' : 'text-studio-200'}`}><Icon className="w-4 h-4" />{link.name}</a>)}<a href={personalInfo.resumeUrl} target="_blank" rel="noreferrer" onClick={() => setMobileMenuOpen(false)} className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-lg bg-cinema-amber px-3 py-3 text-sm font-bold text-studio-950"><Download className="w-4 h-4" />This is my resume</a></nav>}
  </header>;
};
