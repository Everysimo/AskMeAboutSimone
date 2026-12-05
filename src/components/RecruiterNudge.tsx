import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { UI_COPY, type Locale } from '../i18n';
import Magnet from './Magnet';

gsap.registerPlugin(useGSAP);

export type RecruiterAction = 'jd' | 'hire' | 'no_hire';

export interface RecruiterNudgeProps {
  lang: Locale;
  visible: boolean;
  onOpen: () => void;
  onDismiss: () => void;
}

export default function RecruiterNudge({
  lang,
  visible,
  onOpen,
  onDismiss,
}: RecruiterNudgeProps) {
  const [ready, setReady] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const t = UI_COPY[lang].recruiter;

  useEffect(() => {
    if (!visible) {
      setReady(false);
      return;
    }
    const timer = window.setTimeout(() => setReady(true), 1000);
    return () => window.clearTimeout(timer);
  }, [visible]);

  useGSAP(
    () => {
      if (!visible || !ready || !pillRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          pillRef.current,
          { autoAlpha: 0, y: 12, scale: 0.94 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.34,
            ease: 'back.out(1.5)',
            clearProps: 'transform,opacity,visibility',
          },
        );
      });
    },
    { dependencies: [visible, ready], scope: rootRef },
  );

  if (!visible || !ready) return null;

  return (
    <div ref={rootRef} className="recruiter-fab-nudge-wrap" role="region" aria-label={t.nudgeLabel}>
      <Magnet padding={45} magnetStrength={5} maxOffset={8}>
        <div ref={pillRef} className="recruiter-box recruiter-box--floating">
          <button type="button" className="recruiter-box__trigger" onClick={onOpen}>
            <span className="recruiter-nudge__pulse" aria-hidden="true" />
            <span className="recruiter-box__label">{t.nudgeLabel}</span>
            <span className="recruiter-box__arrow" aria-hidden="true">
              →
            </span>
          </button>
          <button
            type="button"
            className="recruiter-box__close"
            onClick={onDismiss}
            aria-label={t.nudgeDismiss}
            title={t.nudgeDismiss}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </Magnet>
    </div>
  );
}
