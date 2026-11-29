import { useState } from 'react';
import { WEDDING_DETAILS } from '../utils/wedding';
import { GaneshaEmblem } from './RoyalMotifs';

interface CoverArtworkProps {
  className?: string;
  alt?: string;
}

/**
 * Renders the baked 1024x1536 royal wedding invitation cover photograph
 * featuring crisp, unified metallic-gold "Smt. Suvarna (B.E.) & Chi. Ajay (B.E.)"
 * lettering with zero runtime overlay drift across browsers and devices.
 */
export function CoverArtwork({
  className = 'block w-full h-auto aspect-[2/3]',
  alt = 'Royal Wedding Invitation Cover of Suvarna and Ajay on Sunday 13th December 2026 at Okkaligara Sabha Bhavana, Honavara Tq, Kelaginur Village',
}: CoverArtworkProps) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <div className="flex aspect-[2/3] w-full flex-col items-center justify-center bg-[#0D1F38] px-6 text-center">
        <GaneshaEmblem className="mb-4 h-12 w-12 text-[#D4AF6A]" />
        <p className="font-display text-xs tracking-[0.22em] text-[#F2D9A0]">
          {WEDDING_DETAILS.invocation}
        </p>
        <p className="mt-4 font-serif-editorial font-semibold text-4xl tracking-[0.04em] text-[#F2D9A0]">
          {WEDDING_DETAILS.coupleDisplay}
        </p>
        <p className="mt-4 font-display text-xs tracking-[0.18em] text-[#E6DCC6]">
          {WEDDING_DETAILS.dateDisplay}
        </p>
      </div>
    );
  }

  return (
    <img
      src={WEDDING_DETAILS.coverImagePath}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setImageError(true)}
      className={`select-none object-cover ${className}`}
    />
  );
}
