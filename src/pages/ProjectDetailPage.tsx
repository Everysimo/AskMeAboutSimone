import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useRef } from 'react';
import { classifyExternalLink, slugifySegment, trackSignal } from '../analytics';
import type { Project } from '../content/projects';
import { ChatImage, ImageCarousel, VideoCard, type CarouselItem } from '../formatMessage';
import { UI_COPY, type Locale } from '../i18n';
import { classifyVideoUrl } from '../mediaParser';

export interface ProjectDetailPageProps {
  project: Project;
  lang: Locale;
  onAsk: (project: Project, originEl: HTMLElement) => void;
}

export default function ProjectDetailPage({ project, lang, onAsk }: ProjectDetailPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const t = UI_COPY[lang];
  const copy = project.copy[lang];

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
    { dependencies: [project.id], scope: pageRef },
  );

  const videoItems = [];
  const seenUrls = new Set<string>();
  for (const vid of project.videos ?? []) {
    const meta = classifyVideoUrl(vid.url, vid.label?.[lang] ?? `${project.title} demo`, lang);
    if (meta && !seenUrls.has(meta.url)) {
      seenUrls.add(meta.url);
      videoItems.push(meta);
    }
  }
  for (const link of project.links) {
    const meta = classifyVideoUrl(link.url, `${project.title} — ${link.label}`, lang);
    if (meta && !seenUrls.has(meta.url)) {
      seenUrls.add(meta.url);
      videoItems.push(meta);
    }
  }

  const sliderItems: CarouselItem[] = [
    ...videoItems,
    ...(project.images ?? []).map((img) => ({
      kind: 'image' as const,
      src: img.src,
      alt: img.alt[lang],
    })),
  ];

  return (
    <article ref={pageRef} className="editorial-page project-detail-page">
      <div className="detail-top-bar reveal">
        <a href="#/projects" className="detail-back-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M19 12H5m0 0l6-6m-6 6l6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{t.projects.backToProjects}</span>
        </a>
      </div>

      <header className="page-hero">
        {project.period && <span className="project-row__period reveal">{project.period}</span>}
        <h1 ref={h1Ref} className="display page-title">
          {project.title}
        </h1>
        {copy.role && <p className="detail-role reveal">{copy.role}</p>}
        <p className="lead-copy reveal">{copy.summary}</p>

        <div className="tag-row detail-tags reveal">
          {project.tech.map((tech) => (
            <span key={tech} className="tag-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="detail-actions reveal">
          <button
            type="button"
            className="page-btn page-btn--primary"
            onClick={(e) => onAsk(project, e.currentTarget)}
          >
            {t.askInChat}
          </button>
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer noopener"
              className="page-btn page-btn--secondary"
              onClick={() =>
                trackSignal(
                  'project_link_clicked',
                  { projectId: project.id, kind: classifyExternalLink(link.url) },
                  { route: '/_f/project-link/[id]', path: `/_f/project-link/${slugifySegment(project.id)}` },
                )
              }
            >
              {link.label}
            </a>
          ))}
        </div>
      </header>

      {sliderItems.length > 0 && (
        <section className="detail-slider-section reveal" aria-label={t.media.carouselAria}>
          {sliderItems.length === 1 ? (
            sliderItems[0].kind === 'video' ? (
              <VideoCard item={sliderItems[0]} lang={lang} expandOnClick autoplayPreview />
            ) : (
              <ChatImage item={sliderItems[0]} lang={lang} />
            )
          ) : (
            <ImageCarousel items={sliderItems} lang={lang} autoplayVideos />
          )}
        </section>
      )}

      <section className="editorial-section reveal">
        <h2 className="editorial-label">{t.projects.whatIDid}</h2>
        <div className="editorial-body">
          <ul className="entry-list">
            {copy.did.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {project.images && project.images.length > 0 && (
        <section id="feature-walkthrough" className="detail-showcase">
          <h2 className="detail-showcase__heading reveal">{t.projects.featureWalkthrough}</h2>
          <div className="feature-showcase-list">
            {project.images.map((img, idx) => (
              <div
                key={img.src}
                className={`feature-row ${idx % 2 === 1 ? 'feature-row--reverse' : ''} reveal`}
              >
                <div className="feature-row__media">
                  <ChatImage item={{ kind: 'image', src: img.src, alt: img.alt[lang] }} lang={lang} />
                </div>
                <div className="feature-row__copy">
                  <span className="feature-row__index">{String(idx + 1).padStart(2, '0')}</span>
                  <p className="feature-row__desc">{img.alt[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {project.images && project.images.length > 0 && (
        <button
          type="button"
          className="detail-how-it-works-fab"
          onClick={() => {
            document.getElementById('feature-walkthrough')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span>{lang === 'it' ? 'Come funziona' : 'How it works'}</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 5v14m0 0l-6-6m6 6l6-6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </article>
  );
}
