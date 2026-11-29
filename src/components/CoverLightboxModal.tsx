import { useEffect } from 'react';
import { X } from 'lucide-react';
import { CoverArtwork } from './CoverArtwork';

interface CoverLightboxModalProps {
  open: boolean;
  onClose: () => void;
}

export function CoverLightboxModal({ open, onClose }: CoverLightboxModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full Wedding Invitation Cover Photograph"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040B16]/92 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] border border-[#D4AF6A]/60 bg-[#071324] p-2 sm:p-3 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close full cover preview"
          className="absolute -top-3 -right-3 z-10 flex h-10 w-10 items-center justify-center border border-[#D4AF6A] bg-[#071324] text-[#F5DFAF] hover:bg-[#D4AF6A] hover:text-[#071324] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D9A0]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <CoverArtwork
          className="block h-[85vh] max-h-[85vh] w-auto aspect-[2/3]"
          alt="Full resolution royal wedding invitation cover of Suvarna and Ajay"
        />
      </div>
    </div>
  );
}
