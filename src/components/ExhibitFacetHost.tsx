import { useEffect, useState } from 'react';
import type { SectionId } from '../data/exhibitionData';
import { prefersReducedMotion } from '../three/webglUtils';
import { AboutMeView } from './views/AboutMeView';
import { ContactView } from './views/ContactView';
import { MyWorkView } from './views/MyWorkView';
import { SchoolView } from './views/SchoolView';
import { SidequestsView } from './views/SidequestsView';

interface ExhibitFacetHostProps {
  openSection: SectionId | null;
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
}

export function ExhibitFacetHost({
  openSection,
  onBackToRoom,
  onSwitchSection,
}: ExhibitFacetHostProps) {
  const [renderedSection, setRenderedSection] = useState<SectionId | null>(openSection);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (openSection) {
      setRenderedSection(openSection);
      setIsExiting(false);
      return;
    }

    if (!renderedSection) {
      return;
    }

    if (prefersReducedMotion()) {
      setRenderedSection(null);
      setIsExiting(false);
      return;
    }

    setIsExiting(true);
    const timer = window.setTimeout(() => {
      setRenderedSection(null);
      setIsExiting(false);
    }, 380);

    return () => window.clearTimeout(timer);
  }, [openSection, renderedSection]);

  if (!renderedSection) {
    return null;
  }

  switch (renderedSection) {
    case 'about-me':
      return (
        <AboutMeView
          key="about-me"
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          isExiting={isExiting}
        />
      );
    case 'my-work':
      return (
        <MyWorkView
          key="my-work"
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          isExiting={isExiting}
        />
      );
    case 'school':
      return (
        <SchoolView
          key="school"
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          isExiting={isExiting}
        />
      );
    case 'sidequests':
      return (
        <SidequestsView
          key="sidequests"
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          isExiting={isExiting}
        />
      );
    case 'contact':
      return (
        <ContactView
          key="contact"
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          isExiting={isExiting}
        />
      );
    default:
      return null;
  }
}
