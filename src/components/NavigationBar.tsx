import { Calendar, Check } from 'lucide-react';
import { WEDDING_DETAILS, type SectionId } from '../utils/wedding';

interface NavigationBarProps {
  activeSection: SectionId;
  scrolled: boolean;
  calendarSaved: boolean;
  onNavigate: (section: SectionId) => void;
  onSaveDate: () => void;
}

const NAV_ITEMS: ReadonlyArray<{ id: SectionId; label: string; numeral: string }> = [
  { id: 'cover', label: 'Cover', numeral: 'I' },
  { id: 'invitation', label: 'Invitation', numeral: 'II' },
  { id: 'blessings', label: 'Blessings', numeral: 'III' },
];

export function NavigationBar({
  activeSection,
  scrolled,
  calendarSaved,
  onNavigate,
  onSaveDate,
}: NavigationBarProps) {
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#071324]/92 backdrop-blur-md border-b border-[#D4AF6A]/25 shadow-[0_8px_24px_rgba(3,9,18,0.45)]'
            : 'bg-gradient-to-b from-[#071324]/85 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-1.5 min-[380px]:gap-2 sm:gap-4 px-2.5 min-[380px]:px-3 sm:px-6 lg:px-8">
          {/* Zone 1: Single-element royal wordmark */}
          <a
            href="#cover"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('cover');
            }}
            aria-label={WEDDING_DETAILS.coupleDisplay}
            className="font-display text-[11px] min-[380px]:text-xs sm:text-base tracking-[0.1em] min-[380px]:tracking-[0.16em] sm:tracking-[0.18em] text-[#F2D9A0] hover:text-[#FAF6EE] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF6A] rounded-sm px-0.5"
          >
            <span className="sm:hidden">S &amp; A</span>
            <span className="hidden sm:inline">{WEDDING_DETAILS.coupleDisplay}</span>
          </a>

          {/* Zone 2: Clean single-line chapter navigation */}
          <nav
            aria-label="Wedding invitation sections"
            className="flex items-center gap-2 min-[380px]:gap-3 sm:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className={`relative py-2 font-display text-[9.5px] min-[380px]:text-[10px] sm:text-xs tracking-[0.06em] min-[380px]:tracking-[0.1em] sm:tracking-[0.16em] uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF6A] rounded-sm ${
                    isActive
                      ? 'text-[#F2D9A0]'
                      : 'text-[#C8D0DC]/80 hover:text-[#FAF6EE]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0.5 h-[1px] bg-[#D4AF6A] transition-transform duration-300 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onSaveDate}
              className="inline-flex items-center gap-1 min-[380px]:gap-1.5 rounded-sm border border-[#D4AF6A]/65 bg-[#D4AF6A]/10 px-2 min-[380px]:px-2.5 py-1.5 sm:px-4 sm:py-2 font-display text-[9.5px] min-[380px]:text-[10px] sm:text-[11px] tracking-[0.08em] min-[380px]:tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#F5DFAF] hover:bg-[#D4AF6A]/22 hover:border-[#F2D9A0] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
            >
              {calendarSaved ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#F2D9A0]" aria-hidden="true" />
                  <span>Saved</span>
                </>
              ) : (
                <>
                  <Calendar className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
                  <span className="sm:hidden">Save</span>
                  <span className="hidden sm:inline">Save Date</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Subtle right-edge chapter rail on large desktop screens */}
      <aside
        aria-label="Page progress"
        className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-center gap-5"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-label={`Go to Page ${item.numeral}: ${item.label}`}
              aria-current={isActive ? 'step' : undefined}
              className="group flex items-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF6A] p-1"
            >
              <span
                className={`font-display text-[10px] tracking-[0.2em] transition-opacity duration-200 ${
                  isActive
                    ? 'text-[#F2D9A0] opacity-100'
                    : 'text-[#C8D0DC]/60 opacity-0 group-hover:opacity-100'
                }`}
              >
                {item.numeral}
              </span>
              <span
                className={`block h-2.5 w-2.5 rotate-45 border transition-all duration-300 ${
                  isActive
                    ? 'border-[#F2D9A0] bg-[#D4AF6A] scale-110'
                    : 'border-[#D4AF6A]/55 bg-transparent group-hover:border-[#F2D9A0]'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
