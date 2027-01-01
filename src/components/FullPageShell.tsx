import { type ReactNode, type RefObject } from 'react';
import { ROOM_EXHIBITS, type LegalPageId, type SectionId } from '../data/exhibitionData';

interface FullPageShellProps {
  sectionId: SectionId | LegalPageId;
  isExiting: boolean;
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
  disableScroll?: boolean;
  children: ReactNode;
}

export function FullPageShell({
  sectionId,
  isExiting,
  scrollContainerRef,
  disableScroll = false,
  children,
}: FullPageShellProps) {
  const currentMeta = ROOM_EXHIBITS.find((e) => e.id === sectionId);
  const regionLabel = currentMeta
    ? `${currentMeta.label} — FAYE BAUTISTA`
    : sectionId === 'privacy'
      ? 'Privacy Policy — FAYE BAUTISTA'
      : 'Terms of Use — FAYE BAUTISTA';

  return (
    <div
      data-route={sectionId}
      role="region"
      aria-label={regionLabel}
      className={`print-fullpage-shell route-page-canvas fixed inset-0 z-40 flex h-[100dvh] flex-col overflow-x-hidden ${
        isExiting ? 'animate-fullpage-exit pointer-events-none' : 'animate-fullpage-enter'
      }`}
    >
      {/* Full-Bleed Scrollable Page Interior (unified NavBar floats at app shell level) */}
      <div
        ref={scrollContainerRef}
        className={`relative flex-1 overflow-x-hidden ${
          disableScroll ? 'overflow-hidden' : 'page-scroll overflow-y-auto scroll-smooth'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
