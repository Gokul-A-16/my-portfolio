import React, { useEffect, useState } from 'react';

interface PortfolioLoaderProps {
  isLeaving: boolean;
}

// Keep this aligned with Tailwind's `md` breakpoint: phones get the portrait edit,
// while tablets and larger screens retain the existing landscape intro.
const mobileVideoQuery = '(max-width: 767px)';

export const PortfolioLoader: React.FC<PortfolioLoaderProps> = ({ isLeaving }) => {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(mobileVideoQuery).matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia(mobileVideoQuery);
    const updateVideo = () => setIsMobile(mediaQuery.matches);

    updateVideo();
    mediaQuery.addEventListener('change', updateVideo);
    return () => mediaQuery.removeEventListener('change', updateVideo);
  }, []);

  return (
  <div
    className={`portfolio-loader ${isLeaving ? 'portfolio-loader--leaving' : ''}`}
    aria-label="Portfolio introduction video"
  >
    <video
      key={isMobile ? 'mobile-loader-video' : 'desktop-loader-video'}
      className="portfolio-loader__video"
      autoPlay
      muted
      playsInline
      preload="auto"
      onLoadedMetadata={(event) => {
        event.currentTarget.playbackRate = 0.8;
      }}
    >
      <source src={isMobile ? '/images/mine-mobile.mp4' : '/images/mine - Copy.mp4'} type="video/mp4" />
      Your browser does not support this video.
    </video>
    {false && <>
    <div className="portfolio-loader__video-overlay" aria-hidden="true" />
    <div className="portfolio-loader__glow portfolio-loader__glow--amber" />
    <div className="portfolio-loader__glow portfolio-loader__glow--cyan" />
    <div className="portfolio-loader__timeline" aria-hidden="true">
      <div className="portfolio-loader__timecode">00:00:12:08</div>
      <div className="portfolio-loader__ruler"><span /><span /><span /><span /><span /><span /><span /><span /></div>
      <div className="portfolio-loader__track portfolio-loader__track--video">
        <span className="portfolio-loader__clip portfolio-loader__clip--one" />
        <span className="portfolio-loader__clip portfolio-loader__clip--two" />
        <span className="portfolio-loader__clip portfolio-loader__clip--three" />
      </div>
      <div className="portfolio-loader__track portfolio-loader__track--audio">
        <span className="portfolio-loader__waveform" />
      </div>
      <div className="portfolio-loader__playhead"><span /></div>
    </div>
    <div className="portfolio-loader__content">
      <span className="portfolio-loader__eyebrow">CREATIVE STUDIO · 2026</span>
      <h1 className="portfolio-loader__title" aria-label="My Portfolio">
        <span className="portfolio-loader__initial">G</span>
        <span className="portfolio-loader__remaining">OKUL</span>
      </h1>
      <div className="portfolio-loader__progress" aria-hidden="true">
        <span />
      </div>
      <p className="portfolio-loader__caption">Loading creative world<span className="portfolio-loader__dots">...</span></p>
    </div>
    </>}
  </div>
  );
};
