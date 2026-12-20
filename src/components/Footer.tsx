import React from 'react';
import { 
  Mail, 
  Phone, 
  MessageCircle, 
  ArrowUp, 
  Film, 
  Sparkles, 
  ExternalLink
} from 'lucide-react';
import { socialLinks } from '../data/portfolioData';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Build valid direct WhatsApp URL
  // WhatsApp requires country code + phone without '+' or hyphens, e.g. 919876543210
  const cleanWhatsappNumber = socialLinks.whatsappNumber.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsappNumber}?text=${encodeURIComponent(socialLinks.whatsappMessage)}`;

  const socialChannels = [
    {
      name: 'GitHub',
      label: 'Source & Code Repositories',
      href: socialLinks.github,
      icon: GithubIcon,
      color: 'hover:text-white hover:border-white/50',
      badge: 'DEV PROFILE'
    },
    {
      name: 'Instagram',
      label: 'Reels, Edits & Visual Stills',
      href: socialLinks.instagram,
      icon: InstagramIcon,
      color: 'hover:text-pink-400 hover:border-pink-500/50',
      badge: 'CREATIVE'
    },
    {
      name: 'WhatsApp',
      label: 'Direct Instant Chat',
      href: whatsappUrl,
      icon: MessageCircle,
      color: 'hover:text-emerald-400 hover:border-emerald-500/50',
      badge: 'DIRECT CHAT'
    },
    {
      name: 'LinkedIn',
      label: 'Professional Network & CSBS',
      href: socialLinks.linkedin,
      icon: LinkedinIcon,
      color: 'hover:text-blue-400 hover:border-blue-500/50',
      badge: 'ACADEMIC'
    },
    {
      name: 'Email',
      label: 'Official Inquiries',
      href: `mailto:${socialLinks.email}`,
      icon: Mail,
      color: 'hover:text-cinema-amber hover:border-cinema-amber/50',
      badge: 'DIRECT MAIL'
    },
  ];

  return (
    <footer className="relative bg-studio-950 border-t-2 border-studio-800 pt-20 pb-12 overflow-hidden">
      
      {/* Top Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-cinema-amber/10 to-transparent pointer-events-none blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. CONNECT WITH ME SECTION */}
        <div className="mb-16">
          <div className="relative text-center max-w-2xl mx-auto mb-10 space-y-3">
            <div className="absolute -inset-x-10 top-4 h-20 bg-cinema-amber/10 blur-3xl pointer-events-none" />
            <div className="relative inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-studio-900 border border-cinema-amber/30 text-xs font-mono text-cinema-amber">
              <Sparkles className="w-3.5 h-3.5" />
              <span>COMMUNICATION CHANNELS</span>
            </div>
            <h3 className="relative text-3xl sm:text-4xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-cinema-gold to-cinema-cyan">
              Connect With Me
            </h3>
            <p className="relative text-sm text-studio-400">
              Reach out via any of my platforms for project edits, freelance inquiries, or software discussions.
            </p>
            <div className="relative flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-studio-500">
              <span className="h-px w-10 bg-cinema-amber/60" />
              <span>Ideas start with a hello</span>
              <span className="h-px w-10 bg-cinema-cyan/60" />
            </div>
          </div>

          {/* Social Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {socialChannels.map((channel, idx) => {
              const Icon = channel.icon;
              return (
                <a
                  key={idx}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative overflow-hidden p-4 rounded-2xl bg-gradient-to-br from-studio-850 to-studio-950 border border-studio-800 ${channel.color} transition-all duration-300 group flex flex-col justify-between hover:scale-[1.03] hover:-translate-y-1 hover:shadow-[0_16px_30px_-16px_rgba(0,0,0,0.9)]`}
                >
                  <span className={`absolute top-0 left-0 h-1 w-full ${idx % 2 === 0 ? 'bg-gradient-to-r from-cinema-amber to-cinema-gold' : 'bg-gradient-to-r from-cinema-cyan to-emerald-400'}`} />
                  <div className="relative flex items-center justify-between mb-3 pt-1">
                    <div className="w-10 h-10 rounded-xl bg-studio-900 border border-studio-750 flex items-center justify-center text-studio-300 group-hover:text-cinema-amber group-hover:scale-110 transition-all">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-studio-950 text-studio-400 border border-studio-800">
                      {channel.badge}
                    </span>
                  </div>

                  <div className="relative">
                    <h4 className="text-base font-bold text-white flex items-center justify-between">
                      <span>{channel.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h4>
                    <p className="text-xs text-studio-400 mt-0.5">
                      {channel.label}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Direct Phone / Contact Badge */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-studio-400">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-cinema-amber" />
              <span>Contact Tel: <span className="text-studio-200">{socialLinks.phoneDisplay}</span></span>
            </span>
            <span className="text-studio-700">•</span>
            <span>WhatsApp Direct: <code className="text-cinema-emerald">wa.me/{cleanWhatsappNumber}</code></span>
          </div>
        </div>

        {/* 2. CINEMATIC END CREDIT FRAME: "CREATED BY GOKUL" */}
        <div className="pt-12 border-t border-studio-800/80">
          
          <div className="relative rounded-2xl bg-gradient-to-b from-studio-900 via-studio-950 to-studio-950 border border-studio-750 p-6 sm:p-8 overflow-hidden group hover:border-cinema-amber/50 transition-all duration-500">
            
            {/* Film Sprocket Perforations along top */}
            <div className="flex flex-col items-start gap-2 pb-4 mb-4 border-b border-studio-800/80 font-mono text-[11px] text-studio-400 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center space-x-2">
                <Film className="w-4 h-4 text-cinema-amber" />
                <span className="text-white font-bold tracking-widest uppercase">
                  END OF SEQUENCE // MASTER CUT 01
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-studio-500">
                <span>TC 00:04:12:18</span>
                <span className="text-emerald-400 font-semibold">[RENDER COMPLETE]</span>
              </div>
            </div>

            {/* Signature Slate Content */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-2">
              
              <div className="space-y-1 text-center md:text-left">
                <span className="text-xs font-mono text-cinema-amber uppercase tracking-widest block">
                  Original Creative Production
                </span>

                {/* The "Created by Gokul" Signature */}
                <div className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold tracking-tight text-white group-hover:text-cinema-amber transition-colors flex items-center justify-center md:justify-start gap-2">
                  <span>Created by</span>
                  <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-cinema-amber via-cinema-gold to-white">
                    GOKUL
                  </span>
                </div>

                <p className="text-xs text-studio-400 font-mono pt-1">
                  Computer Science and Business Systems · Ramco Institute of Technology
                </p>
              </div>

              {/* Scroll to Top Transport Button */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={scrollToTop}
                  className="px-4 py-2.5 rounded-xl bg-studio-850 hover:bg-studio-800 text-studio-200 border border-studio-700 hover:border-cinema-amber/50 flex items-center space-x-2 text-xs font-mono transition-all group/btn shadow-sm"
                  title="Rewind Timeline to Playhead Start"
                >
                  <ArrowUp className="w-4 h-4 text-cinema-amber group-hover/btn:-translate-y-0.5 transition-transform" />
                  <span>Rewind to Playhead 00:00:00:00</span>
                </button>
              </div>

            </div>

            {/* Bottom Slate Bar */}
            <div className="mt-6 pt-4 border-t border-studio-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-studio-500">
              <div>
                © {new Date().getFullYear()} Gokul. All Rights Reserved. Engineered with precision.
              </div>
              <div className="flex items-center space-x-3 text-studio-400">
                <span>FORMAT: 4K PRORES</span>
                <span>•</span>
                <span>AUDIO: 48kHz</span>
                <span>•</span>
                <span className="text-cinema-amber font-semibold">CSBS // RIT</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
};
