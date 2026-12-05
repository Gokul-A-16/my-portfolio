import React, { useEffect } from 'react';
import { X, ExternalLink, Play, Volume2 } from 'lucide-react';
import type { EditingProject, EditingShowreel } from '../data/portfolioData';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  project?: EditingProject | EditingShowreel | null;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, project }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const isShowreel = !('category' in project);
  const videoUrl = isShowreel ? (project as EditingShowreel).videoEmbedUrl : (project as EditingProject).videoUrl;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-studio-950/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-studio-900 border-2 border-studio-700 rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Studio Top Header Bar */}
        <div className="px-5 py-3 bg-studio-950 border-b border-studio-800 flex items-center justify-between font-mono text-xs text-studio-400">
          <div className="flex items-center space-x-3">
            <span className="w-2.5 h-2.5 rounded-full bg-cinema-rec animate-pulse" />
            <span className="text-white font-bold tracking-wide">
              {isShowreel ? 'STUDIO SHOWREEL PLAYBACK' : (project as EditingProject).title}
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="hidden sm:inline text-cinema-amber">
              {isShowreel ? (project as EditingShowreel).timecode : (project as EditingProject).duration || '00:01:30'}
            </span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-studio-800 hover:bg-studio-700 text-studio-300 hover:text-white transition-colors focus:outline-none"
              aria-label="Close Preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Video Player Display Area */}
        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
          {videoUrl ? (
            videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be') ? (
              <iframe
                src={videoUrl.replace('watch?v=', 'embed/')}
                title={project.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={videoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            )
          ) : (
            /* Elegant Studio Video Placeholder Screen */
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-studio-900 via-studio-950 to-studio-900 safe-margins relative">
              
              {/* Center Play Button Graphic */}
              <div className="w-20 h-20 rounded-full bg-studio-850/90 border-2 border-cinema-amber/70 flex items-center justify-center shadow-[0_0_30px_rgba(245,166,35,0.3)] mb-4">
                <Play className="w-8 h-8 text-cinema-amber fill-cinema-amber ml-1" />
              </div>

              <h4 className="text-lg font-bold text-white mb-1">
                {project.title}
              </h4>
              <p className="text-xs sm:text-sm text-studio-300 max-w-md mb-4">
                Video playback preview. You can connect your YouTube, Vimeo, Google Drive, or local MP4 video link.
              </p>

              {/* Instruction box for Gokul */}
              <div className="px-4 py-2.5 rounded-lg bg-studio-900/90 border border-cinema-amber/30 text-xs font-mono text-studio-300 max-w-lg">
                <span className="text-cinema-amber font-semibold block mb-0.5">How to link your real video:</span>
                Open <code className="text-white">src/data/portfolioData.ts</code> and set <code className="text-cinema-cyan">videoUrl: "https://youtube.com/..."</code>
              </div>

              {/* Bottom Video Metadata */}
              <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center text-[11px] font-mono text-studio-500">
                <span className="text-cinema-amber">PRORES 422 HQ · 4K 24FPS</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <Volume2 className="w-3.5 h-3.5" /> 48kHz 24-BIT STEREO
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Info Footer */}
        <div className="p-5 bg-studio-950 border-t border-studio-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm text-studio-200">
                {project.description}
              </p>
            </div>

            {/* External Full Work Link */}
            {('fullWorkUrl' in project && (project as EditingProject).fullWorkUrl) && (
              <a
                href={(project as EditingProject).fullWorkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-cinema-amber text-studio-950 font-bold text-xs hover:brightness-110 transition-all shrink-0"
              >
                <span>View Full Work</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Tools Used Pills */}
          {!isShowreel && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-studio-850">
              <span className="text-xs font-mono text-studio-400">Production Tools:</span>
              {(project as EditingProject).toolsUsed?.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded bg-studio-850 border border-studio-750 text-xs font-mono text-cinema-cyan"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
