
import React, { useState } from 'react';
import { Award, Star, Search, PlusCircle, ExternalLink } from 'lucide-react';
import { certificates } from '../data/certificatesRegistry';
import type { CertificateRecord } from '../data/certificatesRegistry';
import { CertificateModal } from './CertificateModal';

export const AchievementsCertificates: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificateRecord | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllCertificates, setShowAllCertificates] = useState(false);

  const categories = [
    'All',
    'Certifications & Internships',
    'Symposiums & Hackathons',
    'Workshops & Lectures',
    'Industrial & Contests',
  ];

  const topHighlights = certificates.filter(c => c.isTopHighlight);

  const filteredCertificates = certificates.filter(c => {
    const matchesCategory =
      activeCategory === 'All' || c.category === activeCategory;

    const query = searchQuery.toLowerCase();

    const matchesSearch =
      c.title.toLowerCase().includes(query) ||
      c.issuer.toLowerCase().includes(query) ||
      c.skillsCovered.some(s => s.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="achievements"
      className="section-with-motion relative overflow-hidden py-24 bg-studio-900/60 border-b border-studio-800"
    >
      <video
        className="section-motion-video certificates-motion-video"
        autoPlay muted loop playsInline aria-hidden="true"
      >
        <source src="/images/certificates-background.mp4" type="video/mp4" />
      </video>

      <div className="section-motion-overlay" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-studio-800">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-cinema-amber mb-1">
              <Award className="w-3.5 h-3.5" />
              <span>SEQUENCE 05 // CREDENTIALS & HONORS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white">
              Certificates
            </h2>

            <p className="text-studio-400 text-sm sm:text-base mt-2">
              Selected certificates and learning milestones in design and software development.
            </p>
          </div>

          <div className="mt-4 font-mono text-xs text-studio-400">
            {certificates.length} TOTAL CERTIFICATES
          </div>
        </div>

        {/* TOP HIGHLIGHTS */}

        <div className="mb-16">
          <div className="flex items-center space-x-2 mb-6">
            <Star className="w-4 h-4 text-cinema-amber fill-cinema-amber" />
            <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider font-mono">
              Top Highlights & Featured Accreditations
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {topHighlights.map(cert => (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className="rounded-2xl bg-studio-950 border-2 border-cinema-amber/40 hover:border-cinema-amber p-4 cursor-pointer group transition-all duration-300"
              >
                <div className="relative mb-4 rounded-xl overflow-hidden bg-black h-52 flex items-center justify-center">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                  <span className="absolute top-2 right-2 px-2 py-1 rounded-full bg-black/80 border border-cinema-amber text-[10px] font-mono text-cinema-amber">
                    TOP HIGHLIGHT
                  </span>
                </div>

                <p className="text-xs text-studio-400 mb-2">{cert.issuer}</p>

                <h4 className="text-lg font-bold text-white group-hover:text-cinema-amber">
                  {cert.title}
                </h4>

                <p className="text-xs text-studio-300 mt-2">
                  {cert.description}
                </p>

                <div className="mt-4 pt-3 border-t border-studio-800 flex justify-between text-xs font-mono">
                  <span className="text-cinema-gold">{cert.issueDate}</span>
                  <span className="text-cinema-amber flex items-center gap-1">
                    Inspect <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setShowAllCertificates(v => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-cinema-amber/50 bg-cinema-amber/10 px-5 py-3 text-xs font-mono font-bold text-cinema-gold hover:bg-cinema-amber hover:text-studio-950"
            >
              <PlusCircle className="w-4 h-4" />
              {showAllCertificates ? 'CLOSE CERTIFICATE LIBRARY' : 'VIEW ALL CERTIFICATES'}
            </button>
          </div>
        </div>

        {/* COMPLETE CERTIFICATE GALLERY */}

        {showAllCertificates && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between gap-4">

              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-2 rounded-lg text-xs transition-all ${
                      activeCategory === cat
                        ? 'bg-cinema-amber text-black font-bold'
                        : 'bg-studio-950 text-studio-300 border border-studio-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative min-w-[220px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-studio-400" />
                <input
                  type="text"
                  placeholder="Search certificates..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-studio-950 border border-studio-750 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCertificates.map(cert => (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  className="rounded-xl bg-studio-950 border border-studio-800 hover:border-cinema-amber p-4 cursor-pointer group transition-all"
                >
                  <div className="h-56 rounded-lg overflow-hidden bg-black flex items-center justify-center mb-4">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex justify-between text-[11px] font-mono text-studio-400 mb-2">
                    <span className="text-cinema-amber">{cert.category}</span>
                    <span>{cert.year}</span>
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-cinema-amber">
                    {cert.title}
                  </h4>

                  <p className="text-xs text-studio-400 mt-2">
                    {cert.issuer}
                  </p>

                  <p className="text-xs text-studio-300 mt-2">
                    {cert.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mt-3">
                    {cert.skillsCovered.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 rounded bg-studio-900 border border-studio-800 text-[10px] text-studio-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-studio-800 text-xs text-cinema-amber">
                    View Full Certificate →
                  </div>
                </div>
              ))}
            </div>

            {filteredCertificates.length === 0 && (
              <p className="text-center text-studio-400 py-8">
                No certificates found.
              </p>
            )}
          </div>
        )}
      </div>

      <CertificateModal
        certificate={selectedCert}
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};
