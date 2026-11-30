import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WEDDING_DETAILS,
  buildIcsCalendarContent,
  formatTwoDigits,
  getActiveSectionId,
  getCountdownParts,
  getVenueMapsUrl,
  resolveAssetPath,
} from './wedding';

test('resolveAssetPath builds valid URLs for root, relative, and GitHub Pages subpaths', () => {
  assert.equal(
    resolveAssetPath('assets/suvarna-ajay-cover.jpg', '/'),
    '/assets/suvarna-ajay-cover.jpg',
  );
  assert.equal(
    resolveAssetPath('assets/suvarna-ajay-cover.jpg', './'),
    './assets/suvarna-ajay-cover.jpg',
  );
  assert.equal(
    resolveAssetPath('/assets/suvarna-ajay-cover.jpg', '/Wedding-Invitation-/'),
    '/Wedding-Invitation-/assets/suvarna-ajay-cover.jpg',
  );
  assert.equal(
    resolveAssetPath('assets/suvarna-ajay-portrait-graded.jpg', '/Wedding-Invitation-'),
    '/Wedding-Invitation-/assets/suvarna-ajay-portrait-graded.jpg',
  );
});

test('WEDDING_DETAILS preserves exact names, date, venue, and blessings copy', () => {
  assert.equal(WEDDING_DETAILS.brideName, 'Suvarna');
  assert.equal(WEDDING_DETAILS.groomName, 'Ajay');
  assert.equal(WEDDING_DETAILS.dateDisplay, 'Sunday, 13th December 2026');
  assert.equal(WEDDING_DETAILS.venueName, 'Okkaligara Sabha Bhavana');
  assert.equal(WEDDING_DETAILS.venueLocation, 'Honavara Tq, Kelaginur Village.');
  assert.equal(
    WEDDING_DETAILS.blessingsParagraph,
    'Your presence will make our celebration even more special. We warmly invite you and your family to join us and bless the couple as they begin their beautiful journey together.',
  );
  assert.equal(WEDDING_DETAILS.blessingsFamilies, 'The Families of Suvarna & Ajay.');
  assert.equal(WEDDING_DETAILS.coverImagePath, '/assets/suvarna-ajay-cover.jpg');
  assert.equal(
    WEDDING_DETAILS.couplePortraitPath,
    '/assets/suvarna-ajay-portrait-graded.jpg',
  );
});

test('getCountdownParts calculates upcoming days, hours, minutes, and seconds accurately', () => {
  const target = new Date('2026-12-13T04:00:00Z');
  const now = new Date('2026-12-10T01:28:15Z');
  const parts = getCountdownParts(now, target);

  assert.equal(parts.status, 'upcoming');
  assert.equal(parts.days, 3);
  assert.equal(parts.hours, 2);
  assert.equal(parts.minutes, 31);
  assert.equal(parts.seconds, 45);
});

test('getCountdownParts clamps to zero on wedding day and after', () => {
  const target = new Date('2026-12-13T04:00:00Z');

  const sameDayLater = getCountdownParts(new Date('2026-12-13T10:00:00Z'), target);
  assert.equal(sameDayLater.status, 'today');
  assert.equal(sameDayLater.days, 0);
  assert.equal(sameDayLater.hours, 0);

  const nextDay = getCountdownParts(new Date('2026-12-15T10:00:00Z'), target);
  assert.equal(nextDay.status, 'passed');
  assert.equal(nextDay.days, 0);
  assert.equal(nextDay.seconds, 0);
});

test('formatTwoDigits pads single digits and clamps negatives', () => {
  assert.equal(formatTwoDigits(0), '00');
  assert.equal(formatTwoDigits(7), '07');
  assert.equal(formatTwoDigits(16), '16');
  assert.equal(formatTwoDigits(-4), '00');
});

test('buildIcsCalendarContent produces valid RFC 5545 event with escaped fields', () => {
  const ics = buildIcsCalendarContent(WEDDING_DETAILS);
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.includes('SUMMARY:Wedding of Suvarna & Ajay\r\n'));
  assert.ok(ics.includes('DTSTART:20261213T033000Z\r\n'));
  assert.ok(ics.includes('Okkaligara Sabha Bhavana\\, Honavara Tq\\, Kelaginur Village.'));
  assert.ok(ics.trimEnd().endsWith('END:VCALENDAR'));
});

test('getVenueMapsUrl encodes venue and village query safely', () => {
  const url = getVenueMapsUrl();
  assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.ok(url.includes('Okkaligara%20Sabha%20Bhavana'));
  assert.ok(url.includes('Kelaginur%20Village'));
});

test('getActiveSectionId identifies active page from scroll position', () => {
  const anchors = [
    { id: 'cover' as const, top: 0 },
    { id: 'invitation' as const, top: 900 },
    { id: 'blessings' as const, top: 1950 },
  ];

  assert.equal(getActiveSectionId(0, anchors, 900), 'cover');
  assert.equal(getActiveSectionId(620, anchors, 900), 'invitation');
  assert.equal(getActiveSectionId(1700, anchors, 900), 'blessings');
});
