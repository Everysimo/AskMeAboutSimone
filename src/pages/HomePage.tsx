import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { type RefObject, useRef } from 'react';
import { trackSignal } from '../analytics';
import SimoneModelViewer from '../components/SimoneModelViewer';
import StoryJourneyBanner from '../components/StoryJourneyBanner';
import { PROFILE } from '../content/profile';
import { PROJECTS, type Project } from '../content/projects';
import {
  ImageCarousel,
  MediaPicture,
  ViewportVideo,
  ViewportYoutubePreview,
  type CarouselItem,
} from '../formatMessage';
import { UI_COPY, type Locale } from '../i18n';
import { classifyVideoUrl } from '../mediaParser';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export interface HomePageProps {
  lang: Locale;
  onAsk: () => void;
  onAskStory?: () => void;
  onAskProject: (project: Project, originEl: HTMLElement) => void;
  scrollerRef: RefObject<HTMLDivElement | null>;
}

const FEATURED_IDS = ['miocfo', 'hapgree', 'mateditpro', 'fitrats', 'groomingpro', 'job-finder'] as const;
const SPATIAL_IDS = ['3d-hotel-scan', 'cardefender', 'muxi', 'botanic-ar'] as const;
const HERO_ROLES = [
  'Product Engineer',
  'Forward Deployed Engineer',
  'VR/AR Developer',
  'AI Engineer',
] as const;

function getHomePreviewMedia(
  project: Project,
  lang: Locale,
):
  | { kind: 'youtube'; embedUrl: string; posterUrl?: string }
  | { kind: 'mp4'; url: string; posterUrl?: string }
  | null {
  const candidates = [
    ...(project.videos ?? []).map((v) => v.url),
    ...project.links.map((l) => l.url),
  ];

  // Prefer local MP4 loop when available (e.g. cARdefender), fall back to YouTube
  for (const url of candidates) {
    const meta = classifyVideoUrl(url, project.title, lang);
    if (meta?.provider === 'file') {
      return { kind: 'mp4', url: meta.url, posterUrl: meta.posterUrl };
    }
  }

  for (const url of candidates) {
    const meta = classifyVideoUrl(url, project.title, lang);
    if (meta?.provider === 'youtube' && meta.embedUrl) {
      const idMatch = /\/embed\/([\w-]+)/.exec(meta.embedUrl);
      const id = idMatch?.[1];
      const loopParams = id
        ? `&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&modestbranding=1`
        : '&mute=1&controls=0&playsinline=1';
      return {
        kind: 'youtube',
        embedUrl: `${meta.embedUrl}${loopParams}`,
        posterUrl: meta.posterUrl,
      };
    }
  }

  return null;
}

function HomeProjectCard({
  project,
  lang,
  onAskProject,
  wide = false,
  portrait = false,
  compact = false,
}: {
  project: Project;
  lang: Locale;
  onAskProject: (project: Project, originEl: HTMLElement) => void;
  wide?: boolean;
  portrait?: boolean;
  compact?: boolean;
}) {
  const t = UI_COPY[lang];
  const copy = project.copy[lang];
  const previewMedia = getHomePreviewMedia(project, lang);
  const imageItems: CarouselItem[] = (project.images ?? []).map((img) => ({
    kind: 'image',
    src: img.src,
    alt: img.alt[lang],
  }));

  return (
    <article
      className={`home-project-card ${wide ? 'home-project-card--wide' : ''} ${
        portrait ? 'home-project-card--portrait' : ''
      } ${compact ? 'home-spatial-card' : ''}`}
    >
      {previewMedia ? (
        <a
          href={`#/projects/${project.id}`}
          className={`home-project-card__media ${portrait ? 'home-project-card__media--portrait' : ''}`}
          aria-label={`${t.home.openDetail}: ${project.title}`}
        >
          {previewMedia.kind === 'youtube' ? (
            <ViewportYoutubePreview
              className="home-loop-iframe"
              embedUrl={previewMedia.embedUrl}
              posterUrl={previewMedia.posterUrl}
              title={`${project.title} YouTube preview`}
            />
          ) : (
            <ViewportVideo src={previewMedia.url} poster={previewMedia.posterUrl} />
          )}
          <span className="home-media-pill">
            {previewMedia.kind === 'youtube' ? 'YouTube' : 'Live Loop'}
          </span>
        </a>
      ) : imageItems.length > 1 ? (
        <div className="home-project-card__media home-project-card__media--carousel">
          <ImageCarousel items={imageItems} lang={lang} />
        </div>
      ) : (
        <a
          href={`#/projects/${project.id}`}
          className="home-project-card__media"
          aria-label={`${t.home.openDetail}: ${project.title}`}
        >
          {imageItems[0] && imageItems[0].kind === 'image' ? (
            <MediaPicture
              className="home-loop-img"
              src={imageItems[0].src}
              alt={imageItems[0].alt}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="home-media-fallback">
              <span>{project.title}</span>
              <small>{project.tech.slice(0, 3).join(' · ')}</small>
            </div>
          )}
          <span className="home-media-pill">Case Study</span>
        </a>
      )}

      <div className="home-project-card__body">
        <div className="home-project-card__head">
          <div>
            {project.period && <span className="project-row__period">{project.period}</span>}
            <h3 className="home-project-card__title">
              <a href={`#/projects/${project.id}`} className="home-project-card__title-link">
                {project.title}
              </a>
            </h3>
          </div>
          <div className="home-project-card__actions">
            <button
              type="button"
              className="home-icon-btn"
              onClick={(e) => onAskProject(project, e.currentTarget)}
              title={t.askInChat}
              aria-label={`${t.askInChat}: ${project.title}`}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <a
              href={`#/projects/${project.id}`}
              className="home-open-pill"
              aria-label={`${t.home.openDetail}: ${project.title}`}
            >
              <span>{t.home.openDetail}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <p className="home-project-card__summary">{copy.summary}</p>

        <div className="tag-row home-project-card__tags">
          {project.tech.slice(0, 5).map((tech) => (
            <span key={tech} className="tag-pill">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function HomePage({ lang, onAsk, onAskStory, onAskProject, scrollerRef }: HomePageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);

  const t = UI_COPY[lang];
  const p = PROFILE[lang];

  const featuredProjects = FEATURED_IDS.map((id) => PROJECTS.find((item) => item.id === id)).filter(
    (item): item is Project => Boolean(item),
  );
  const spatialProjects = SPATIAL_IDS.map((id) => PROJECTS.find((item) => item.id === id)).filter(
    (item): item is Project => Boolean(item),
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const container = pageRef.current;
        const scroller = scrollerRef.current;
        if (!container || !h1Ref.current) return;

        let split: SplitText | undefined;
        let heroTl: gsap.core.Timeline | undefined;
        let cancelled = false;

        void document.fonts.ready.then(() => {
          if (cancelled || !h1Ref.current || !pageRef.current) return;
          split = SplitText.create(h1Ref.current, { type: 'lines', mask: 'lines' });
          heroTl = gsap.timeline();
          heroTl
            .from(split.lines, {
              yPercent: 110,
              stagger: 0.05,
              duration: 0.5,
              ease: 'expo.out',
            })
            .from(
              container.querySelectorAll('.home-hero-reveal'),
              {
                autoAlpha: 0,
                y: 16,
                stagger: 0.05,
                duration: 0.4,
                ease: 'power3.out',
                clearProps: 'transform,opacity,visibility',
              },
              '-=0.25',
            );
        });

        const projectCards = container.querySelectorAll<HTMLElement>('.home-project-card');

        // Prepare initial states using opacity (never visibility: hidden so videos keep loading)
        gsap.set(projectCards, {
          opacity: 0,
          y: 44,
          scale: 0.95,
          rotationX: 4,
          transformPerspective: 900,
          transformOrigin: 'center bottom',
        });

        let observer: IntersectionObserver | null = null;
        if ('IntersectionObserver' in window) {
          observer = new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const target = entry.target as HTMLElement;
                observer?.unobserve(target);

                if (target.classList.contains('home-project-card')) {
                  gsap.to(target, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotationX: 0,
                    duration: 0.72,
                    ease: 'expo.out',
                    clearProps: 'transform,opacity',
                  });
                }
              }
            },
            {
              root: scroller ?? null,
              threshold: 0.06,
              rootMargin: '0px 0px -3% 0px',
            },
          );

          projectCards.forEach((card) => observer?.observe(card));
        } else {
          gsap.set(projectCards, { clearProps: 'transform,opacity' });
        }

        // Subtle continuous scrub depth on media frames (never hides opacity/visibility)
        projectCards.forEach((card) => {
          const media = card.querySelector<HTMLElement>('.home-project-card__media');
          if (media) {
            gsap.fromTo(
              media,
              { scale: 0.98 },
              {
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  scroller: scroller ?? undefined,
                  start: 'top bottom',
                  end: 'center center',
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              },
            );
          }
        });

        const roleItems = container.querySelectorAll<HTMLElement>('.home-role-item');
        let roleTl: gsap.core.Timeline | undefined;
        if (roleItems.length > 1) {
          gsap.set(roleItems, { yPercent: 120, autoAlpha: 0 });
          gsap.set(roleItems[0], { yPercent: 0, autoAlpha: 1 });
          roleTl = gsap.timeline({ repeat: -1 });
          roleItems.forEach((item, idx) => {
            const next = roleItems[(idx + 1) % roleItems.length];
            roleTl!
              .to({}, { duration: 1.05 })
              .to(item, {
                yPercent: -120,
                autoAlpha: 0,
                duration: 0.28,
                ease: 'power3.inOut',
              })
              .fromTo(
                next,
                { yPercent: 120, autoAlpha: 0 },
                { yPercent: 0, autoAlpha: 1, duration: 0.28, ease: 'power3.inOut', immediateRender: false },
                '<',
              );
          });
        }

        const rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => {
          cancelled = true;
          window.cancelAnimationFrame(rafId);
          observer?.disconnect();
          roleTl?.kill();
          heroTl?.kill();
          split?.revert();
        };
      });
    },
    { dependencies: [lang], scope: pageRef },
  );

  return (
    <div ref={pageRef} className="home-page">
      {/* Compact Editorial Hero + 3D Avatar */}
      <header className="home-hero-grid">
        <div className="home-hero">
          <div className="home-hero-meta home-hero-reveal">
            <span className="home-hero-meta__info">
              {p.location} · {p.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
            </span>
            <div className="home-hero-socials">
              <a
                href="https://www.linkedin.com/in/simone-spera/"
                target="_blank"
                rel="noreferrer noopener"
                className="home-hero-social"
                aria-label="LinkedIn"
                title="LinkedIn"
                onClick={() =>
                  trackSignal(
                    'contact_clicked',
                    { channel: 'linkedin', from: 'home' },
                    { route: '/_f/contact/[channel]', path: '/_f/contact/linkedin' },
                  )
                }
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
              <a
                href="https://github.com/Everysimo"
                target="_blank"
                rel="noreferrer noopener"
                className="home-hero-social"
                aria-label="GitHub"
                title="GitHub"
                onClick={() =>
                  trackSignal(
                    'contact_clicked',
                    { channel: 'github', from: 'home' },
                    { route: '/_f/contact/[channel]', path: '/_f/contact/github' },
                  )
                }
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="https://scholar.google.com/citations?user=K4UmdX4AAAAJ&hl=it"
                target="_blank"
                rel="noreferrer noopener"
                className="home-hero-social"
                aria-label="Google Scholar"
                title="Google Scholar"
                onClick={() =>
                  trackSignal(
                    'contact_clicked',
                    { channel: 'scholar', from: 'home' },
                    { route: '/_f/contact/[channel]', path: '/_f/contact/scholar' },
                  )
                }
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3L2 9l10 6 10-6-10-6z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
          <h1 ref={h1Ref} className="display home-title">
            {p.name}
          </h1>
          <div className="home-role-rotator home-hero-reveal" aria-label={HERO_ROLES.join(', ')}>
            {HERO_ROLES.map((role) => (
              <span key={role} className="home-role-item">
                {role}
              </span>
            ))}
          </div>
          <div className="home-hero-actions home-hero-reveal">
            <a href="#/projects" className="home-cta home-cta--primary">
              <span>{t.home.exploreProjects}</span>
              <span className="home-cta__arrow" aria-hidden="true">→</span>
            </a>
            <a href="#/cv" className="home-cta home-cta--glass">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 2v6h6M16 13H8M16 17H8M10 9H8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{t.home.openCv}</span>
            </a>
            <button type="button" className="home-cta home-cta--ai" onClick={onAsk}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{t.home.askAi}</span>
            </button>
          </div>
        </div>

        <div className="home-hero-model home-hero-reveal">
          <SimoneModelViewer
            label={lang === 'it' ? '3D · Trascina per ruotare' : '3D · Drag to rotate'}
          />
        </div>
      </header>

      {/* Horizontal Story Journey Banner */}
      <StoryJourneyBanner lang={lang} scrollerRef={scrollerRef} onAsk={onAskStory ?? onAsk} />

      {/* Featured Products & Full-Stack Systems */}
      <section className="home-section">
        <div className="home-section__head">
          <h2 className="home-section__title">{t.home.featuredTitle}</h2>
          <p className="home-section__sub">{t.home.featuredSub}</p>
        </div>
        <div className="home-featured-grid">
          {featuredProjects.map((proj, idx) => (
            <HomeProjectCard
              key={proj.id}
              project={proj}
              lang={lang}
              onAskProject={onAskProject}
              wide={idx === 0}
              portrait={proj.id === 'hapgree'}
            />
          ))}
        </div>
      </section>

      {/* Spatial Systems, Computer Vision & HCI */}
      <section className="home-section">
        <div className="home-section__head">
          <h2 className="home-section__title">{t.home.spatialTitle}</h2>
          <p className="home-section__sub">{t.home.spatialSub}</p>
        </div>
        <div className="home-spatial-grid">
          {spatialProjects.map((proj) => (
            <HomeProjectCard
              key={proj.id}
              project={proj}
              lang={lang}
              onAskProject={onAskProject}
              compact
            />
          ))}
        </div>
      </section>

      {/* Selected Publications & Core Stack */}
      <section className="home-section">
        <div className="home-section__head home-section__head--row">
          <div>
            <h2 className="home-section__title">{t.home.credentialsTitle}</h2>
            <p className="home-section__sub">{t.home.credentialsSub}</p>
          </div>
          <a href="#/cv" className="home-open-pill home-section__cta">
            <span>{t.home.viewFullCv}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="home-bottom-grid">
          <article className="home-panel">
            <div className="home-panel__head">
              <h3 className="home-panel__title">{t.home.pubsTitle}</h3>
              <span className="home-media-pill home-panel__count">{p.publications.length}</span>
            </div>
            <ul className="home-pub-list">
              {p.publications.map((pub) => (
                <li key={pub.title} className="home-pub-item">
                  <span className="tag-pill home-pub-badge">
                    {pub.venue} · {pub.year}
                  </span>
                  <span className="home-pub-title">
                    {pub.url ? (
                      <a href={pub.url} target="_blank" rel="noreferrer noopener" className="home-project-card__title-link">
                        {pub.title} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      pub.title
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <div className="home-cv-cta">
              <a href="#/cv" className="home-open-pill">
                <span>{t.home.viewFullCv}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>

          <article className="home-panel">
            <div className="home-panel__head">
              <h3 className="home-panel__title">{t.home.stackTitle}</h3>
              <span className="home-media-pill home-panel__count">
                {p.skills.slice(0, 4).length}
              </span>
            </div>
            <div className="home-stack-groups">
              {p.skills.slice(0, 4).map((group) => (
                <div key={group.label} className="home-stack-group">
                  <span className="home-stack-group__label">{group.label}</span>
                  <div className="tag-row">
                    {group.items.slice(0, 5).map((item) => (
                      <span key={item} className="tag-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="home-cv-cta">
              <a href="#/cv" className="home-open-pill">
                <span>{t.home.viewFullCv}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
