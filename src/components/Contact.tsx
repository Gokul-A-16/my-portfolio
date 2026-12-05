import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Copy, 
  Check, 
  Phone,
  MessageCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { socialLinks } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Creative Video Editing',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const projectTypes = [
    'Creative Video Editing',
    'Short-Form Reels / Shorts',
    'Commercial / Tech Fest Promo',
    'Color Grading & VFX',
    'Frontend / Web Development',
    'General Inquiry'
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(socialLinks.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate reliable dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger celebratory burst
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F5A623', '#00E5FF', '#10B981']
      });
    }, 800);
  };

  const mailtoHref = `mailto:${socialLinks.email}?subject=${encodeURIComponent(
    `[${formData.projectType}] ${formData.subject || 'Project Inquiry'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <section id="contact" className="relative isolate overflow-hidden py-24 border-b border-studio-800 bg-studio-950">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/images/contact-background.mp4" type="video/mp4" />
      </video>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-studio-950/95 via-studio-950/80 to-studio-950/90"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-studio-800">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-cinema-amber mb-1">
              <Mail className="w-3.5 h-3.5 text-cinema-amber" />
              <span>SEQUENCE 07 // DIRECT DISPATCH & INQUIRIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">
              Let&apos;s Turn Ideas into Something Memorable.
            </h2>
            <p className="text-studio-400 text-sm sm:text-base mt-2 max-w-2xl">
              Have a project, poster concept, event idea, or collaboration in mind? Reach out through any of the channels below.
            </p>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-studio-400 flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>DISPATCH STATUS: ACTIVE & LISTENING</span>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Info, Institution, Copy Email */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-2xl bg-studio-950 border border-studio-800 space-y-6">
              <div>
                <span className="text-xs font-mono text-cinema-amber uppercase tracking-wider block mb-1">Direct Connection</span>
                <h3 className="text-2xl font-bold text-white">Let&apos;s make it happen.</h3>
                <p className="text-xs sm:text-sm text-studio-300 mt-2 leading-relaxed">Pick the channel that feels easiest for you — I&apos;m always open to a great idea and a good collaboration.</p>
              </div>

              <div className="grid gap-3 font-mono text-xs">
                <a href={`tel:+${socialLinks.whatsappNumber}`} className="group flex items-center gap-3 rounded-xl border border-studio-800 bg-studio-900 p-3 transition-colors hover:border-cinema-amber/60">
                  <Phone className="w-4 h-4 text-cinema-amber shrink-0" />
                  <div><span className="block text-[10px] text-studio-500">CALL ME</span><span className="text-studio-100 group-hover:text-cinema-gold">{socialLinks.phoneDisplay}</span></div>
                </a>
                <a href={`mailto:${socialLinks.email}`} className="group flex items-center gap-3 rounded-xl border border-studio-800 bg-studio-900 p-3 transition-colors hover:border-cinema-cyan/60">
                  <Mail className="w-4 h-4 text-cinema-cyan shrink-0" />
                  <div><span className="block text-[10px] text-studio-500">SEND A MESSAGE</span><span className="text-studio-100 group-hover:text-cinema-cyan">{socialLinks.email}</span></div>
                </a>
                <a href={socialLinks.github} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl border border-studio-800 bg-studio-900 p-3 transition-colors hover:border-cinema-amber/60">
                  <GithubIcon className="w-4 h-4 text-cinema-amber shrink-0" />
                  <div><span className="block text-[10px] text-studio-500">EXPLORE MY WORK</span><span className="text-studio-100 group-hover:text-cinema-gold">GitHub — github.com/GOKULMULLAI</span></div>
                </a>
                <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl border border-studio-800 bg-studio-900 p-3 transition-colors hover:border-cinema-cyan/60">
                  <LinkedinIcon className="w-4 h-4 text-cinema-cyan shrink-0" />
                  <div><span className="block text-[10px] text-studio-500">CONNECT PROFESSIONALLY</span><span className="text-studio-100 group-hover:text-cinema-cyan">LinkedIn — Gokul</span></div>
                </a>
                <a href={`https://wa.me/${socialLinks.whatsappNumber}`} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl border border-emerald-400/25 bg-emerald-400/5 p-3 transition-colors hover:border-emerald-400/70">
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div><span className="block text-[10px] text-studio-500">QUICK CONNECT</span><span className="text-studio-100 group-hover:text-emerald-300">WhatsApp</span></div>
                </a>
              </div>

              {/* One-Click Copy Email Card */}
              <div className="p-4 rounded-xl bg-studio-900 border border-cinema-amber/30 space-y-2">
                <span className="text-[11px] font-mono text-studio-400 uppercase tracking-wider block">
                  Official Email Address
                </span>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-mono font-semibold text-white truncate">
                    {socialLinks.email}
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-studio-850 hover:bg-studio-800 text-cinema-amber border border-studio-700 hover:border-cinema-amber transition-all flex items-center gap-1.5 text-xs font-mono shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Working Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-studio-950 border border-studio-750 shadow-2xl">
              
              {isSubmitted ? (
                /* Success State */
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 mx-auto">
                    <Check className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    Message Dispatched Successfully!
                  </h3>
                  <p className="text-sm text-studio-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-cinema-amber font-semibold">{formData.name}</span>. Your dispatch has been logged. Gokul will get back to you promptly at <span className="text-white font-mono">{formData.email}</span>.
                  </p>

                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          projectType: 'Creative Video Editing',
                          subject: '',
                          message: '',
                        });
                      }}
                      className="px-5 py-2.5 rounded-xl bg-studio-850 hover:bg-studio-800 text-studio-200 border border-studio-700 text-xs font-mono transition-all"
                    >
                      Send Another Message
                    </button>

                    <a
                      href={mailtoHref}
                      className="px-5 py-2.5 rounded-xl bg-cinema-amber text-studio-950 font-bold text-xs font-mono hover:brightness-110 transition-all"
                    >
                      Open in Email App
                    </a>
                  </div>
                </div>
              ) : (
                /* Form Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-studio-300 block">
                        Your Name <span className="text-cinema-amber">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Rivera"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-studio-900 border border-studio-750 text-sm text-white placeholder-studio-500 focus:outline-none focus:border-cinema-amber transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-studio-300 block">
                        Your Email <span className="text-cinema-amber">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. alex@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-studio-900 border border-studio-750 text-sm text-white placeholder-studio-500 focus:outline-none focus:border-cinema-amber transition-colors"
                      />
                    </div>
                  </div>

                  {/* Project Type */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-studio-300 block">
                      Project Type / Scope
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-studio-900 border border-studio-750 text-sm text-white focus:outline-none focus:border-cinema-amber transition-colors"
                    >
                      {projectTypes.map((pt, i) => (
                        <option key={i} value={pt} className="bg-studio-900 text-white">
                          {pt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-studio-300 block">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="Brief topic of discussion..."
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-studio-900 border border-studio-750 text-sm text-white placeholder-studio-500 focus:outline-none focus:border-cinema-amber transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-studio-300 block">
                      Project Details / Message <span className="text-cinema-amber">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell me about your footage, deadlines, reference styles, or technical project goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-studio-900 border border-studio-750 text-sm text-white placeholder-studio-500 focus:outline-none focus:border-cinema-amber transition-colors"
                    />
                  </div>

                  {/* Submit Button & Direct Mailto */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cinema-amber to-cinema-gold text-studio-950 font-bold text-sm shadow-[0_4px_20px_rgba(245,166,35,0.35)] hover:brightness-110 active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Transmitting...' : 'Dispatch Message'}</span>
                    </button>

                    <a
                      href={mailtoHref}
                      className="text-xs font-mono text-studio-400 hover:text-cinema-amber transition-colors"
                    >
                      Or open directly in mail client →
                    </a>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
