import { useState } from 'react';
import { ArrowUp, Check, Share2 } from 'lucide-react';
import { Reveal } from './Reveal';
import { WEDDING_DETAILS } from '../utils/wedding';
import {
  FloralCornerFiligree,
  HangingLantern,
  OrnamentalDivider,
  RoyalMandapaFrieze,
} from './RoyalMotifs';
import { RoyalPortraitFrame } from './RoyalPortraitFrame';

interface BlessingsPageProps {
  onReturnToCover: () => void;
}

export function BlessingsPage({ onReturnToCover }: BlessingsPageProps) {
  const [shareFeedback, setShareFeedback] = useState<'idle' | 'shared' | 'copied'>(
    'idle',
  );

  const handleShare = async () => {
    const shareData = {
      title: `${WEDDING_DETAILS.coupleDisplay} — Royal Wedding Invitation`,
      text: `You are warmly invited to the wedding of ${WEDDING_DETAILS.coupleDisplay} on ${WEDDING_DETAILS.dateDisplay} at ${WEDDING_DETAILS.venueName}, ${WEDDING_DETAILS.venueLocation}`,
      url: window.location.href,
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        setShareFeedback('shared');
        window.setTimeout(() => setShareFeedback('idle'), 2600);
        return;
      } catch {
        // User dismissed or share unavailable; fall back to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareFeedback('copied');
      window.setTimeout(() => setShareFeedback('idle'), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = window.location.href;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setShareFeedback('copied');
      window.setTimeout(() => setShareFeedback('idle'), 2600);
    }
  };

  return (
    <section
      id="blessings"
      aria-label="Blessings and Thank You"
      className="royal-navy-backdrop relative min-h-screen min-h-dvh w-full scroll-mt-14 overflow-hidden pt-20 pb-10 sm:pt-24 sm:pb-12 px-3 sm:px-8 lg:px-12 flex flex-col justify-between"
    >
      {/* Top golden hairline transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF6A]/45 to-transparent"
      />

      {/* Hanging palace lanterns echoing the original cover photograph */}
      <div className="pointer-events-none absolute top-14 left-4 xl:left-10 hidden xl:flex items-start gap-2.5 text-[#D4AF6A]/85">
        <div className="animate-gentle-sway">
          <HangingLantern className="w-11 h-36" cordHeight={24} />
        </div>
        <div
          className="animate-gentle-sway"
          style={{ animationDelay: '1.2s' }}
        >
          <HangingLantern className="w-9 h-40" cordHeight={52} />
        </div>
      </div>

      <div className="pointer-events-none absolute top-14 right-4 xl:right-10 hidden xl:flex items-start gap-2.5 text-[#D4AF6A]/85">
        <div
          className="animate-gentle-sway"
          style={{ animationDelay: '0.7s' }}
        >
          <HangingLantern className="w-9 h-40" cordHeight={52} />
        </div>
        <div className="animate-gentle-sway">
          <HangingLantern className="w-11 h-36" cordHeight={24} />
        </div>
      </div>

      {/* Main Closing Sanctuary Enclosure */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-5xl">
        <Reveal className="relative border border-[#D4AF6A]/45 bg-[#0A182D]/92 p-2.5 sm:p-4 shadow-[0_28px_80px_rgba(2,7,15,0.75)]">
          <div className="relative border border-[#D4AF6A]/25 px-4 py-8 sm:px-9 sm:py-11 md:px-12 md:py-12">
            {/* Delicate corner botanical filigree */}
            <div className="pointer-events-none absolute top-2 left-2 text-[#D4AF6A]/50">
              <FloralCornerFiligree className="w-11 h-11 sm:w-20 sm:h-20" />
            </div>
            <div className="pointer-events-none absolute top-2 right-2 text-[#D4AF6A]/50">
              <FloralCornerFiligree className="w-11 h-11 sm:w-20 sm:h-20 -scale-x-100" />
            </div>
            <div className="pointer-events-none absolute bottom-2 left-2 text-[#D4AF6A]/50">
              <FloralCornerFiligree className="w-11 h-11 sm:w-20 sm:h-20 -scale-y-100" />
            </div>
            <div className="pointer-events-none absolute bottom-2 right-2 text-[#D4AF6A]/50">
              <FloralCornerFiligree className="w-11 h-11 sm:w-20 sm:h-20 -scale-x-100 -scale-y-100" />
            </div>

            {/* Centered Royal Closing Heading */}
            <div className="relative z-10 text-center">
              <p className="font-display text-xs sm:text-[13px] tracking-[0.3em] uppercase text-[#D4AF6A]">
                Blessings &amp; Thank You
              </p>

              <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-normal tracking-[0.1em] text-[#FAF6EE]">
                Join Us in Celebration
              </h2>

              <div className="mt-5 flex justify-center">
                <OrnamentalDivider
                  variant="heart"
                  className="w-56 sm:w-64 text-[#D4AF6A]"
                />
              </div>
            </div>

            {/* Balanced Editorial Diptych: Arched Couple Portrait + Emotional Closing Message */}
            <div className="relative z-10 mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-[316px_1fr] lg:gap-10 xl:gap-12">
              <Reveal delayMs={80} className="w-full">
                <RoyalPortraitFrame />
              </Reveal>

              <div className="flex flex-col items-center text-center">
                {/* Required Emotional Closing Message */}
                <blockquote className="max-w-xl font-serif-editorial text-xl sm:text-[1.42rem] leading-[1.68] text-[#F4ECE0] font-normal">
                  &ldquo;{WEDDING_DETAILS.blessingsParagraph}&rdquo;
                </blockquote>

                <div className="mt-6 w-full max-w-md border-t border-[#D4AF6A]/30 pt-5">
                  <p className="font-serif-editorial italic text-lg sm:text-xl text-[#D8E0EB]">
                    {WEDDING_DETAILS.blessingsSignOff}
                  </p>
                  <p className="mt-2 font-display text-base sm:text-lg tracking-[0.14em] text-[#F5DFAF]">
                    {WEDDING_DETAILS.blessingsFamilies}
                  </p>
                </div>

                {/* Royal Monogram Lockup */}
                <div className="mt-6 flex flex-col items-center">
                  <p className="font-serif-editorial font-semibold tracking-[0.05em] text-gold-shimmer text-3xl min-[380px]:text-4xl sm:text-[2.75rem] px-3 py-1 leading-none">
                    {WEDDING_DETAILS.coupleDisplay}
                  </p>
                  <p className="mt-2 font-display text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.26em] text-[#C6D0DF]">
                    {WEDDING_DETAILS.dateDisplay}
                  </p>
                  <p className="mt-1 font-serif-editorial text-base text-[#B6C2D4]">
                    {WEDDING_DETAILS.venueName} · {WEDDING_DETAILS.venueLocation}
                  </p>
                </div>

                {/* Quiet Closing Actions */}
                <div className="mt-7 flex w-full sm:w-auto flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-[#D4AF6A]/70 bg-[#D4AF6A]/12 px-6 py-3 font-display text-[11px] tracking-[0.18em] uppercase text-[#F5DFAF] hover:bg-[#D4AF6A]/24 hover:border-[#F2D9A0] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
                  >
                    {shareFeedback === 'idle' ? (
                      <>
                        <Share2 className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
                        <span>Share Invitation</span>
                      </>
                    ) : (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#F2D9A0]" aria-hidden="true" />
                        <span>
                          {shareFeedback === 'shared'
                            ? 'Invitation Shared'
                            : 'Invitation Link Copied'}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onReturnToCover}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-[#D4AF6A]/35 px-6 py-3 font-display text-[11px] tracking-[0.18em] uppercase text-[#D6DFEC] hover:border-[#D4AF6A]/75 hover:text-[#FAF6EE] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
                  >
                    <ArrowUp className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
                    <span>Return to Cover</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Royal Indian Mandapa Frieze & Monogram Footer */}
      <footer className="relative z-10 mt-8 flex flex-col items-center text-center">
        <RoyalMandapaFrieze className="w-full max-w-lg h-12 text-[#D4AF6A]/65" />
        <p className="mt-2 font-display text-[11px] tracking-[0.28em] uppercase text-[#B5C1D2]/75">
          S &amp; A · {WEDDING_DETAILS.dateNumeric}
        </p>
      </footer>
    </section>
  );
}
