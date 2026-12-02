import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { UI_COPY, type Locale } from '../i18n';

export type Route = 'chat' | 'profile' | 'projects';

export interface SidebarProps {
  lang: Locale;
  route: Route;
  onLang: (next: Locale) => void;
  contactMailto: string;
}

const NAV_ITEMS: Array<{ route: Route; href: string }> = [
  { route: 'chat', href: '#/' },
  { route: 'profile', href: '#/profile' },
  { route: 'projects', href: '#/projects' },
];

function NavIcon({ route }: { route: Route }) {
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
  if (route === 'profile') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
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
      if (reduced) {
        gsap.set(indicator, { y: active.offsetTop, height: active.offsetHeight });
      } else {
        gsap.to(indicator, {
          y: active.offsetTop,
          height: active.offsetHeight,
          duration: 0.4,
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
            .fromTo(scrim, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: 'power2.out' })
            .fromTo(
              drawer,
              { xPercent: -100 },
              { xPercent: 0, duration: 0.45, ease: 'expo.out' },
              '<',
            )
            .fromTo(
              drawer.querySelectorAll('.nav-link'),
              { autoAlpha: 0, x: -12 },
              { autoAlpha: 1, x: 0, stagger: 0.04, duration: 0.3, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
              '-=0.25',
            );
        }
      } else if (wasOpenRef.current) {
        if (reduced) {
          gsap.set(scrim, { autoAlpha: 0, display: 'none' });
          gsap.set(drawer, { xPercent: -100, display: 'none' });
        } else {
          const tl = gsap.timeline();
          tl.to(drawer, { xPercent: -100, duration: 0.32, ease: 'power3.in' })
            .to(scrim, { autoAlpha: 0, duration: 0.24, ease: 'power2.in' }, '<')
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

  function renderRailFooter(onAction?: () => void) {
    return (
      <div className="rail-footer">
        <div className="rail-links">
          <a
            href="mailto:simone.spera.13@gmail.com"
            className="rail-icon-link"
            aria-label={t.footer.emailAria}
            title="simone.spera.13@gmail.com"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
              <path
                d="M4 7l8 6 8-6"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="tel:+393313355612"
            className="rail-icon-link"
            aria-label={t.footer.phoneAria}
            title="+39 331 335 5612"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0122 16.92z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/simone-spera/"
            target="_blank"
            rel="noreferrer noopener"
            className="rail-text-link"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Everysimo"
            target="_blank"
            rel="noreferrer noopener"
            className="rail-text-link"
          >
            GitHub
          </a>
          <a
            href="https://scholar.google.com/citations?user=K4UmdX4AAAAJ&hl=it"
            target="_blank"
            rel="noreferrer noopener"
            className="rail-text-link"
          >
            Scholar
          </a>
        </div>

        <div className="rail-cta-stack">
          <a
            href="/Simone_Spera_CV.pdf"
            download="Simone_Spera_CV.pdf"
            className="rail-btn rail-btn--secondary"
            onClick={onAction}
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
          <a href={contactMailto} className="rail-btn rail-btn--primary" onClick={onAction}>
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

        <div className="rail-lang-row">
          <LangSwitch lang={lang} onLang={onLang} ariaLabel={t.langGroupAria} />
        </div>
      </div>
    );
  }

  return (
    <>
      <aside className="sidebar" aria-label={t.nav.ariaLabel}>
        <div className="sidebar-brand">
          <a href="#/" className="sidebar-brand__link">
            <span className="status-dot" aria-hidden="true" />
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
