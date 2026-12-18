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
}

export function ExhibitFacetHost({ openSection, onBackToRoom }: ExhibitFacetHostProps) {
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
    }, 210);

    return () => window.clearTimeout(timer);
  }, [openSection, renderedSection]);

  if (!renderedSection) {
    return null;
  }

  switch (renderedSection) {
    case 'about-me':
      return <AboutMeView onBackToRoom={onBackToRoom} isExiting={isExiting} />;
    case 'my-work':
      return <MyWorkView onBackToRoom={onBackToRoom} isExiting={isExiting} />;
    case 'school':
      return <SchoolView onBackToRoom={onBackToRoom} isExiting={isExiting} />;
    case 'sidequests':
      return <SidequestsView onBackToRoom={onBackToRoom} isExiting={isExiting} />;
    case 'contact':
      return <ContactView onBackToRoom={onBackToRoom} isExiting={isExiting} />;
    default:
      return null;
  }
}
