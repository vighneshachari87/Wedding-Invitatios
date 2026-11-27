/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BlessingsPage } from './components/BlessingsPage';
import { CoverLightboxModal } from './components/CoverLightboxModal';
import { CoverPage } from './components/CoverPage';
import { InvitationPage } from './components/InvitationPage';
import { NavigationBar } from './components/NavigationBar';
import {
  WEDDING_DETAILS,
  buildIcsCalendarContent,
  getActiveSectionId,
  type SectionAnchor,
  type SectionId,
} from './utils/wedding';

const SECTION_IDS: readonly SectionId[] = ['cover', 'invitation', 'blessings'];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('cover');
  const [scrolled, setScrolled] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [calendarSaved, setCalendarSaved] = useState(false);

  const navigateToSection = useCallback((sectionId: SectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(sectionId);
  }, []);

  const handleSaveDate = useCallback(() => {
    const icsContent = buildIcsCalendarContent(WEDDING_DETAILS);
    const blob = new Blob([icsContent], {
      type: 'text/calendar;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Suvarna-and-Ajay-Wedding-2026.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 3000);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);

      const anchors: SectionAnchor[] = [];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          anchors.push({ id, top: el.offsetTop });
        }
      }
      setActiveSection(getActiveSectionId(y, anchors, window.innerHeight));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#071324] text-[#F7F1E3]">
      <NavigationBar
        activeSection={activeSection}
        scrolled={scrolled}
        calendarSaved={calendarSaved}
        onNavigate={navigateToSection}
        onSaveDate={handleSaveDate}
      />

      <main>
        <CoverPage
          onOpenInvitation={() => navigateToSection('invitation')}
          onInspectCover={() => setLightboxOpen(true)}
        />

        <InvitationPage
          calendarSaved={calendarSaved}
          onSaveDate={handleSaveDate}
        />

        <BlessingsPage
          onReturnToCover={() => navigateToSection('cover')}
        />
      </main>

      <CoverLightboxModal
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
