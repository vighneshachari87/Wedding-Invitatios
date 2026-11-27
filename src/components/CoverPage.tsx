import { useEffect, useState } from 'react';
import { ChevronDown, Maximize2 } from 'lucide-react';
import { Reveal } from './Reveal';
import {
  WEDDING_DETAILS,
  formatTwoDigits,
  getCountdownParts,
  type CountdownParts,
} from '../utils/wedding';
import { GoldenParticlesCanvas } from './GoldenParticlesCanvas';
import {
  FloralCornerFiligree,
  GaneshaEmblem,
  OrnamentalDivider,
} from './RoyalMotifs';

interface CoverPageProps {
  onOpenInvitation: () => void;
  onInspectCover: () => void;
}

export function CoverPage({
  onOpenInvitation,
  onInspectCover,
}: CoverPageProps) {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownParts(new Date()),
  );
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(new Date()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="cover"
      aria-label="Grand Wedding Cover"
      className="royal-navy-backdrop relative min-h-screen w-full overflow-hidden pt-16 pb-12 sm:pt-20 sm:pb-16 flex flex-col justify-center"
    >
      {/* Subtle ambient golden dust motes */}
      <GoldenParticlesCanvas />

      {/* Outer luxury gilded corner filigree */}
      <div className="pointer-events-none absolute top-14 left-3 sm:left-6 text-[#D4AF6A]/45 animate-gentle-float">
        <FloralCornerFiligree className="w-24 h-24 sm:w-36 sm:h-36" />
      </div>
      <div className="pointer-events-none absolute top-14 right-3 sm:right-6 text-[#D4AF6A]/45 animate-gentle-float-delayed">
        <FloralCornerFiligree className="w-24 h-24 sm:w-36 sm:h-36 -scale-x-100" />
      </div>
      <div className="pointer-events-none absolute bottom-4 left-3 sm:left-6 text-[#D4AF6A]/40 animate-gentle-float-delayed">
        <FloralCornerFiligree className="w-24 h-24 sm:w-32 sm:h-32 -scale-y-100" />
      </div>
      <div className="pointer-events-none absolute bottom-4 right-3 sm:right-6 text-[#D4AF6A]/40 animate-gentle-float">
        <FloralCornerFiligree className="w-24 h-24 sm:w-32 sm:h-32 -scale-x-100 -scale-y-100" />
      </div>

      {/* Main editorial folio spread */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Dominant Focal Anchor: Original Wedding Invitation Cover Photograph */}
          <Reveal
            immediate
            className="lg:col-span-6 flex flex-col items-center"
          >
            <div className="relative w-full max-w-[440px] sm:max-w-[470px]">
              {/* Soft royal gold halo behind physical card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-sm bg-[radial-gradient(circle_at_center,rgba(212,175,106,0.22),transparent_70%)] blur-xl"
              />

              {/* Double beveled champagne-gold folio mat */}
              <div className="relative border border-[#D4AF6A]/65 bg-[#0A192E] p-2.5 sm:p-3.5 shadow-[0_28px_72px_rgba(2,7,15,0.82)]">
                <div className="relative border border-[#D4AF6A]/35 p-1">
                  {imageError ? (
                    <div className="flex aspect-[2/3] w-full flex-col items-center justify-center bg-[#0D1F38] px-6 text-center">
                      <GaneshaEmblem className="mb-4 h-12 w-12 text-[#D4AF6A]" />
                      <p className="font-display text-xs tracking-[0.22em] text-[#F2D9A0]">
                        {WEDDING_DETAILS.invocation}
                      </p>
                      <p className="mt-4 font-script text-5xl text-[#F2D9A0]">
                        {WEDDING_DETAILS.coupleDisplay}
                      </p>
                      <p className="mt-4 font-display text-xs tracking-[0.18em] text-[#E6DCC6]">
                        {WEDDING_DETAILS.dateDisplay}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={WEDDING_DETAILS.coverImagePath}
                      alt="Original Royal Wedding Invitation Cover of Suvarna and Ajay on Sunday 13th December 2026 at Okkaligara Sabha Bhavana, Honavara Tq, Kelaginur Village"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="block w-full h-auto aspect-[2/3] object-cover"
                    />
                  )}
                </div>
              </div>

              {/* Quiet zoom control beneath the framed card */}
              <div className="mt-3.5 flex items-center justify-center">
                <button
                  type="button"
                  onClick={onInspectCover}
                  className="inline-flex items-center gap-2 py-1.5 px-3 font-display text-[11px] tracking-[0.18em] uppercase text-[#D4AF6A]/90 hover:text-[#F5DFAF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF6A]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Full Cover</span>
                </button>
              </div>
            </div>
          </Reveal>

          {/* Editorial Companion Folio Column */}
          <Reveal
            immediate
            delayMs={140}
            className="lg:col-span-6 flex flex-col items-center text-center"
          >
            <GaneshaEmblem className="h-12 w-12 text-[#D4AF6A]" />

            <p className="mt-3 font-display text-xs sm:text-[13px] tracking-[0.26em] text-[#F2D9A0]">
              {WEDDING_DETAILS.invocation}
            </p>

            <OrnamentalDivider className="mt-4 w-56 sm:w-64 text-[#D4AF6A]" />

            <p className="mt-6 font-display text-[11px] sm:text-xs tracking-[0.32em] uppercase text-[#C9D2DF]">
              Royal Wedding Invitation
            </p>

            <h1 className="mt-4 flex flex-col items-center leading-none">
              <span className="font-script text-gold-shimmer text-6xl sm:text-7xl lg:text-[5.25rem] px-3 py-1">
                {WEDDING_DETAILS.brideName}
              </span>
              <span className="my-1 font-display text-lg sm:text-xl tracking-[0.25em] text-[#D4AF6A]">
                &amp;
              </span>
              <span className="font-script text-gold-shimmer text-6xl sm:text-7xl lg:text-[5.25rem] px-3 py-1">
                {WEDDING_DETAILS.groomName}
              </span>
            </h1>

            <p className="mt-5 max-w-md font-serif-editorial italic text-lg sm:text-xl text-[#E8DFCE] leading-relaxed">
              Two Hearts · One Beautiful Journey · Together Forever
            </p>

            {/* Hairline Date & Venue Summary */}
            <div className="mt-7 w-full max-w-md border-y border-[#D4AF6A]/30 py-4">
              <p className="font-display text-sm sm:text-base tracking-[0.16em] text-[#F6E3B8]">
                {WEDDING_DETAILS.dateDisplay}
              </p>
              <p className="mt-1.5 font-serif-editorial text-base sm:text-lg text-[#D8DFEA]">
                {WEDDING_DETAILS.venueName} · {WEDDING_DETAILS.venueLocation}
              </p>
            </div>

            {/* Dignified Tabular Countdown */}
            <div
              aria-label="Countdown to the wedding day"
              className="mt-7 w-full max-w-md"
            >
              {countdown.status === 'upcoming' ? (
                <div className="grid grid-cols-4 divide-x divide-[#D4AF6A]/25">
                  {[
                    { value: formatTwoDigits(countdown.days), label: 'Days' },
                    { value: formatTwoDigits(countdown.hours), label: 'Hours' },
                    { value: formatTwoDigits(countdown.minutes), label: 'Minutes' },
                    { value: formatTwoDigits(countdown.seconds), label: 'Seconds' },
                  ].map((unit) => (
                    <div key={unit.label} className="px-2">
                      <p className="font-display text-2xl sm:text-3xl font-medium tabular-nums text-[#F5DFAF]">
                        {unit.value}
                      </p>
                      <p className="mt-1 font-display text-[10px] tracking-[0.2em] uppercase text-[#BCC7D6]">
                        {unit.label}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="font-display text-sm tracking-[0.22em] uppercase text-[#F2D9A0]">
                  {countdown.status === 'today'
                    ? 'The Auspicious Wedding Day Has Arrived'
                    : 'United in Eternal Blessings'}
                </p>
              )}
            </div>

            {/* Primary CTA: Open Physical Folio -> Page 2 */}
            <div className="mt-9">
              <button
                type="button"
                onClick={onOpenInvitation}
                className="group inline-flex items-center gap-3 border border-[#D4AF6A] bg-[#D4AF6A] px-8 py-3.5 font-display text-xs tracking-[0.22em] uppercase text-[#071324] font-semibold shadow-[0_12px_32px_rgba(212,175,106,0.22)] hover:bg-[#E7C683] hover:border-[#F2D9A0] transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D9A0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071324]"
              >
                <span>Open Invitation</span>
                <ChevronDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
