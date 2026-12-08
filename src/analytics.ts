import { pageview, track } from '@vercel/analytics';
import type { Route } from './components/Sidebar';

type PropValue = string | number | boolean | null;

export function slugifySegment(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return cleaned || 'unknown';
}

export function getAnalyticsRoutePath(
  route: Route,
  projectId?: string,
): { route: string; path: string } {
  if (route === 'projects' && projectId) {
    return {
      route: '/projects/[id]',
      path: `/projects/${slugifySegment(projectId)}`,
    };
  }
  const path = route === 'home' ? '/' : `/${route}`;
  return { route: path, path };
}

export function trackSignal(
  name: string,
  props?: Record<string, PropValue>,
  virtual?: { route: string; path: string },
): void {
  try {
    track(name, props);
    if (virtual) {
      pageview(virtual);
    }
  } catch {
    // Ignore analytics blockers
  }
}

export function classifyExternalLink(url: string): 'github' | 'video' | 'paper' | 'external' {
  const lower = url.toLowerCase();
  if (lower.includes('github.com') || lower.includes('gitlab.com') || lower.includes('bitbucket.org')) {
    return 'github';
  }
  if (
    lower.includes('youtube.com') ||
    lower.includes('youtu.be') ||
    lower.includes('vimeo.com') ||
    lower.includes('loom.com')
  ) {
    return 'video';
  }
  if (lower.includes('ieeexplore.ieee.org') || lower.includes('scholar.google') || lower.includes('key4biz.it')) {
    return 'paper';
  }
  return 'external';
}
