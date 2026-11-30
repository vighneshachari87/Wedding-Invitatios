import { useState } from 'react';
import { Calendar, Check, Copy, MapPin } from 'lucide-react';
import { Reveal } from './Reveal';
import { WEDDING_DETAILS, getVenueMapsUrl } from '../utils/wedding';
import {
  FloralCornerFiligree,
  GaneshaEmblem,
  OrnamentalDivider,
} from './RoyalMotifs';

interface InvitationPageProps {
  calendarSaved: boolean;
  onSaveDate: () => void;
}

export function InvitationPage({
  calendarSaved,
  onSaveDate,
}: InvitationPageProps) {
  const [addressCopied, setAddressCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING_DETAILS.fullVenueAddress);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2600);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = WEDDING_DETAILS.fullVenueAddress;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2600);
    }
  };

  return (
    <section
      id="invitation"
      aria-label="Wedding Invitation Details"
      className="relative w-full scroll-mt-14 bg-[#09182C] py-12 sm:py-16 lg:py-20 px-3 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle architectural hairline separator between Page 1 & Page 2 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF6A]/45 to-transparent"
      />

      {/* Archival Ivory Cotton-Paper Letterpress Folio */}
      <Reveal className="relative mx-auto max-w-4xl ivory-parchment text-[#0C1A2E] shadow-[0_32px_90px_rgba(2,7,15,0.72)] p-2.5 sm:p-5 md:p-6">
        {/* Outer double antique-gold letterpress frame */}
        <div className="relative border border-[#B89149]/75 p-1.5 sm:p-2.5">
          <div className="relative border border-[#B89149]/35 px-4 py-8 sm:px-10 sm:py-11 md:px-14 md:py-12">
            {/* Four delicate antique-gold corner botanical ornaments */}
            <div className="pointer-events-none absolute top-2 left-2 text-[#9E7834]/75">
              <FloralCornerFiligree className="w-12 h-12 sm:w-24 sm:h-24" />
            </div>
            <div className="pointer-events-none absolute top-2 right-2 text-[#9E7834]/75">
              <FloralCornerFiligree className="w-12 h-12 sm:w-24 sm:h-24 -scale-x-100" />
            </div>
            <div className="pointer-events-none absolute bottom-2 left-2 text-[#9E7834]/75">
              <FloralCornerFiligree className="w-12 h-12 sm:w-24 sm:h-24 -scale-y-100" />
            </div>
            <div className="pointer-events-none absolute bottom-2 right-2 text-[#9E7834]/75">
              <FloralCornerFiligree className="w-12 h-12 sm:w-24 sm:h-24 -scale-x-100 -scale-y-100" />
            </div>

            {/* Sacred Header */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <GaneshaEmblem className="h-12 w-12 text-[#96702B]" />

              <p className="mt-3 font-display text-xs sm:text-[13px] tracking-[0.26em] text-[#7A591F] font-medium">
                {WEDDING_DETAILS.invocation}
              </p>

              <OrnamentalDivider className="mt-4 w-56 sm:w-72 text-[#B89149]" />

              <p className="mt-5 font-display text-xs sm:text-[13px] tracking-[0.28em] uppercase text-[#5C4B2E]">
                The Wedding Invitation
              </p>

              {/* Complete Formal English Invitation Prose */}
              <p className="mt-4 max-w-2xl font-serif-editorial text-lg sm:text-xl leading-[1.68] text-[#1E2B3E]">
                With the divine blessings of Lord Ganesha and the warm grace of
                our elders, we joyfully request the honour of your esteemed
                presence to celebrate the auspicious wedding ceremony of
              </p>

              {/* Grand Editorial Names Lockup */}
              <Reveal
                delayMs={100}
                className="my-6 sm:my-7 flex flex-col items-center"
              >
                <div className="flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-3 gap-y-1">
                  <span className="font-serif-editorial italic text-xl sm:text-2xl text-[#6E5324]">
                    {WEDDING_DETAILS.brideTitle}
                  </span>
                  <h2 className="font-serif-editorial font-semibold tracking-[0.04em] text-gold-shimmer-dark text-4xl min-[380px]:text-5xl sm:text-6xl md:text-[4.25rem] leading-[1.12] px-1.5 sm:px-2">
                    {WEDDING_DETAILS.brideName}
                  </h2>
                  <span className="font-display text-xs sm:text-sm tracking-[0.16em] text-[#4E5C70]">
                    {WEDDING_DETAILS.brideQualification}
                  </span>
                </div>

                <div className="my-2.5 flex items-center gap-4 text-[#A47D36]">
                  <span className="h-px w-12 sm:w-20 bg-[#B89149]/55" aria-hidden="true" />
                  <span className="font-serif-editorial italic text-2xl sm:text-3xl leading-none">
                    &amp;
                  </span>
                  <span className="h-px w-12 sm:w-20 bg-[#B89149]/55" aria-hidden="true" />
                </div>

                <div className="flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-3 gap-y-1">
                  <span className="font-serif-editorial italic text-xl sm:text-2xl text-[#6E5324]">
                    {WEDDING_DETAILS.groomTitle}
                  </span>
                  <span className="font-serif-editorial font-semibold tracking-[0.04em] text-gold-shimmer-dark text-4xl min-[380px]:text-5xl sm:text-6xl md:text-[4.25rem] leading-[1.12] px-1.5 sm:px-2">
                    {WEDDING_DETAILS.groomName}
                  </span>
                  <span className="font-display text-xs sm:text-sm tracking-[0.16em] text-[#4E5C70]">
                    {WEDDING_DETAILS.groomQualification}
                  </span>
                </div>
              </Reveal>

              <p className="max-w-xl font-serif-editorial italic text-lg sm:text-xl leading-relaxed text-[#38475C]">
                As two hearts unite in sacred matrimony, we invite you and your
                family to grace this joyous occasion and shower your choicest
                blessings upon the couple.
              </p>

              {/* Architectural Three-Column Wedding Date, Muhurtham & Venue Strip */}
              <div className="mt-8 w-full border-y border-[#B89149]/45 py-6 sm:py-8">
                <div className="grid grid-cols-1 divide-y divide-[#B89149]/30 md:grid-cols-3 md:divide-y-0 md:divide-x md:divide-[#B89149]/35">
                  {/* Column 1: Wedding Date */}
                  <div className="flex flex-col items-center px-3 pb-6 md:px-4 md:pb-0 text-center">
                    <p className="font-display text-[11px] tracking-[0.24em] uppercase text-[#7A591F] font-semibold">
                      Wedding Date
                    </p>
                    <p className="mt-3 font-display text-lg sm:text-xl font-semibold text-[#0C1A2E] leading-snug">
                      Sunday, 13th December
                    </p>
                    <p className="mt-1 font-display text-2xl sm:text-3xl tracking-[0.14em] text-[#8A6321] tabular-nums">
                      2026
                    </p>
                    <p className="mt-2 font-serif-editorial italic text-base text-[#4B5A6E]">
                      {WEDDING_DETAILS.dateNumeric}
                    </p>
                  </div>

                  {/* Column 2: Shubha Muhurtham */}
                  <div className="flex flex-col items-center px-3 py-6 md:px-4 md:py-0 text-center">
                    <p className="font-display text-[11px] tracking-[0.24em] uppercase text-[#7A591F] font-semibold">
                      {WEDDING_DETAILS.muhurthamLabel}
                    </p>
                    <p className="mt-3 font-display text-lg sm:text-xl font-semibold text-[#0C1A2E] leading-snug">
                      Auspicious Morning Hour
                    </p>
                    <p className="mt-2 font-serif-editorial text-base sm:text-[17px] leading-relaxed text-[#344358]">
                      Sacred Mangalya Dharana
                    </p>
                    <p className="mt-1 font-serif-editorial italic text-base text-[#4B5A6E]">
                      Followed by Traditional Wedding Feast
                    </p>
                  </div>

                  {/* Column 3: Royal Venue */}
                  <div className="flex flex-col items-center px-3 pt-6 md:px-4 md:pt-0 text-center">
                    <p className="font-display text-[11px] tracking-[0.24em] uppercase text-[#7A591F] font-semibold">
                      Wedding Venue
                    </p>
                    <p className="mt-3 font-display text-lg sm:text-xl font-semibold text-[#0C1A2E] leading-snug">
                      {WEDDING_DETAILS.venueName}
                    </p>
                    <p className="mt-2 font-serif-editorial text-base sm:text-[17px] leading-relaxed text-[#344358]">
                      {WEDDING_DETAILS.venueLocation}
                    </p>
                    <p className="mt-1 font-serif-editorial italic text-base text-[#4B5A6E]">
                      Uttara Kannada, Karnataka
                    </p>
                  </div>
                </div>
              </div>

              {/* Practical Guest Actions */}
              <div className="mt-7 flex w-full sm:w-auto flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={onSaveDate}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-[#0C1A2E] bg-[#0C1A2E] px-6 py-3 font-display text-[11px] tracking-[0.18em] uppercase text-[#FAF6EE] hover:bg-[#172D4B] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6A2B]"
                >
                  {calendarSaved ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E5C37C]" aria-hidden="true" />
                      <span>Calendar Saved</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="h-3.5 w-3.5 text-[#E5C37C]" aria-hidden="true" />
                      <span>Add to Calendar</span>
                    </>
                  )}
                </button>

                <a
                  href={getVenueMapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-[#8C6A2B]/70 bg-transparent px-6 py-3 font-display text-[11px] tracking-[0.18em] uppercase text-[#0C1A2E] hover:bg-[#B89149]/12 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6A2B]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#8C6A2B]" aria-hidden="true" />
                  <span>Directions on Maps</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-[#B89149]/45 bg-transparent px-5 py-3 font-display text-[11px] tracking-[0.18em] uppercase text-[#3A485C] hover:border-[#8C6A2B] hover:text-[#0C1A2E] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6A2B]"
                >
                  {addressCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7A591F]" aria-hidden="true" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#8C6A2B]" aria-hidden="true" />
                      <span>Copy Venue Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
