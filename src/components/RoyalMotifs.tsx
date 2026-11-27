import React from 'react';

interface MotifProps {
  className?: string;
}

/**
 * Minimalist gold line-art Ganesha crest inspired by the top-right motif
 * on Suvarna & Ajay's original invitation cover.
 */
export function GaneshaEmblem({ className = 'w-12 h-12' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Crown */}
      <path
        d="M32 18L36 10L40 15L44 10L48 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 22H50"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Tilak */}
      <path
        d="M40 24.5V29.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="40" cy="32" r="1.2" fill="currentColor" />
      {/* Ears */}
      <path
        d="M29 27C21 26 18 35 22 41C24.5 44.5 28 43 30 39"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M51 27C59 26 62 35 58 41C55.5 44.5 52 43 50 39"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Head & Trunk */}
      <path
        d="M31 28C31 24 35 22 40 22C45 22 49 24 49 28C49 34 45 38 43 43C41.5 46.8 43.2 51 47.2 50.5C49.5 50.2 50.5 48.2 49.6 46.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Eyes */}
      <circle cx="35.5" cy="31" r="1.15" fill="currentColor" />
      <circle cx="44.5" cy="31" r="1.15" fill="currentColor" />
      {/* Tusks */}
      <path
        d="M35.5 38.5C34 40 33 41.5 32.5 42.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M44.5 38.5C45.6 39.6 46.2 40.4 46.7 41.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Sacred lotus base */}
      <path
        d="M25 58C30 53.5 35 53 40 56C45 53 50 53.5 55 58"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M22 63C28 60 34 61 40 64C46 61 52 60 58 63"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="40" cy="68" r="1.6" fill="currentColor" />
    </svg>
  );
}

/**
 * Refined champagne-gold horizontal lotus & diamond divider.
 */
export function OrnamentalDivider({
  className = 'w-64',
  variant = 'lotus',
}: MotifProps & { variant?: 'lotus' | 'heart' }) {
  return (
    <svg
      viewBox="0 0 320 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 14H126"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <path
        d="M194 14H312"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <path
        d="M114 14C122 14 126 9 132 9C136 9 138 11.5 138 14C138 16.5 136 19 132 19C126 19 122 14 114 14Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.8"
      />
      <path
        d="M206 14C198 14 194 9 188 9C184 9 182 11.5 182 14C182 16.5 184 19 188 19C194 19 198 14 206 14Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.8"
      />
      {variant === 'heart' ? (
        <path
          d="M160 22C160 22 150 15.8 150 10.6C150 7.9 152.1 6 154.6 6C156.5 6 158.3 7.1 160 8.9C161.7 7.1 163.5 6 165.4 6C167.9 6 170 7.9 170 10.6C170 15.8 160 22 160 22Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      ) : (
        <>
          <path
            d="M160 5L168 14L160 23L152 14L160 5Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="160" cy="14" r="2.2" fill="currentColor" />
        </>
      )}
      <circle cx="144" cy="14" r="1.4" fill="currentColor" fillOpacity="0.8" />
      <circle cx="176" cy="14" r="1.4" fill="currentColor" fillOpacity="0.8" />
    </svg>
  );
}

/**
 * Delicate gold-leaf botanical rosette & branch corner filigree.
 */
export function FloralCornerFiligree({
  className = 'w-32 h-32',
}: MotifProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Corner frame angle */}
      <path
        d="M10 132V24C10 16.2 16.2 10 24 10H132"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.5"
      />
      <path
        d="M18 112V28C18 22.5 22.5 18 28 18H112"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.32"
      />
      {/* Botanical curved vines */}
      <path
        d="M28 28C46 31 64 26 84 18"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M28 28C31 46 26 64 18 84"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M32 32C48 44 60 56 68 72"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      {/* Leaves along upper vine */}
      <path
        d="M48 27C52 19 60 17 65 20C60 25 53 28 48 27Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M68 23C73 16 82 14 88 16C83 22 75 24 68 23Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1"
      />
      {/* Leaves along left vine */}
      <path
        d="M27 48C19 52 17 60 20 65C25 60 28 53 27 48Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M23 68C16 73 14 82 16 88C22 83 24 75 23 68Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1"
      />
      {/* Diagonal leaf accents */}
      <path
        d="M46 44C54 41 61 44 63 49C56 51 49 49 46 44Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="0.95"
      />
      <path
        d="M44 46C41 54 44 61 49 63C51 56 49 49 44 46Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="0.95"
      />
      {/* Center corner lotus blossom */}
      <circle
        cx="28"
        cy="28"
        r="9"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <circle
        cx="28"
        cy="28"
        r="4.5"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="28" cy="28" r="1.8" fill="currentColor" />
      {/* Tiny gold dew dots */}
      <circle cx="96" cy="18" r="1.5" fill="currentColor" fillOpacity="0.65" />
      <circle cx="18" cy="96" r="1.5" fill="currentColor" fillOpacity="0.65" />
      <circle cx="72" cy="76" r="1.3" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Slender hanging palace brass lantern with warm ambient glow,
 * inspired by the golden lanterns on the cover photograph.
 */
export function HangingLantern({
  className = 'w-12 h-36',
  cordHeight = 42,
}: MotifProps & { cordHeight?: number }) {
  const topY = cordHeight;
  return (
    <svg
      viewBox="0 0 64 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE7B0" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#D4AF6A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#D4AF6A" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Hanging chain */}
      <line
        x1="32"
        y1="0"
        x2="32"
        y2={topY}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="2 2.5"
      />
      {/* Ring */}
      <circle cx="32" cy={topY + 4} r="3.5" stroke="currentColor" strokeWidth="1.2" />
      {/* Dome */}
      <path
        d={`M20 ${topY + 20}C20 ${topY + 12} 25 ${topY + 8} 32 ${topY + 8}C39 ${topY + 8} 44 ${topY + 12} 44 ${topY + 20}H20Z`}
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.16"
      />
      {/* Warm inner glow */}
      <circle cx="32" cy={topY + 38} r="22" fill="url(#lanternGlow)" />
      {/* Lantern body */}
      <path
        d={`M22 ${topY + 20}L19 ${topY + 48}C19 ${topY + 54} 24 ${topY + 58} 32 ${topY + 58}C40 ${topY + 58} 45 ${topY + 54} 45 ${topY + 48}L42 ${topY + 20}H22Z`}
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.1"
      />
      {/* Arch lattice */}
      <path
        d={`M26 ${topY + 22}V${topY + 55}M38 ${topY + 22}V${topY + 55}`}
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      {/* Flame */}
      <path
        d={`M32 ${topY + 31}C34.5 ${topY + 35.5} 35 ${topY + 39} 32 ${topY + 42.5}C29 ${topY + 39} 29.5 ${topY + 35.5} 32 ${topY + 31}Z`}
        fill="#FBE5B2"
      />
      {/* Tassel finial */}
      <path
        d={`M28 ${topY + 58}L32 ${topY + 67}L36 ${topY + 58}`}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy={topY + 70} r="1.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Traditional Indian royal pavilion & scalloped mandapa frieze echoing
 * the heritage silhouette along the base of the original invitation cover.
 */
export function RoyalMandapaFrieze({ className = 'w-full max-w-xl h-16' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 600 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Horizon line */}
      <line
        x1="20"
        y1="62"
        x2="580"
        y2="62"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      {/* Left miniature chhatri dome */}
      <path
        d="M84 62V40M116 62V40M78 40H122M84 40C84 28 92 22 100 18C108 22 116 28 116 40"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeOpacity="0.65"
      />
      <path
        d="M100 11V18M92 62V48C92 43.5 95.5 41 100 41C104.5 41 108 43.5 108 48V62"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      {/* Right miniature chhatri dome */}
      <path
        d="M484 62V40M516 62V40M478 40H522M484 40C484 28 492 22 500 18C508 22 516 28 516 40"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeOpacity="0.65"
      />
      <path
        d="M500 11V18M492 62V48C492 43.5 495.5 41 500 41C504.5 41 508 43.5 508 48V62"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      {/* Connecting royal scalloped arches */}
      <path
        d="M122 52C145 52 152 38 175 38C198 38 205 52 228 52C251 52 260 28 300 24C340 28 349 52 372 52C395 52 402 38 425 38C448 38 455 52 478 52"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.55"
      />
      {/* Central finial crest */}
      <path
        d="M300 10L305 18L300 24L295 18L300 10Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.8"
      />
      <circle cx="300" cy="45" r="2.2" fill="currentColor" fillOpacity="0.7" />
      <circle cx="175" cy="52" r="1.6" fill="currentColor" fillOpacity="0.5" />
      <circle cx="425" cy="52" r="1.6" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}
