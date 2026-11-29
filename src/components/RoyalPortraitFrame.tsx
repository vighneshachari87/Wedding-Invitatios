import { useState } from 'react';
import { WEDDING_DETAILS } from '../utils/wedding';

/**
 * Arched royal Indian Jharokha portrait frame tailored to harmonize
 * Suvarna & Ajay's candid golden-meadow portrait with the Royal Navy,
 * Champagne Gold, and Ivory wedding stationery palette.
 */
export function RoyalPortraitFrame() {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="relative mx-auto flex w-full max-w-[270px] sm:max-w-[300px] lg:max-w-[316px] flex-col items-center">
      {/* Delicate gold lotus-crown apex finial */}
      <svg
        viewBox="0 0 96 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mb-1.5 h-6 w-20 text-[#D4AF6A]"
        aria-hidden="true"
      >
        <path
          d="M12 22C24 22 30 16 38 15"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeOpacity="0.65"
        />
        <path
          d="M84 22C72 22 66 16 58 15"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeOpacity="0.65"
        />
        <path
          d="M48 4L53 12L48 18L43 12L48 4Z"
          stroke="currentColor"
          strokeWidth="1.15"
          fill="currentColor"
          fillOpacity="0.2"
        />
        <path
          d="M36 20C39 14 43 12 48 18C53 12 57 14 60 20"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <circle cx="48" cy="11" r="1.4" fill="currentColor" />
        <circle cx="28" cy="20" r="1.2" fill="currentColor" fillOpacity="0.7" />
        <circle cx="68" cy="20" r="1.2" fill="currentColor" fillOpacity="0.7" />
      </svg>

      {/* Outer arched double-gold royal frame */}
      <div className="relative w-full rounded-t-[170px] rounded-b-[4px] border border-[#D4AF6A]/65 bg-[#071324]/90 p-2 shadow-[0_22px_54px_rgba(2,7,15,0.68)]">
        {/* Inner archival champagne-gold mat */}
        <div className="relative overflow-hidden rounded-t-[162px] rounded-b-[2px] border border-[#D4AF6A]/35 bg-[#0A182D]">
          {failed ? (
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center p-6 text-center">
              <p className="font-display text-xs tracking-[0.26em] uppercase text-[#D4AF6A]">
                {WEDDING_DETAILS.coupleDisplay}
              </p>
              <p className="mt-2 font-serif-editorial italic text-base text-[#D6DFEC]">
                {WEDDING_DETAILS.dateDisplay}
              </p>
            </div>
          ) : (
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={WEDDING_DETAILS.couplePortraitPath}
                alt="Professionally colour-graded portrait of Suvarna and Ajay"
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
                className="h-full w-full object-cover object-top"
              />

              {/* Subtle architectural gold hairline inner frame edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#F2D9A0]/28 rounded-t-[162px]"
              />
            </div>
          )}

          {/* Subtle engraved base plaque inside the frame */}
          <div className="border-t border-[#D4AF6A]/35 bg-[#071324]/95 px-4 py-2.5 text-center">
            <p className="font-serif-editorial italic text-[15px] tracking-[0.06em] text-[#F2D9A0]">
              Two Hearts · Forever Together
            </p>
          </div>
        </div>
      </div>
    </figure>
  );
}
