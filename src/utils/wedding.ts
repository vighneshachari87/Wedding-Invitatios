export interface WeddingDetails {
  invocation: string;
  brideTitle: string;
  brideName: string;
  brideQualification: string;
  groomTitle: string;
  groomName: string;
  groomQualification: string;
  coupleDisplay: string;
  taglineLines: readonly string[];
  dateDisplay: string;
  dayOfWeek: string;
  dateNumeric: string;
  weddingDateIso: string;
  muhurthamLabel: string;
  muhurthamDetail: string;
  venueName: string;
  venueLocation: string;
  fullVenueAddress: string;
  coverImagePath: string;
  couplePortraitPath: string;
  blessingsParagraph: string;
  blessingsSignOff: string;
  blessingsFamilies: string;
}

export function resolveAssetPath(
  assetPath: string,
  baseUrl?: string,
): string {
  const runtimeBase =
    typeof baseUrl === 'string'
      ? baseUrl
      : typeof import.meta !== 'undefined' &&
          typeof import.meta.env !== 'undefined' &&
          typeof import.meta.env.BASE_URL === 'string'
        ? import.meta.env.BASE_URL
        : '/';

  const normalizedBase = runtimeBase.endsWith('/')
    ? runtimeBase
    : `${runtimeBase}/`;
  const normalizedAsset = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedAsset}`;
}

export const WEDDING_DETAILS: WeddingDetails = {
  invocation: '|| Sri Ganeshaya Namaha ||',
  brideTitle: 'Smt.',
  brideName: 'Suvarna',
  brideQualification: '(B.E.)',
  groomTitle: 'Chi.',
  groomName: 'Ajay',
  groomQualification: '(B.E.)',
  coupleDisplay: 'Suvarna & Ajay',
  taglineLines: [
    'Two Hearts...',
    'One Beautiful Journey...',
    'Together Forever...',
  ],
  dateDisplay: 'Sunday, 13th December 2026',
  dayOfWeek: 'Sunday',
  dateNumeric: '13 · XII · 2026',
  // Auspicious morning Muhurtham in IST (+05:30)
  weddingDateIso: '2026-12-13T09:30:00+05:30',
  muhurthamLabel: 'Shubha Muhurtham',
  muhurthamDetail: 'Auspicious Morning Hour · Followed by Wedding Feast',
  venueName: 'Okkaligara Sabha Bhavana',
  venueLocation: 'Honavara Tq, Kelaginur Village.',
  fullVenueAddress:
    'Okkaligara Sabha Bhavana, Honavara Tq, Kelaginur Village, Karnataka',
  coverImagePath: resolveAssetPath('assets/suvarna-ajay-cover.jpg'),
  couplePortraitPath: resolveAssetPath('assets/suvarna-ajay-portrait-graded.jpg'),
  blessingsParagraph:
    'Your presence will make our celebration even more special. We warmly invite you and your family to join us and bless the couple as they begin their beautiful journey together.',
  blessingsSignOff: 'With love, gratitude and warm regards,',
  blessingsFamilies: 'The Families of Suvarna & Ajay.',
};

export type CountdownStatus = 'upcoming' | 'today' | 'passed';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  status: CountdownStatus;
}

export function getCountdownParts(
  now: Date,
  target: Date = new Date(WEDDING_DETAILS.weddingDateIso),
): CountdownParts {
  const diffMs = target.getTime() - now.getTime();

  const sameCalendarDay =
    now.getUTCFullYear() === target.getUTCFullYear() &&
    now.getUTCMonth() === target.getUTCMonth() &&
    now.getUTCDate() === target.getUTCDate();

  if (diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      status: sameCalendarDay ? 'today' : 'passed',
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    status: 'upcoming',
  };
}

export function formatTwoDigits(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return safe < 10 ? `0${safe}` : String(safe);
}

export function getVenueMapsUrl(
  venueName: string = WEDDING_DETAILS.venueName,
  venueLocation: string = WEDDING_DETAILS.venueLocation,
): string {
  const query = encodeURIComponent(`${venueName}, ${venueLocation}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildIcsCalendarContent(
  details: WeddingDetails = WEDDING_DETAILS,
): string {
  const summary = escapeIcsText(`Wedding of ${details.coupleDisplay}`);
  const location = escapeIcsText(
    `${details.venueName}, ${details.venueLocation}`,
  );
  const description = escapeIcsText(
    `${details.invocation}\nWedding Invitation of ${details.brideTitle} ${details.brideName} ${details.brideQualification} & ${details.groomTitle} ${details.groomName} ${details.groomQualification}.\n${details.dateDisplay} at ${details.venueName}, ${details.venueLocation}\n\n${details.blessingsParagraph}`,
  );

  // December 13, 2026 09:00 IST (03:30 UTC) to 15:00 IST (09:30 UTC)
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Suvarna & Ajay//Royal Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:suvarna-ajay-wedding-20261213@royalinvitation',
    'DTSTAMP:20261127T120000Z',
    'DTSTART:20261213T033000Z',
    'DTEND:20261213T093000Z',
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

export type SectionId = 'cover' | 'invitation' | 'blessings';

export interface SectionAnchor {
  id: SectionId;
  top: number;
}

export function getActiveSectionId(
  scrollY: number,
  anchors: readonly SectionAnchor[],
  viewportHeight: number,
): SectionId {
  if (anchors.length === 0) {
    return 'cover';
  }
  const probeLine = scrollY + viewportHeight * 0.35;
  let active: SectionId = anchors[0].id;
  for (const anchor of anchors) {
    if (probeLine >= anchor.top) {
      active = anchor.id;
    }
  }
  return active;
}
