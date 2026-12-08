import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { trackSignal } from '../analytics';
import { UI_COPY, type Locale } from '../i18n';

export type Route = 'home' | 'projects' | 'cv' | 'chat';

export interface SidebarProps {
  lang: Locale;
  route: Route;
  onLang: (next: Locale) => void;
  contactMailto: string;
}

const NAV_ITEMS: Array<{ route: Route; href: string }> = [
  { route: 'home', href: '#/' },
  { route: 'projects', href: '#/projects' },
  { route: 'cv', href: '#/cv' },
  { route: 'chat', href: '#/chat' },
];

function NavIcon({ route }: { route: Route }) {
  if (route === 'home') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (route === 'chat') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (route === 'cv') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M14 2v6h6M8 13h8M8 17h5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.9" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.9" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.9" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  );
}

function LangSwitch({
  lang,
  onLang,
  ariaLabel,
}: {
  lang: Locale;
  onLang: (next: Locale) => void;
  ariaLabel: string;
}) {
  return (
    <div className="lang-switch" role="group" aria-label={ariaLabel}>
      <button
        type="button"
        className={`lang-btn ${lang === 'en' ? 'lang-btn--active' : ''}`}
        aria-pressed={lang === 'en'}
        onClick={() => onLang('en')}
      >
        EN
      </button>
      <button
        type="button"
        className={`lang-btn ${lang === 'it' ? 'lang-btn--active' : ''}`}
        aria-pressed={lang === 'it'}
        onClick={() => onLang('it')}
      >
        IT
      </button>
    </div>
  );
}

export default function Sidebar({ lang, route, onLang, contactMailto }: SidebarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const desktopNavRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const mobileWrapRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const t = UI_COPY[lang];

  useGSAP(
    () => {
      const nav = desktopNavRef.current;
      const indicator = indicatorRef.current;
      if (!nav || !indicator) return;
      const active = nav.querySelector<HTMLElement>('[aria-current="page"]');
      if (!active) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const targetY = active.offsetTop + 8;
      const targetH = Math.max(18, active.offsetHeight - 16);
      if (reduced) {
        gsap.set(indicator, { y: targetY, height: targetH });
      } else {
        gsap.to(indicator, {
          y: targetY,
          height: targetH,
          duration: 0.22,
          ease: 'power3.out',
        });
      }
    },
    { dependencies: [route, lang], scope: desktopNavRef },
  );

  useGSAP(
    () => {
      const scrim = scrimRef.current;
      const drawer = drawerRef.current;
      if (!scrim || !drawer) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (drawerOpen) {
        if (reduced) {
          gsap.set(scrim, { autoAlpha: 1, display: 'block' });
          gsap.set(drawer, { xPercent: 0, display: 'flex' });
        } else {
          const tl = gsap.timeline();
          tl.set(scrim, { display: 'block' })
            .set(drawer, { display: 'flex' })
            .fromTo(scrim, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16, ease: 'power2.out' })
            .fromTo(
              drawer,
              { xPercent: -100 },
              { xPercent: 0, duration: 0.26, ease: 'expo.out' },
              '<',
            )
            .fromTo(
              drawer.querySelectorAll('.nav-link'),
              { autoAlpha: 0, x: -10 },
              { autoAlpha: 1, x: 0, stagger: 0.025, duration: 0.18, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
              '-=0.14',
            );
        }
      } else if (wasOpenRef.current) {
        if (reduced) {
          gsap.set(scrim, { autoAlpha: 0, display: 'none' });
          gsap.set(drawer, { xPercent: -100, display: 'none' });
        } else {
          const tl = gsap.timeline();
          tl.to(drawer, { xPercent: -100, duration: 0.2, ease: 'power3.in' })
            .to(scrim, { autoAlpha: 0, duration: 0.15, ease: 'power2.in' }, '<')
            .set([scrim, drawer], { display: 'none' });
        }
      } else {
        gsap.set(scrim, { autoAlpha: 0, display: 'none' });
        gsap.set(drawer, { xPercent: -100, display: 'none' });
      }
      wasOpenRef.current = drawerOpen;
    },
    { dependencies: [drawerOpen], scope: mobileWrapRef },
  );

  useEffect(() => {
    if (!drawerOpen) return;
    function onKey(e: globalThis.KeyboardEvent) {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  function closeDrawer(restoreFocus = false) {
    setDrawerOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => menuBtnRef.current?.focus());
    }
  }

  function trackContact(channel: 'email' | 'email_cta' | 'phone' | 'linkedin' | 'github' | 'scholar') {
    trackSignal(
      'contact_clicked',
      { channel, from: 'sidebar' },
      { route: '/_f/contact/[channel]', path: `/_f/contact/${channel}` },
    );
  }

  function renderRailFooter(onAction?: () => void) {
    return (
      <div className="rail-footer">
        <div className="rail-contacts">
          <a
            href="mailto:simone.spera.13@gmail.com"
            className="rail-contact-item"
            aria-label={t.footer.emailAria}
            title="simone.spera.13@gmail.com"
            onClick={() => trackContact('email')}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
              <path
                d="M4 7l8 6 8-6"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>simone.spera.13@gmail.com</span>
          </a>
          <a
            href="tel:+393313355612"
            className="rail-contact-item"
            aria-label={t.footer.phoneAria}
            title="+39 331 335 5612"
            onClick={() => trackContact('phone')}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0122 16.92z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>+39 331 335 5612</span>
          </a>
        </div>

        <div className="rail-social-row">
          <a
            href="https://www.linkedin.com/in/simone-spera/"
            target="_blank"
            rel="noreferrer noopener"
            className="rail-social-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
            onClick={() => trackContact('linkedin')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="1.9" />
            </svg>
          </a>
          <a
            href="https://github.com/Everysimo"
            target="_blank"
            rel="noreferrer noopener"
            className="rail-social-btn"
            aria-label="GitHub"
            title="GitHub"
            onClick={() => trackContact('github')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="https://scholar.google.com/citations?user=K4UmdX4AAAAJ&hl=it"
            target="_blank"
            rel="noreferrer noopener"
            className="rail-social-btn"
            aria-label="Google Scholar"
            title="Google Scholar"
            onClick={() => trackContact('scholar')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3L2 9l10 6 10-6-10-6z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <div className="rail-cta-stack">
          <a
            href="/Simone_Spera_CV.pdf"
            download="Simone_Spera_CV.pdf"
            className="rail-btn rail-btn--secondary"
            onClick={() => {
              trackSignal(
                'cv_downloaded',
                { from: 'sidebar' },
                { route: '/_f/cv-download', path: '/_f/cv-download' },
              );
              onAction?.();
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{t.footer.downloadCv}</span>
          </a>
          <a
            href={contactMailto}
            className="rail-btn rail-btn--primary"
            onClick={() => {
              trackContact('email_cta');
              onAction?.();
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{t.footer.contactNow}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <aside className="sidebar" aria-label={t.nav.ariaLabel}>
        <div className="sidebar-top-lang">
          <LangSwitch lang={lang} onLang={onLang} ariaLabel={t.langGroupAria} />
        </div>

        <div className="sidebar-brand">
          <a href="#/" className="sidebar-brand__link">
            <img src="/media/Logos/LogoSimoneSpera.svg" alt="" className="brand-logo" aria-hidden="true" />
            <div>
              <div className="sidebar-brand__name">Simone Spera</div>
              <div className="sidebar-brand__role">{t.subtitle}</div>
            </div>
          </a>
        </div>

        <nav ref={desktopNavRef} className="nav-list" aria-label={t.nav.ariaLabel}>
          <span ref={indicatorRef} className="nav-indicator" aria-hidden="true" />
          {NAV_ITEMS.map((item) => {
            const active = route === item.route;
            return (
              <a
                key={item.route}
                href={item.href}
                className={`nav-link ${active ? 'nav-link--active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                <NavIcon route={item.route} />
                <span>{t.nav[item.route]}</span>
              </a>
            );
          })}
        </nav>

        {renderRailFooter()}
      </aside>

      <div ref={mobileWrapRef} className="mobile-nav-wrap">
        <header className="topbar">
          <button
            ref={menuBtnRef}
            type="button"
            className="topbar-menu-btn"
            aria-label={t.nav.menu}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <a href="#/" className="topbar-title">
            Simone Spera
          </a>

          <LangSwitch lang={lang} onLang={onLang} ariaLabel={t.langGroupAria} />
        </header>

        <div
          ref={scrimRef}
          className="drawer-scrim"
          aria-hidden="true"
          onClick={() => closeDrawer(true)}
        />

        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          className="drawer"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.ariaLabel}
          aria-hidden={!drawerOpen || undefined}
        >
          <div className="drawer-head">
            <div className="sidebar-brand__name">Simone Spera</div>
            <button
              type="button"
              className="drawer-close-btn"
              aria-label={t.nav.close}
              onClick={() => closeDrawer(true)}
            >
              ×
            </button>
          </div>

          <nav className="nav-list" aria-label={t.nav.ariaLabel}>
            {NAV_ITEMS.map((item) => {
              const active = route === item.route;
              return (
                <a
                  key={item.route}
                  href={item.href}
                  className={`nav-link ${active ? 'nav-link--active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => closeDrawer(false)}
                >
                  <NavIcon route={item.route} />
                  <span>{t.nav[item.route]}</span>
                </a>
              );
            })}
          </nav>

          {renderRailFooter(() => closeDrawer(false))}
        </div>
      </div>
    </>
  );
}
