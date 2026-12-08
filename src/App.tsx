import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { SplitText } from 'gsap/SplitText';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { getAnalyticsRoutePath, slugifySegment, trackSignal } from './analytics';
import ChatPanel from './components/ChatPanel';
import RecruiterNudge from './components/RecruiterNudge';
import Sidebar, { type Route } from './components/Sidebar';
import { PROFILE } from './content/profile';
import { PROJECTS, type Project } from './content/projects';
import { normalizeLocale, UI_COPY, type Locale } from './i18n';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ProjectsPage from './pages/ProjectsPage';

gsap.registerPlugin(useGSAP, Flip, SplitText);

type ThemePreset = 'violet' | 'teal' | 'emerald' | 'amber' | 'slate';

const SITE_ORIGIN = 'https://simonespera.eu';
const DEFAULT_META_DESCRIPTION =
  'Simone Spera — Product & Forward Deployed Engineer. Co-founder of Commigo SRL, MSc Computer Science (110/110 cum laude), IEEE VR & ISMAR researcher. Interactive CV, AI projects, and case studies.';
const LANG_STORAGE_KEY = 'simone-lang';
const RECRUITER_NUDGE_DISMISSED_KEY = 'simone-recruiter-nudge-dismissed';
const VALID_THEMES = new Set<ThemePreset>(['violet', 'teal', 'emerald', 'amber', 'slate']);

function isRecruiterNudgeDismissed(): boolean {
  try {
    return sessionStorage.getItem(RECRUITER_NUDGE_DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

function parseRoutePath(rawPath: string): { route: Route; projectId?: string } {
  const clean = rawPath.replace(/^[#/]+/, '').split('?')[0].replace(/\/+$/, '').toLowerCase();
  if (clean === 'chat') return { route: 'chat' };
  if (clean === 'cv' || clean === 'profile') return { route: 'cv' };
  if (clean === 'projects') return { route: 'projects' };
  if (clean.startsWith('projects/')) {
    const projectId = clean.slice('projects/'.length).replace(/\/+$/, '');
    return { route: 'projects', projectId: projectId || undefined };
  }
  return { route: 'home' };
}

function buildCanonicalPath(route: Route, projectId?: string): string {
  if (route === 'home') return '/';
  if (route === 'projects' && projectId) return `/projects/${projectId}`;
  return `/${route}`;
}

function resolveLegacyHashUrl(search: string, hash: string): string | null {
  if (!hash.startsWith('#/')) return null;
  const [rawHashPath, rawHashQuery = ''] = hash.slice(1).split('?');
  const parsed = parseRoutePath(rawHashPath);
  const cleanPath = buildCanonicalPath(parsed.route, parsed.projectId);
  const merged = new URLSearchParams(search);
  if (rawHashQuery) {
    for (const [key, val] of new URLSearchParams(rawHashQuery).entries()) {
      if (!merged.has(key)) merged.set(key, val);
    }
  }
  const qs = merged.toString();
  return qs ? `${cleanPath}?${qs}` : cleanPath;
}

function normalizeLegacyHashLocation(): void {
  if (typeof window === 'undefined') return;
  const normalized = resolveLegacyHashUrl(window.location.search, window.location.hash);
  if (normalized) {
    window.history.replaceState(null, '', normalized);
  }
}

normalizeLegacyHashLocation();

function sanitizeUrlParam(raw: string | null, maxLen: number): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F<>`|\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
  return cleaned || undefined;
}

function resolveInitialLocale(): Locale {
  const queryLang = new URLSearchParams(window.location.search).get('lang');
  if (queryLang) {
    return normalizeLocale(queryLang, 'en');
  }
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved) return normalizeLocale(saved, 'en');
  } catch {
    // localStorage unavailable
  }
  return 'en';
}

function buildPrefilledContactMailto(company?: string, role?: string): string {
  const subject =
    company && role
      ? `${role} opportunity at ${company} — Simone Spera`
      : company
        ? `Opportunity at ${company} — Simone Spera`
        : 'Interview opportunity — Simone Spera';

  const introLine =
    company && role
      ? `I just explored your interactive CV and would love to connect regarding the ${role} role at ${company}.`
      : company
        ? `I just explored your interactive CV and would love to connect regarding an engineering opportunity at ${company}.`
        : 'I just explored your interactive CV and would love to connect regarding an engineering opportunity on our team.';

  const body = [
    'Hi Simone,',
    '',
    introLine,
    '',
    'Would you be available for a brief introductory call this week?',
    '',
    'Best regards,',
  ].join('\n');

  return `mailto:simone.spera.13@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function App() {
  const [lang, setLang] = useState<Locale>(resolveInitialLocale);
  const [navState, setNavState] = useState<{ route: Route; projectId?: string }>(() =>
    parseRoutePath(window.location.pathname),
  );
  const route = navState.route;
  const projectId = navState.projectId;
  const [dockOpen, setDockOpen] = useState<boolean>(() =>
    window.matchMedia('(min-width: 900px)').matches,
  );
  const [attachedProject, setAttachedProject] = useState<Project | null>(null);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [nudgeDismissed, setNudgeDismissed] = useState<boolean>(isRecruiterNudgeDismissed);

  const stageRef = useRef<HTMLDivElement>(null);
  const pageScrollRef = useRef<HTMLDivElement>(null);
  const pendingFlipRef = useRef<Flip.FlipState | null>(null);
  const pendingFlyRef = useRef<{ rect: DOMRect; title: string } | null>(null);
  const trackedVisitRef = useRef(false);

  const t = UI_COPY[lang];

  const visitorContext = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref')?.trim() || undefined;
    const company = sanitizeUrlParam(params.get('company') ?? params.get('for'), 60);
    const role = sanitizeUrlParam(params.get('role'), 80);
    const rawTheme = params.get('theme')?.trim().toLowerCase() as ThemePreset | undefined;
    const theme: ThemePreset = rawTheme && VALID_THEMES.has(rawTheme) ? rawTheme : 'violet';
    return { ref, company, role, theme };
  }, []);

  const contactMailto = useMemo(
    () => buildPrefilledContactMailto(visitorContext.company, visitorContext.role),
    [visitorContext.company, visitorContext.role],
  );

  const selectedProject = projectId ? PROJECTS.find((p) => p.id === projectId) : undefined;

  useEffect(() => {
    document.documentElement.lang = lang;

    let pageTitle = visitorContext.company
      ? t.companyPageTitle(visitorContext.company)
      : `${t.pageTitle} — ${t.subtitle}`;
    let pageDescription = DEFAULT_META_DESCRIPTION;

    if (!visitorContext.company) {
      if (route === 'cv') {
        pageTitle = `Simone Spera — ${t.nav.cv}`;
        pageDescription = PROFILE[lang].summary;
      } else if (route === 'projects' && selectedProject) {
        pageTitle = `${selectedProject.title} — Simone Spera`;
        pageDescription = selectedProject.copy[lang].summary;
      } else if (route === 'projects') {
        pageTitle = `${t.projects.title} — Simone Spera`;
      } else if (route === 'chat') {
        pageTitle = `${t.nav.chat} — Simone Spera`;
      }
    }

    document.title = pageTitle;

    const canonicalPath = buildCanonicalPath(route, selectedProject?.id);
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.href = `${SITE_ORIGIN}${canonicalPath}`;
    }

    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descEl) {
      descEl.content = pageDescription;
    }

    const robotsEl = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (robotsEl) {
      robotsEl.content = visitorContext.company || visitorContext.ref ? 'noindex, nofollow' : 'index, follow';
    }
  }, [lang, route, selectedProject, t, visitorContext.company, visitorContext.ref]);

  const applyRouteTransition = useCallback((next: { route: Route; projectId?: string }) => {
    const isDesktop = window.matchMedia('(min-width: 900px)').matches;
    if (!isDesktop && next.route !== 'chat') {
      setDockOpen(false);
    }
    // Skip Flip when transitioning to/from full-screen chat to avoid locking fixed dock & newly mounted .page-scroll
    const currentlyChat = stageRef.current?.getAttribute('data-route') === 'chat';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shell = stageRef.current?.querySelector<HTMLElement>('.chat-shell');
    const currentlyVisible = Boolean(shell && shell.style.display !== 'none');
    if (!reduced && !currentlyChat && next.route !== 'chat' && currentlyVisible && isDesktop) {
      pendingFlipRef.current = Flip.getState(shell!);
    } else {
      pendingFlipRef.current = null;
    }
    setNavState(next);
  }, []);

  const navigateTo = useCallback(
    (targetPathWithSearch: string) => {
      const next = parseRoutePath(targetPathWithSearch);
      const current = `${window.location.pathname}${window.location.search}`;
      if (targetPathWithSearch !== current) {
        window.history.pushState(null, '', targetPathWithSearch);
      }
      applyRouteTransition(next);
    },
    [applyRouteTransition],
  );

  useEffect(() => {
    function handlePopState() {
      normalizeLegacyHashLocation();
      applyRouteTransition(parseRoutePath(window.location.pathname));
    }

    function handleHashChange() {
      const normalized = resolveLegacyHashUrl(window.location.search, window.location.hash);
      if (normalized) {
        window.history.replaceState(null, '', normalized);
        applyRouteTransition(parseRoutePath(normalized));
      }
    }

    function handleDocumentClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href]');
      if (!anchor || anchor.hasAttribute('download')) return;
      if (anchor.target && anchor.target !== '_self') return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#')) return;

      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      if (
        url.pathname.startsWith('/api/') ||
        url.pathname.startsWith('/media/') ||
        /\.[a-z0-9]+$/i.test(url.pathname)
      ) {
        return;
      }

      e.preventDefault();
      const search = url.search || window.location.search;
      navigateTo(`${url.pathname}${search}`);
    }

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    document.addEventListener('click', handleDocumentClick);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [applyRouteTransition, navigateTo]);

  useLayoutEffect(() => {
    pageScrollRef.current?.scrollTo({ top: 0 });

    const state = pendingFlipRef.current;
    pendingFlipRef.current = null;
    if (!state) return;

    const shell = stageRef.current?.querySelector<HTMLElement>('.chat-shell');
    if (!shell || shell.style.display === 'none') return;

    Flip.from(state, {
      duration: 0.35,
      ease: 'expo.inOut',
      absolute: true,
    });
  }, [route, projectId]);

  useEffect(() => {
    const pending = pendingFlyRef.current;
    if (!pending || !dockOpen || !attachedProject) return;
    pendingFlyRef.current = null;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let flyEl: HTMLDivElement | null = null;
    let tl: gsap.core.Timeline | null = null;

    const rafId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      const target = stageRef.current?.querySelector<HTMLElement>('.context-chip');
      if (!target) return;
      const targetRect = target.getBoundingClientRect();
      if (targetRect.width === 0 && targetRect.height === 0) return;

      flyEl = document.createElement('div');
      flyEl.className = 'fly-chip';
      flyEl.textContent = pending.title;
      flyEl.style.left = `${pending.rect.left}px`;
      flyEl.style.top = `${pending.rect.top}px`;
      document.body.appendChild(flyEl);

      const dx = targetRect.left - pending.rect.left;
      const dy = targetRect.top - pending.rect.top;

      tl = gsap.timeline({
        onComplete: () => {
          flyEl?.remove();
          flyEl = null;
        },
      });
      tl.to(flyEl, { x: dx, duration: 0.34, ease: 'power1.in' }, 0)
        .to(flyEl, { y: dy, duration: 0.34, ease: 'power3.out' }, 0)
        .to(flyEl, { scale: 0.9, autoAlpha: 0.25, duration: 0.34, ease: 'power2.in' }, 0);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      tl?.kill();
      flyEl?.remove();
    };
  }, [attachedProject, dockOpen]);

  function switchLanguage(next: Locale) {
    if (next !== lang) {
      trackSignal('lang_switched', { to: next }, { route: '/_f/lang/[to]', path: `/_f/lang/${next}` });
    }
    setLang(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // localStorage unavailable
    }
  }

  const handleClearProject = useCallback(() => {
    setAttachedProject(null);
  }, []);

  const handleToggleDock = useCallback(() => {
    setDockOpen((prev) => {
      const next = !prev;
      if (next) {
        trackSignal('chat_opened', { source: 'fab' }, { route: '/_f/chat/open', path: '/_f/chat/open' });
      }
      return next;
    });
  }, []);

  const handleExpandChat = useCallback(() => {
    trackSignal('chat_opened', { source: 'expand' }, { route: '/_f/chat/expand', path: '/_f/chat/expand' });
    navigateTo(`/chat${window.location.search}`);
  }, [navigateTo]);

  const dismissRecruiterNudge = useCallback(() => {
    trackSignal('recruiter_nudge', { action: 'dismiss', surface: dockOpen ? 'composer' : 'fab' });
    setNudgeDismissed(true);
    try {
      sessionStorage.setItem(RECRUITER_NUDGE_DISMISSED_KEY, '1');
    } catch {
      // sessionStorage unavailable
    }
  }, [dockOpen]);

  const handleOpenRecruiter = useCallback((surface: 'fab' | 'composer' = 'fab') => {
    trackSignal(
      'recruiter_nudge',
      { action: 'open', surface },
      { route: '/_f/recruiter/nudge-open', path: '/_f/recruiter/nudge-open' },
    );
    setDockOpen(true);
    setRecruiterOpen(true);
  }, []);

  const handleCloseRecruiter = useCallback(() => {
    setRecruiterOpen(false);
  }, []);

  const askAboutProject = useCallback((project: Project, originEl: HTMLElement) => {
    const slug = slugifySegment(project.id);
    trackSignal(
      'project_ask_ai',
      { projectId: project.id, from: route },
      { route: '/_f/project-ask/[id]', path: `/_f/project-ask/${slug}` },
    );
    pendingFlyRef.current = {
      rect: originEl.getBoundingClientRect(),
      title: project.title,
    };
    setAttachedProject(project);
    setDockOpen(true);
  }, [route]);

  const openChatFromCta = useCallback((source: 'hero' | 'cv' | 'story') => {
    trackSignal('chat_opened', { source }, { route: '/_f/chat/open', path: '/_f/chat/open' });
    setDockOpen(true);
  }, []);

  useEffect(() => {
    if (trackedVisitRef.current) return;
    if (!visitorContext.company && !visitorContext.ref) return;
    trackedVisitRef.current = true;
    const label = visitorContext.company ?? `ref-${visitorContext.ref}`;
    trackSignal(
      'personalized_visit',
      {
        company: visitorContext.company ?? 'none',
        ref: visitorContext.ref ?? 'none',
      },
      {
        route: '/_f/company/[name]',
        path: `/_f/company/${slugifySegment(label)}`,
      },
    );
  }, [visitorContext.company, visitorContext.ref]);

  const analyticsTarget = getAnalyticsRoutePath(
    route,
    route === 'projects' ? (selectedProject?.id ?? undefined) : undefined,
  );
  const sheetOpen = route !== 'chat' && dockOpen;

  return (
    <div
      ref={stageRef}
      className={`stage ${sheetOpen ? 'stage--sheet-open' : ''}`}
      data-theme={visitorContext.theme}
      data-route={route}
    >
      <div className="ambient-layer" aria-hidden="true">
        <div className="ambient-orb ambient-orb--violet" />
        <div className="ambient-orb ambient-orb--teal" />
      </div>

      <Sidebar
        lang={lang}
        route={route}
        onLang={switchLanguage}
        contactMailto={contactMailto}
      />

      <div className="workspace">
        {route !== 'chat' && (
          <div ref={pageScrollRef} className="page-scroll">
            {route === 'home' ? (
              <HomePage
                lang={lang}
                onAsk={() => openChatFromCta('hero')}
                onAskStory={() => openChatFromCta('story')}
                onAskProject={askAboutProject}
                scrollerRef={pageScrollRef}
              />
            ) : route === 'cv' ? (
              <ProfilePage lang={lang} onAsk={() => openChatFromCta('cv')} />
            ) : selectedProject ? (
              <ProjectDetailPage project={selectedProject} lang={lang} onAsk={askAboutProject} />
            ) : (
              <ProjectsPage lang={lang} onAsk={askAboutProject} />
            )}
          </div>
        )}

        <ChatPanel
          lang={lang}
          visitorContext={visitorContext}
          variant={route === 'chat' ? 'full' : 'dock'}
          open={route === 'chat' ? true : dockOpen}
          onToggle={handleToggleDock}
          onExpand={handleExpandChat}
          attachedProject={attachedProject}
          onClearProject={handleClearProject}
          recruiterOpen={recruiterOpen}
          nudgeDismissed={nudgeDismissed}
          onOpenRecruiter={() => handleOpenRecruiter('composer')}
          onCloseRecruiter={handleCloseRecruiter}
          onDismissNudge={dismissRecruiterNudge}
        />

        <RecruiterNudge
          lang={lang}
          visible={route !== 'chat' && !dockOpen && !nudgeDismissed && !recruiterOpen}
          onOpen={() => handleOpenRecruiter('fab')}
          onDismiss={dismissRecruiterNudge}
        />
      </div>
      <Analytics route={analyticsTarget.route} path={analyticsTarget.path} />
      <SpeedInsights />
    </div>
  );
}
