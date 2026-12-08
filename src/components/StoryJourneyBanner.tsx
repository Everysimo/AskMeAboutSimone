import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { type RefObject, useRef, useState } from 'react';
import { slugifySegment, trackSignal } from '../analytics';
import { MediaPicture } from '../formatMessage';
import { UI_COPY, type Locale } from '../i18n';

gsap.registerPlugin(useGSAP);

interface StoryStep {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  alt?: string;
  href?: string;
}

export interface StoryJourneyBannerProps {
  lang: Locale;
  scrollerRef: RefObject<HTMLDivElement | null>;
  onAsk: () => void;
}

// Fixed track geometry so SVG dashed connectors align deterministically with the 7 nodes.
// TRACK_PAD_X * 2 === NODE_GAP (72px) keeps spacing uniform across the seamless loop seam.
const NODE_W = 240;
const NODE_GAP = 72;
const TRACK_PAD_X = 36;
const TRACK_W = TRACK_PAD_X * 2 + 7 * NODE_W + 6 * NODE_GAP; // 2184
const TRACK_H = 324;
const Y_TOP = 90;
const Y_BOTTOM = 186;

export default function StoryJourneyBanner({
  lang,
  scrollerRef,
  onAsk,
}: StoryJourneyBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const loopTweenRef = useRef<gsap.core.Tween | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [previewStep, setPreviewStep] = useState<StoryStep | null>(null);

  const t = UI_COPY[lang];
  const steps = t.home.storySteps as readonly StoryStep[];

  const connectors = steps.slice(0, -1).map((step, i) => {
    const x1 = TRACK_PAD_X + i * (NODE_W + NODE_GAP) + NODE_W + 6;
    const x2 = TRACK_PAD_X + (i + 1) * (NODE_W + NODE_GAP) - 8;
    const y1 = i % 2 === 0 ? Y_TOP : Y_BOTTOM;
    const y2 = (i + 1) % 2 === 0 ? Y_TOP : Y_BOTTOM;
    const d = `M ${x1} ${y1} C ${x1 + 28} ${y1}, ${x2 - 28} ${y2}, ${x2} ${y2}`;
    return { id: `${step.id}-${steps[i + 1].id}`, d };
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const root = sectionRef.current;
        const inner = marqueeInnerRef.current;
        if (!root || !inner) return;

        const firstTrackNodes = root.querySelectorAll<HTMLElement>('.story-track--primary .story-node');
        const maskPaths = root.querySelectorAll<SVGPathElement>('.story-mask-path');

        gsap.set(firstTrackNodes, { opacity: 0, y: 14, scale: 0.96 });
        gsap.set(maskPaths, { strokeDasharray: 100, strokeDashoffset: 100 });

        loopTweenRef.current = gsap.to(inner, {
          xPercent: -50,
          duration: 36,
          ease: 'none',
          repeat: -1,
        });

        const playEntrance = () => {
          const tl = gsap.timeline();
          tl.to(firstTrackNodes, {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.08,
            duration: 0.45,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }).to(
            maskPaths,
            {
              strokeDashoffset: 0,
              stagger: 0.08,
              duration: 0.4,
              ease: 'power2.out',
            },
            0.12,
          );
        };

        if ('IntersectionObserver' in window) {
          const observer = new IntersectionObserver(
            (entries) => {
              if (!entries.some((e) => e.isIntersecting)) return;
              observer.disconnect();
              playEntrance();
            },
            { root: scrollerRef.current ?? null, threshold: 0.12 },
          );
          observer.observe(root);
          return () => {
            observer.disconnect();
            loopTweenRef.current = null;
          };
        }

        playEntrance();
        return () => {
          loopTweenRef.current = null;
        };
      });
    },
    { scope: sectionRef, dependencies: [lang] },
  );

  const setLoopSpeed = (targetScale: number) => {
    if (!loopTweenRef.current) return;
    gsap.to(loopTweenRef.current, { timeScale: targetScale, duration: 0.35, ease: 'power2.out' });
  };

  const openLightbox = (step: StoryStep) => {
    trackSignal(
      'story_step_opened',
      { stepId: step.id },
      { route: '/_f/story/[id]', path: `/_f/story/${slugifySegment(step.id)}` },
    );
    setPreviewStep(step);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setPreviewStep(null);
  };

  const renderTrack = (copyIndex: 0 | 1) => {
    const isClone = copyIndex === 1;
    return (
      <div
        key={copyIndex}
        className={`story-track ${isClone ? 'story-track--clone' : 'story-track--primary'}`}
        style={{ width: TRACK_W, height: TRACK_H }}
        aria-hidden={isClone || undefined}
      >
        <svg
          className="story-svg"
          viewBox={`0 0 ${TRACK_W} ${TRACK_H}`}
          width={TRACK_W}
          height={TRACK_H}
          aria-hidden="true"
        >
          <defs>
            <marker
              id={`story-arrow-${copyIndex}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 1 1.5 L 8.5 5 L 1 8.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
            {connectors.map((c) => (
              <mask key={`m-${copyIndex}-${c.id}`} id={`mask-${copyIndex}-${c.id}`}>
                <path
                  className="story-mask-path"
                  d={c.d}
                  pathLength={100}
                  fill="none"
                  stroke="white"
                  strokeWidth="6"
                />
              </mask>
            ))}
          </defs>

          {connectors.map((c) => (
            <path
              key={`${copyIndex}-${c.id}`}
              className="story-connector"
              d={c.d}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeDasharray="6 6"
              strokeLinecap="round"
              markerEnd={`url(#story-arrow-${copyIndex})`}
              mask={`url(#mask-${copyIndex}-${c.id})`}
            />
          ))}
        </svg>

        {steps.map((step, i) => {
          const isTop = i % 2 === 0;
          const isNext = !step.image;

          return (
            <div
              key={`${copyIndex}-${step.id}`}
              className={`story-node ${isTop ? 'story-node--top' : 'story-node--bottom'}`}
            >
              {isNext ? (
                <button
                  type="button"
                  className="story-next-card"
                  onClick={onAsk}
                  tabIndex={isClone ? -1 : undefined}
                  aria-label={`${step.title} — ${step.subtitle}`}
                >
                  <span className="story-next-card__q" aria-hidden="true">
                    ?
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  className="story-photo-wrap story-photo-btn"
                  onClick={() => openLightbox(step)}
                  tabIndex={isClone ? -1 : undefined}
                  aria-label={`${t.media.expandAriaPrefix}: ${step.title}`}
                >
                  <MediaPicture
                    src={step.image!}
                    alt={isClone ? '' : (step.alt ?? step.title)}
                    className="story-photo"
                    loading={isClone ? 'lazy' : 'eager'}
                    decoding="async"
                  />
                </button>
              )}

              {step.href ? (
                <a
                  href={step.href}
                  className="story-caption story-caption--link"
                  tabIndex={isClone ? -1 : undefined}
                >
                  <span className="story-caption__title">
                    {step.title} <span aria-hidden="true">↗</span>
                  </span>
                  <span className="story-caption__sub">{step.subtitle}</span>
                </a>
              ) : (
                <div className="story-caption">
                  <span className="story-caption__title">{step.title}</span>
                  <span className="story-caption__sub">{step.subtitle}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="story-banner"
      aria-label={t.home.storyTitle}
      onMouseEnter={() => setLoopSpeed(0)}
      onMouseLeave={() => setLoopSpeed(1)}
      onFocusCapture={() => setLoopSpeed(0)}
      onBlurCapture={() => setLoopSpeed(1)}
    >
      <div className="story-banner__head">
        <h2 className="home-section-kicker">{t.home.storyTitle}</h2>
      </div>

      <div className="story-viewport">
        <div ref={marqueeInnerRef} className="story-marquee-inner">
          {renderTrack(0)}
          {renderTrack(1)}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="media-lightbox"
        aria-label={previewStep?.title ?? t.media.previewTitle}
        onClose={() => setPreviewStep(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        {previewStep?.image && (
          <div className="media-lightbox__panel">
            <div className="media-lightbox__bar">
              <span className="media-lightbox__title">
                {previewStep.title} · {previewStep.subtitle}
              </span>
              <div className="media-lightbox__actions">
                {previewStep.href && (
                  <a
                    href={previewStep.href}
                    className="home-open-pill"
                    onClick={closeLightbox}
                  >
                    <span>{t.home.openDetail}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                )}
                <button
                  type="button"
                  className="lightbox-close-btn"
                  onClick={closeLightbox}
                  aria-label={t.media.closePreviewAria}
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="media-lightbox__stage">
              <MediaPicture
                src={previewStep.image}
                alt={previewStep.alt ?? previewStep.title}
                loading="eager"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
