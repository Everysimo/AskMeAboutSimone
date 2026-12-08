import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useRef } from 'react';
import { trackSignal } from '../analytics';
import { PROFILE } from '../content/profile';
import { PROJECTS, type Project } from '../content/projects';
import { UI_COPY, type Locale } from '../i18n';

const SCHOLAR_URL = 'https://scholar.google.com/citations?user=K4UmdX4AAAAJ&hl=it';

const SKILL_ALIASES: Record<string, string[]> = {
  'llms / gemini api': ['gemini'],
  'computer vision (yolo)': ['yolo', 'computer vision'],
  'unity (ar/vr)': ['unity'],
  'hci / ux': ['hci', 'ux/ui'],
  'socket.io / websocket': ['socket.io', 'websocket'],
  'git / github': ['github'],
  'whatsapp & telegram apis': ['whatsapp', 'telegram'],
  'riverpod': ['riverpod'],
};

function getProjectsForSkill(skill: string): Project[] {
  const key = skill.toLowerCase();
  const tokens = SKILL_ALIASES[key] ?? [key];
  return PROJECTS.filter((proj) =>
    proj.tech.some((tech) => {
      const t = tech.toLowerCase();
      return tokens.some((tok) => t.includes(tok));
    }),
  );
}

export interface ProfilePageProps {
  lang: Locale;
  onAsk: () => void;
}

export default function ProfilePage({ lang, onAsk }: ProfilePageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);

  const p = PROFILE[lang];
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
    <article ref={pageRef} className="editorial-page">
      <header className="profile-hero">
        <h1 ref={h1Ref} className="display profile-name">
          {p.name}
        </h1>
        <p className="profile-headline reveal">{p.headline}</p>
        <p className="profile-location reveal">{p.location}</p>
        <div className="profile-hero-actions reveal">
          <a
            href="/Simone_Spera_CV.pdf"
            download="Simone_Spera_CV.pdf"
            className="page-btn page-btn--primary"
            onClick={() =>
              trackSignal(
                'cv_downloaded',
                { from: 'profile' },
                { route: '/_f/cv-download', path: '/_f/cv-download' },
              )
            }
          >
            {t.footer.downloadCv}
          </a>
          <a
            href="https://www.linkedin.com/in/simone-spera/"
            target="_blank"
            rel="noreferrer noopener"
            className="page-btn page-btn--secondary"
            onClick={() =>
              trackSignal(
                'contact_clicked',
                { channel: 'linkedin', from: 'profile' },
                { route: '/_f/contact/[channel]', path: '/_f/contact/linkedin' },
              )
            }
          >
            LinkedIn
          </a>
        </div>
      </header>

      <section className="editorial-section reveal">
        <h2 className="editorial-label">{t.profile.about}</h2>
        <div className="editorial-body">
          <p className="lead-copy">{p.summary}</p>
        </div>
      </section>

      <section className="editorial-section reveal">
        <h2 className="editorial-label">{t.profile.experience}</h2>
        <div className="editorial-body">
          <ol className="timeline">
            {p.experience.map((exp) => (
              <li key={`${exp.company}-${exp.period}`} className="timeline-item">
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-meta">
                  <span className="muted-meta">{exp.period}</span>
                  <span className="muted-meta">{exp.place}</span>
                </div>
                <h3 className="entry-title">
                  {exp.role} —{' '}
                  {exp.url ? (
                    <a href={exp.url} target="_blank" rel="noreferrer noopener" className="inline-link">
                      {exp.company}
                    </a>
                  ) : (
                    exp.company
                  )}
                </h3>
                <ul className="entry-list">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {exp.projectIds && exp.projectIds.length > 0 && (
                  <div className="exp-project-links">
                    {exp.projectIds.map((pid) => {
                      const proj = PROJECTS.find((item) => item.id === pid);
                      if (!proj) return null;
                      return (
                        <a key={pid} href={`#/projects/${pid}`} className="exp-project-pill">
                          <span>{proj.title}</span>
                          <span aria-hidden="true">→</span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="editorial-section reveal">
        <h2 className="editorial-label">
          <a href="#/projects" className="editorial-label-link">
            <span>{t.projects.title}</span>
            <span aria-hidden="true">→</span>
          </a>
        </h2>
        <div className="editorial-body">
          <ul className="profile-projects-list">
            {PROJECTS.slice(0, 5).map((proj) => (
              <li key={proj.id} className="profile-project-item">
                <a href={`#/projects/${proj.id}`} className="profile-project-link">
                  <div className="profile-project-head">
                    <span className="profile-project-title">{proj.title}</span>
                    {proj.period && <span className="muted-meta">{proj.period}</span>}
                  </div>
                  <p className="profile-project-summary">{proj.copy[lang].summary}</p>
                </a>
              </li>
            ))}
          </ul>
          <div className="profile-projects-more">
            <a href="#/projects" className="page-btn page-btn--secondary">
              {t.projects.viewAllProjects} →
            </a>
          </div>
        </div>
      </section>

      <section className="editorial-section reveal">
        <h2 className="editorial-label">{t.profile.education}</h2>
        <div className="editorial-body">
          <div className="stack-list">
            {p.education.map((edu) => (
              <div key={`${edu.school}-${edu.period}`} className="entry-block">
                <div className="timeline-meta">
                  <span className="muted-meta">{edu.period}</span>
                  {edu.grade && <span className="grade-pill">{edu.grade}</span>}
                </div>
                <h3 className="entry-title">
                  {edu.degree} —{' '}
                  {edu.url ? (
                    <a href={edu.url} target="_blank" rel="noreferrer noopener" className="inline-link">
                      {edu.school}
                    </a>
                  ) : (
                    edu.school
                  )}
                </h3>
                <ul className="entry-list">
                  {edu.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {edu.projectId && (() => {
                  const proj = PROJECTS.find((item) => item.id === edu.projectId);
                  if (!proj) return null;
                  return (
                    <div className="exp-project-links">
                      <a href={`#/projects/${proj.id}`} className="exp-project-pill">
                        <span>{proj.title}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  );
                })()}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section reveal">
        <h2 className="editorial-label">
          <a
            href={SCHOLAR_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="editorial-label-link"
          >
            <span>{t.profile.publications}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </h2>
        <div className="editorial-body">
          <ul className="pub-list">
            {p.publications.map((pub) => (
              <li key={pub.title} className="pub-item">
                <span className="pub-title">
                  {pub.url ? (
                    <a href={pub.url} target="_blank" rel="noreferrer noopener" className="inline-link">
                      {pub.title}
                    </a>
                  ) : (
                    pub.title
                  )}
                </span>
                <span className="muted-meta">
                  {pub.venue}, {pub.year}
                </span>
                {pub.projectId && (() => {
                  const proj = PROJECTS.find((item) => item.id === pub.projectId);
                  if (!proj) return null;
                  return (
                    <a href={`#/projects/${proj.id}`} className="exp-project-pill pub-project-pill">
                      <span>{proj.title}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  );
                })()}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="editorial-section reveal">
        <h2 className="editorial-label">{t.profile.awards}</h2>
        <div className="editorial-body">
          <div className="awards-block awards-block--standalone">
            {p.awards.map((award) => (
              <div key={award.title} className="entry-block">
                <div className="timeline-meta">
                  <span className="muted-meta">{award.date}</span>
                  <span className="muted-meta">{award.by}</span>
                </div>
                <h3 className="entry-title">
                  {award.url ? (
                    <a href={award.url} target="_blank" rel="noreferrer noopener" className="inline-link">
                      {award.title}
                    </a>
                  ) : (
                    award.title
                  )}
                </h3>
                <p className="entry-copy">{award.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section reveal">
        <h2 className="editorial-label">{t.profile.skills}</h2>
        <div className="editorial-body">
          <div className="skills-groups">
            {p.skills.map((group) => (
              <div key={group.label} className="skill-group">
                <h3 className="skill-group__label">{group.label}</h3>
                <div className="tag-row">
                  {group.items.map((item) => {
                    const matched = getProjectsForSkill(item);
                    if (matched.length === 0) {
                      return (
                        <span key={item} className="tag-pill">
                          {item}
                        </span>
                      );
                    }
                    return (
                      <span key={item} className="tag-pill tag-pill--interactive" tabIndex={0}>
                        <span>{item}</span>
                        <span className="skill-pill-tooltip" role="tooltip">
                          {matched.map((proj) => proj.title).join(' · ')}
                        </span>
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section reveal">
        <h2 className="editorial-label">{t.profile.languages}</h2>
        <div className="editorial-body">
          <div className="lang-facts">
            {p.languages.map((item) => (
              <div key={item.name} className="lang-fact">
                <strong>{item.name}</strong>
                <span className="muted-meta">{item.level}</span>
              </div>
            ))}
          </div>
          <ul className="entry-list">
            {p.logistics.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="editorial-section reveal">
        <h2 className="editorial-label">{t.profile.beyondWork}</h2>
        <div className="editorial-body">
          <div className="stack-list">
            {p.beyondWork.map((item) => (
              <div key={item.title} className="entry-block">
                <h3 className="entry-title">{item.title}</h3>
                <p className="entry-copy">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="profile-cta-row reveal">
        <button type="button" className="page-btn page-btn--primary" onClick={onAsk}>
          {t.profile.askCta}
        </button>
      </div>
    </article>
  );
}
