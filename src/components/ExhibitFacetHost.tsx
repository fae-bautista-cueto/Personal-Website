import { lazy, Suspense, useEffect, useState } from 'react';
import type { LegalPageId, SectionId } from '../data/exhibitionData';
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
const LegalView = lazy(() =>
  import('./views/LegalView').then((m) => ({ default: m.LegalView })),
);

type ActiveRouteView = SectionId | LegalPageId;

interface ExhibitFacetHostProps {
  openSection: SectionId | null;
  openLegalPage: LegalPageId | null;
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  onOpenLegal: (page: LegalPageId) => void;
}

const PageLoadingFallback = (
  <div className="route-page-canvas fixed inset-0 z-30 flex items-center justify-center bg-[#EDE9E1]/95">
    <span className="font-mono-index text-[10.5px] tracking-[0.16em] text-[#78716C] uppercase">
      Loading…
    </span>
  </div>
);

export function ExhibitFacetHost({
  openSection,
  openLegalPage,
  onBackToRoom,
  onSwitchSection,
  onOpenLegal,
}: ExhibitFacetHostProps) {
  const targetRoute: ActiveRouteView | null = openLegalPage ?? openSection;
  const [renderedRoute, setRenderedRoute] = useState<ActiveRouteView | null>(targetRoute);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (targetRoute) {
      setRenderedRoute(targetRoute);
      setIsExiting(false);
      return;
    }

    if (!renderedRoute) {
      return;
    }

    if (prefersReducedMotion()) {
      setRenderedRoute(null);
      setIsExiting(false);
      return;
    }

    setIsExiting(true);
    const timer = window.setTimeout(() => {
      setRenderedRoute(null);
      setIsExiting(false);
    }, 380);

    return () => window.clearTimeout(timer);
  }, [targetRoute, renderedRoute]);

  if (!renderedRoute) {
    return null;
  }

  let view: React.ReactNode = null;

  switch (renderedRoute) {
    case 'about-me':
      view = (
        <AboutMeView
          key="about-me"
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          onOpenLegal={onOpenLegal}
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
          onOpenLegal={onOpenLegal}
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
          onOpenLegal={onOpenLegal}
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
          onOpenLegal={onOpenLegal}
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
          onOpenLegal={onOpenLegal}
          isExiting={isExiting}
        />
      );
      break;
    case 'privacy':
    case 'terms':
      view = (
        <LegalView
          key={renderedRoute}
          page={renderedRoute}
          onBackToRoom={onBackToRoom}
          onSwitchSection={onSwitchSection}
          onSwitchLegal={onOpenLegal}
          isExiting={isExiting}
        />
      );
      break;
    default:
      return null;
  }

  return <Suspense fallback={PageLoadingFallback}>{view}</Suspense>;
}
