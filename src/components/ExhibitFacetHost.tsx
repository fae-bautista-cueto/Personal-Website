import { lazy, Suspense, useEffect, useState } from 'react';
import type { SectionId } from '../data/exhibitionData';
import { prefersReducedMotion } from '../three/webglUtils';

const AboutMeView = lazy(() =>
  import('./views/AboutMeView').then((m) => ({ default: m.AboutMeView })),
);
const ContactView = lazy(() =>
  import('./views/ContactView').then((m) => ({ default: m.ContactView })),
);
const MyWorkView = lazy(() =>
  import('./views/MyWorkView').then((m) => ({ default: m.MyWorkView })),
);
const SchoolView = lazy(() =>
  import('./views/SchoolView').then((m) => ({ default: m.SchoolView })),
);
const SidequestsView = lazy(() =>
  import('./views/SidequestsView').then((m) => ({ default: m.SidequestsView })),
);

interface ExhibitFacetHostProps {
  openSection: SectionId | null;
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
}

const PageLoadingFallback = (
  <div className="route-page-canvas fixed inset-0 z-30 flex items-center justify-center bg-[#EDE9E1]/95">
    <span className="font-mono-index text-[10.5px] tracking-[0.16em] text-[#78716C] uppercase">
      Opening room…
    </span>
  </div>
);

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

  let view: React.ReactNode = null;

  switch (renderedSection) {
    case 'about-me':
      view = (
        <AboutMeView
          key="about-me"
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          isExiting={isExiting}
        />
      );
      break;
    case 'my-work':
      view = (
        <MyWorkView
          key="my-work"
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          isExiting={isExiting}
        />
      );
      break;
    case 'school':
      view = (
        <SchoolView
          key="school"
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          isExiting={isExiting}
        />
      );
      break;
    case 'sidequests':
      view = (
        <SidequestsView
          key="sidequests"
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          isExiting={isExiting}
        />
      );
      break;
    case 'contact':
      view = (
        <ContactView
          key="contact"
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          isExiting={isExiting}
        />
      );
      break;
    default:
      return null;
  }

  return <Suspense fallback={PageLoadingFallback}>{view}</Suspense>;
}
