import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useRef, useState } from 'react';
import { PROJECTS, type Project } from '../content/projects';
import { ChatImage, ImageCarousel, VideoCard, type CarouselItem } from '../formatMessage';
import { UI_COPY, type Locale } from '../i18n';
import { classifyVideoUrl } from '../mediaParser';

export interface ProjectsPageProps {
  lang: Locale;
  onAsk: (project: Project, originEl: HTMLElement) => void;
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
              duration: 0.45,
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
            duration: 0.35,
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
                <VideoCard item={mediaItems[0]} lang={lang} expandOnClick />
              ) : (
                <ChatImage item={mediaItems[0]} lang={lang} />
              )
            ) : (
              <ImageCarousel items={mediaItems} lang={lang} />
            )}
          </div>
        )}

        <button
          type="button"
          className="project-row__trigger"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((prev) => !prev)}
        >
          <div className="project-row__main">
            {project.period && <span className="project-row__period">{project.period}</span>}
            <h2 className="project-row__title">{project.title}</h2>
            <p className="project-row__summary">{copy.summary}</p>
            <div className="project-row__meta">
              {copy.role && <span className="project-row__role">{copy.role}</span>}
              <span className="project-row__tech">{project.tech.join(', ')}</span>
            </div>
          </div>
          <span
            className={`project-row__toggle ${open ? 'project-row__toggle--open' : ''}`}
            aria-hidden="true"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </button>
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
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="project-detail__actions">
            <button
              type="button"
              className="page-btn page-btn--primary"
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
            stagger: 0.08,
            duration: 0.8,
            ease: 'expo.out',
          }).from(
            pageRef.current.querySelectorAll('.reveal'),
            {
              autoAlpha: 0,
              y: 12,
              stagger: 0.05,
              duration: 0.5,
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.45',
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
        {PROJECTS.map((project) => (
          <ProjectRow key={project.id} project={project} lang={lang} onAsk={onAsk} />
        ))}
      </ul>
    </section>
  );
}
