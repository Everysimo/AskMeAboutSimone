import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useRef, useState } from 'react';
import { classifyExternalLink, slugifySegment, trackSignal } from '../analytics';
import { PROJECTS, type Project } from '../content/projects';
import { ChatImage, ImageCarousel, VideoCard, type CarouselItem } from '../formatMessage';
import { UI_COPY, type Locale } from '../i18n';
import { classifyVideoUrl } from '../mediaParser';

function getSortYear(period: string): number {
  const matches = period.match(/(?:19|20)\d{2}/g);
  if (!matches || matches.length === 0) return 2025;
  return Math.max(...matches.map((y) => Number(y)));
}

const SORTED_PROJECTS = [...PROJECTS]
  .map((project, index) => ({ project, index, year: getSortYear(project.period) }))
  .sort((a, b) => (b.year !== a.year ? b.year - a.year : a.index - b.index))
  .map((entry) => entry.project);

export interface ProjectsPageProps {
  lang: Locale;
  onAsk: (project: Project, originEl: HTMLElement) => void;
}

function LinkTypeIcon({ url }: { url: string }) {
  const lower = url.toLowerCase();
  if (lower.includes('github.com')) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (lower.includes('figma.com')) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 5.5A3.5 3.5 0 018.5 2H12v7H8.5A3.5 3.5 0 015 5.5zM12 2h3.5a3.5 3.5 0 110 7H12V2zM12 12.5a3.5 3.5 0 117 0 3.5 3.5 0 11-7 0zM5 19.5A3.5 3.5 0 018.5 16H12v3.5a3.5 3.5 0 11-7 0zM5 12.5A3.5 3.5 0 018.5 9H12v7H8.5A3.5 3.5 0 015 12.5z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (lower.includes('youtube.com') || lower.includes('youtu.be') || lower.includes('vimeo.com') || lower.includes('loom.com')) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <polygon
          points="6 4 20 12 6 20 6 4"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (lower.includes('ieeexplore.ieee.org') || lower.includes('key4biz.it')) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M14 2v6h6M8 13h8M8 17h6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function ProjectRow({
  project,
  lang,
  onAsk,
}: {
  project: Project;
  lang: Locale;
  onAsk: (project: Project, originEl: HTMLElement) => void;
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstRenderRef = useRef(true);
  const t = UI_COPY[lang];
  const copy = project.copy[lang];
  const panelId = `project-panel-${project.id}`;

  function toggleOpen() {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        trackSignal(
          'project_engaged',
          { projectId: project.id, action: 'accordion' },
          { route: '/_f/project-expand/[id]', path: `/_f/project-expand/${slugifySegment(project.id)}` },
        );
      }
      return next;
    });
  }

  function trackOutboundLink(url: string) {
    trackSignal(
      'project_link_clicked',
      { projectId: project.id, kind: classifyExternalLink(url) },
      { route: '/_f/project-link/[id]', path: `/_f/project-link/${slugifySegment(project.id)}` },
    );
  }

  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel) return;

      if (firstRenderRef.current) {
        firstRenderRef.current = false;
        gsap.set(panel, { height: 0, autoAlpha: 0, display: 'none' });
        return;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (open) {
        if (reduced) {
          gsap.set(panel, { display: 'block', height: 'auto', autoAlpha: 1 });
        } else {
          gsap.killTweensOf(panel);
          gsap.set(panel, { display: 'block', overflow: 'hidden' });
          gsap.fromTo(
            panel,
            { height: 0, autoAlpha: 0 },
            {
              height: 'auto',
              autoAlpha: 1,
              duration: 0.24,
              ease: 'power3.out',
              clearProps: 'height,overflow',
            },
          );
        }
      } else {
        if (reduced) {
          gsap.set(panel, { display: 'none', height: 0, autoAlpha: 0 });
        } else {
          gsap.killTweensOf(panel);
          gsap.set(panel, { overflow: 'hidden' });
          gsap.to(panel, {
            height: 0,
            autoAlpha: 0,
            duration: 0.2,
            ease: 'power3.inOut',
            onComplete: () => {
              gsap.set(panel, { display: 'none' });
            },
          });
        }
      }
    },
    { dependencies: [open], scope: panelRef },
  );

  const mediaItems: CarouselItem[] = [];
  const seenVideoUrls = new Set<string>();

  for (const img of project.images ?? []) {
    mediaItems.push({ kind: 'image', src: img.src, alt: img.alt[lang] });
  }
  for (const vid of project.videos ?? []) {
    const meta = classifyVideoUrl(vid.url, vid.label?.[lang] ?? `${project.title} demo`, lang);
    if (meta && !seenVideoUrls.has(meta.url)) {
      seenVideoUrls.add(meta.url);
      mediaItems.push(meta);
    }
  }
  for (const link of project.links) {
    const meta = classifyVideoUrl(link.url, `${project.title} — ${link.label}`, lang);
    if (meta && !seenVideoUrls.has(meta.url)) {
      seenVideoUrls.add(meta.url);
      mediaItems.push(meta);
    }
  }

  return (
    <li className={`project-row reveal ${open ? 'project-row--open' : ''}`}>
      <div
        className={`project-row__head ${mediaItems.length > 0 ? 'project-row__head--with-media' : ''}`}
      >
        {mediaItems.length > 0 && (
          <div className="project-row__media">
            {mediaItems.length === 1 ? (
              mediaItems[0].kind === 'video' ? (
                <VideoCard item={mediaItems[0]} lang={lang} expandOnClick autoplayPreview />
              ) : (
                <ChatImage item={mediaItems[0]} lang={lang} />
              )
            ) : (
              <ImageCarousel items={mediaItems} lang={lang} autoplayVideos />
            )}
          </div>
        )}

        <div className="project-row__body">
          <div className="project-row__top">
            <div className="project-row__main">
              {project.period && <span className="project-row__period">{project.period}</span>}
              <div className="project-row__title-row">
                <button
                  type="button"
                  className="project-row__title-btn"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={toggleOpen}
                >
                  <h2 className="project-row__title">{project.title}</h2>
                </button>
                {project.links.length > 0 && (
                  <div className="project-row__title-icons">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="project-title-icon"
                        data-tooltip={link.label}
                        aria-label={`${project.title} — ${link.label}`}
                        title={link.label}
                        onClick={() => trackOutboundLink(link.url)}
                      >
                        <LinkTypeIcon url={link.url} />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                className="project-row__summary-btn"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={toggleOpen}
              >
                <p className="project-row__summary">{copy.summary}</p>
                <div className="project-row__meta">
                  {copy.role && <span className="project-row__role">{copy.role}</span>}
                  <span className="project-row__tech">{project.tech.join(', ')}</span>
                </div>
              </button>
            </div>

            <div className="project-row__corner-actions">
              <a
                href={`#/projects/${project.id}`}
                className="project-row__explore-btn"
                data-tooltip={t.projects.openProject}
                aria-label={`${t.projects.openProject}: ${project.title}`}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M7 17L17 7M17 7H8M17 7v9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <button
                type="button"
                className={`project-row__toggle ${open ? 'project-row__toggle--open' : ''}`}
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={open ? t.projects.hide : t.projects.details}
                onClick={toggleOpen}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id={panelId} ref={panelRef} className="project-row__panel">
        <div className="project-detail">
          {copy.role && (
            <div className="project-detail__block">
              <span className="project-detail__label">{t.projects.role}</span>
              <p className="project-detail__text">{copy.role}</p>
            </div>
          )}

          <div className="project-detail__block">
            <span className="project-detail__label">{t.projects.whatIDid}</span>
            <ul className="entry-list">
              {copy.did.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="project-detail__block">
            <span className="project-detail__label">{t.projects.tech}</span>
            <div className="tag-row">
              {project.tech.map((tech) => (
                <span key={tech} className="tag-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.links.length > 0 && (
            <div className="project-detail__block">
              <span className="project-detail__label">{t.projects.links}</span>
              <div className="project-links">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="page-btn page-btn--secondary"
                    onClick={() => trackOutboundLink(link.url)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="project-detail__actions">
            <a href={`#/projects/${project.id}`} className="page-btn page-btn--primary">
              {t.projects.openProject} →
            </a>
            <button
              type="button"
              className="page-btn page-btn--secondary"
              onClick={(e) => onAsk(project, e.currentTarget)}
            >
              {t.askInChat}
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function ProjectsPage({ lang, onAsk }: ProjectsPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const t = UI_COPY[lang];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let split: SplitText | undefined;
        let tl: gsap.core.Timeline | undefined;
        let cancelled = false;

        void document.fonts.ready.then(() => {
          if (cancelled || !h1Ref.current || !pageRef.current) return;
          split = SplitText.create(h1Ref.current, { type: 'lines', mask: 'lines' });
          tl = gsap.timeline();
          tl.from(split.lines, {
            yPercent: 110,
            stagger: 0.04,
            duration: 0.4,
            ease: 'expo.out',
          }).from(
            pageRef.current.querySelectorAll('.reveal'),
            {
              autoAlpha: 0,
              y: 10,
              stagger: 0.025,
              duration: 0.28,
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.22',
          );
        });

        return () => {
          cancelled = true;
          tl?.kill();
          split?.revert();
        };
      });
    },
    { scope: pageRef },
  );

  return (
    <section ref={pageRef} className="editorial-page">
      <header className="projects-header">
        <h1 ref={h1Ref} className="display">
          {t.projects.title}
        </h1>
        <p className="projects-intro reveal">{t.projects.intro}</p>
      </header>

      <ul className="project-list">
        {SORTED_PROJECTS.map((project) => (
          <ProjectRow key={project.id} project={project} lang={lang} onAsk={onAsk} />
        ))}
      </ul>
    </section>
  );
}
