
import React, { useEffect } from 'react';
import { X, Award, ShieldCheck } from 'lucide-react';
import type { CertificateRecord } from '../data/certificatesRegistry';

interface CertificateModalProps {
  certificate: CertificateRecord | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-studio-950/90 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[95vh] overflow-y-auto bg-studio-900 border border-cinema-amber/40 rounded-2xl shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 px-5 py-4 bg-studio-950 border-b border-studio-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-cinema-amber" />
            <span className="text-white font-bold text-sm">
              CERTIFICATE PREVIEW
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-studio-800 hover:bg-studio-700 text-white"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <div className="rounded-xl bg-black border border-studio-700 p-2 flex items-center justify-center">
            <img
              src={certificate.image}
              alt={certificate.title}
              className="max-w-full max-h-[65vh] object-contain"
            />
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs text-emerald-400">
                CERTIFICATE IMAGE
              </span>
              <span className="text-xs text-cinema-amber">
                {certificate.category}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {certificate.title}
            </h3>

            <p className="text-sm text-studio-300">
              {certificate.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-studio-800 pt-4 text-sm">
              <div>
                <p className="text-xs text-studio-500">ISSUING AUTHORITY</p>
                <p className="text-studio-200">{certificate.issuer}</p>
              </div>

              <div>
                <p className="text-xs text-studio-500">ISSUE DATE</p>
                <p className="text-cinema-amber">{certificate.issueDate}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {certificate.skillsCovered.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-lg bg-studio-800 text-xs text-cinema-cyan"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
