import { UI_COPY, type Locale } from './i18n.js';

export type VideoProvider = 'youtube' | 'vimeo' | 'loom' | 'file';

export interface ImageMeta {
  kind: 'image';
  src: string;
  alt: string;
}

export interface VideoMeta {
  kind: 'video';
  url: string;
  label: string;
  provider: VideoProvider;
  embedUrl?: string;
  posterUrl?: string;
  hostLabel: string;
}

export interface RepoMeta {
  kind: 'repo';
  url: string;
  label: string;
  provider: 'github' | 'gitlab' | 'bitbucket';
  owner: string;
  repo: string;
  subpath?: string;
}

export type MediaAttachment = ImageMeta | VideoMeta | RepoMeta;

export type MessageBlock =
  | { type: 'paragraph'; lines: string[] }
  | { type: 'list'; items: string[] }
  | { type: 'media'; item: MediaAttachment }
  | { type: 'flow'; steps: string[] }
  | { type: 'metrics'; items: Array<{ value: string; label: string }> };

const RESERVED_REPO_OWNERS = new Set([
  'features',
  'orgs',
  'organizations',
  'users',
  'topics',
  'trending',
  'collections',
  'events',
  'sponsors',
  'settings',
  'explore',
  'marketplace',
  'pricing',
  'about',
  'login',
  'signup',
  'search',
  'notifications',
  'pulls',
  'issues',
  'gist',
  'dashboard',
  'site',
  'customer-stories',
  'security',
]);

const VIDEO_FILE_RE = /\.(mp4|webm|ogg|mov)$/i;
const RASTER_MEDIA_RE = /^\/media\/.+\.(png|jpe?g)$/i;
const IMAGE_MD_RE = /!\[([^\]]*)\]\(([^)\s]+)\)/g;

export function toWebpMediaUrl(src: string): string | null {
  return RASTER_MEDIA_RE.test(src) ? src.replace(/\.(png|jpe?g)$/i, '.webp') : null;
}
const INLINE_LINK_OR_URL_RE = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|(https?:\/\/[^\s<>()]+)/g;

export function sanitizeUrl(raw: string, allowRootRelative = false): string | null {
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed) || trimmed.includes('\\')) {
    return null;
  }

  if (trimmed.startsWith('/')) {
    if (!allowRootRelative || trimmed.startsWith('//')) {
      return null;
    }
    try {
      const rawPath = trimmed.split(/[?#]/)[0];
      for (const seg of rawPath.split('/')) {
        const decoded = decodeURIComponent(seg);
        if (decoded === '..' || decoded === '.') return null;
      }
      const parsed = new URL(trimmed, 'https://local.invalid');
      if (parsed.origin !== 'https://local.invalid') return null;
      return trimmed;
    } catch {
      return null;
    }
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function sanitizeInlineHref(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed) || trimmed.includes('\\')) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function normalizeVideoLabel(
  rawLabel: string | undefined,
  cleanUrl: string,
  hostname: string,
  lang: Locale,
): string {
  const fallback = UI_COPY[lang].media.watchVideoDemo;
  const trimmed = rawLabel?.trim() ?? '';
  if (!trimmed) return fallback;
  const lower = trimmed.toLowerCase();
  if (lower === cleanUrl.toLowerCase() || lower === hostname.toLowerCase() || /^https?:\/\//i.test(trimmed)) {
    return fallback;
  }
  return trimmed;
}

export function classifyVideoUrl(
  rawUrl: string,
  rawLabel?: string,
  lang: Locale = 'en',
): VideoMeta | null {
  const isRootRelativeCandidate = rawUrl.trim().startsWith('/');
  const cleanUrl = sanitizeUrl(rawUrl, isRootRelativeCandidate);
  if (!cleanUrl) return null;

  const parsed = cleanUrl.startsWith('/')
    ? new URL(cleanUrl, 'https://local.invalid')
    : new URL(cleanUrl);
  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
  const label = normalizeVideoLabel(rawLabel, cleanUrl, host, lang);
  const fileHostLabel = UI_COPY[lang].media.videoDemoHost;

  if (cleanUrl.startsWith('/')) {
    if (!VIDEO_FILE_RE.test(parsed.pathname)) return null;
    const posterUrl = /\.mp4$/i.test(cleanUrl)
      ? cleanUrl.replace(/\.mp4$/i, '.poster.webp')
      : undefined;
    return {
      kind: 'video',
      url: cleanUrl,
      label,
      provider: 'file',
      embedUrl: cleanUrl,
      posterUrl,
      hostLabel: fileHostLabel,
    };
  }

  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtu.be' || host === 'youtube-nocookie.com') {
    let id: string | null = null;
    if (host === 'youtu.be') {
      const m = /^\/([\w-]{6,15})(?:\/|$)/.exec(parsed.pathname);
      id = m?.[1] ?? null;
    } else if (parsed.pathname === '/watch') {
      const v = parsed.searchParams.get('v');
      if (v && /^[\w-]{6,15}$/.test(v)) id = v;
    } else {
      const m = /^\/(?:shorts|embed|live)\/([\w-]{6,15})(?:\/|$)/.exec(parsed.pathname);
      id = m?.[1] ?? null;
    }

    if (id) {
      return {
        kind: 'video',
        url: cleanUrl,
        label,
        provider: 'youtube',
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
        posterUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        hostLabel: 'YouTube',
      };
    }
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const m = /^\/(?:video\/)?(\d{5,15})(?:\/|$)/.exec(parsed.pathname);
    if (m) {
      return {
        kind: 'video',
        url: cleanUrl,
        label,
        provider: 'vimeo',
        embedUrl: `https://player.vimeo.com/video/${m[1]}?autoplay=1`,
        hostLabel: 'Vimeo',
      };
    }
  }

  if (host === 'loom.com') {
    const m = /^\/(?:share|embed)\/([a-f0-9]{16,64})(?:\/|$)/i.exec(parsed.pathname);
    if (m) {
      return {
        kind: 'video',
        url: cleanUrl,
        label,
        provider: 'loom',
        embedUrl: `https://www.loom.com/embed/${m[1]}?autoplay=1`,
        hostLabel: 'Loom',
      };
    }
  }

  if (VIDEO_FILE_RE.test(parsed.pathname)) {
    return {
      kind: 'video',
      url: cleanUrl,
      label,
      provider: 'file',
      embedUrl: cleanUrl,
      hostLabel: fileHostLabel,
    };
  }

  return null;
}

export function classifyRepoUrl(rawUrl: string, rawLabel?: string): RepoMeta | null {
  const cleanUrl = sanitizeUrl(rawUrl, false);
  if (!cleanUrl) return null;

  const parsed = new URL(cleanUrl);
  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
  let provider: RepoMeta['provider'] | null = null;
  if (host === 'github.com') provider = 'github';
  else if (host === 'gitlab.com') provider = 'gitlab';
  else if (host === 'bitbucket.org') provider = 'bitbucket';

  if (!provider) return null;

  const segments = parsed.pathname
    .split('/')
    .filter(Boolean)
    .map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s;
      }
    });

  if (segments.length < 2) return null;

  const owner = segments[0];
  if (!owner || RESERVED_REPO_OWNERS.has(owner.toLowerCase())) {
    return null;
  }

  const repo = segments[1].replace(/\.git$/i, '');
  if (!repo) return null;

  const subpath = segments.length > 2 ? segments.slice(2).join('/') : undefined;
  const trimmedLabel = rawLabel?.trim() ?? '';
  const slug = `${owner}/${repo}`.toLowerCase();
  const hostSlug = `${host}/${slug}`;
  const lowerLabel = trimmedLabel.toLowerCase();

  const label =
    !trimmedLabel ||
    lowerLabel === cleanUrl.toLowerCase() ||
    lowerLabel === slug ||
    lowerLabel === repo.toLowerCase() ||
    lowerLabel === hostSlug
      ? ''
      : trimmedLabel;

  return {
    kind: 'repo',
    url: cleanUrl,
    label,
    provider,
    owner,
    repo,
    subpath,
  };
}

export function canonicalMediaKey(item: VideoMeta | RepoMeta): string {
  if (item.kind === 'repo') {
    return `repo:${item.provider}:${item.owner.toLowerCase()}/${item.repo.toLowerCase()}:${item.subpath ?? ''}`;
  }
  return item.embedUrl ? `video:${item.embedUrl}` : `video:${item.url}`;
}

export function stripTrailingUrlPunctuation(raw: string): { url: string; trailing: string } {
  let url = raw;
  let trailing = '';
  while (url.length > 0 && /[.,;:!?)]$/.test(url)) {
    const last = url[url.length - 1];
    if (last === ')' && (url.match(/\(/g)?.length ?? 0) >= (url.match(/\)/g)?.length ?? 0)) {
      break;
    }
    trailing = last + trailing;
    url = url.slice(0, -1);
  }
  return { url, trailing };
}

export function parseAssistantMessage(
  text: string,
  lang: Locale = 'en',
): {
  blocks: MessageBlock[];
  trailingMedia: Array<VideoMeta | RepoMeta>;
} {
  const normalized = text.replace(/\r\n?/g, '\n').trim();
  if (!normalized) {
    return { blocks: [], trailingMedia: [] };
  }

  const blocks: MessageBlock[] = [];
  const trailingMedia: Array<VideoMeta | RepoMeta> = [];
  const renderedKeys = new Set<string>();
  const trailingKeys = new Set<string>();

  let paragraphLines: string[] = [];
  let listItems: string[] = [];
  let pendingInlineImages: ImageMeta[] = [];

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      blocks.push({ type: 'paragraph', lines: paragraphLines });
      paragraphLines = [];
    }
    if (pendingInlineImages.length > 0) {
      for (const img of pendingInlineImages) {
        blocks.push({ type: 'media', item: img });
      }
      pendingInlineImages = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: 'list', items: listItems });
      listItems = [];
    }
    if (pendingInlineImages.length > 0) {
      for (const img of pendingInlineImages) {
        blocks.push({ type: 'media', item: img });
      }
      pendingInlineImages = [];
    }
  };

  const flushAllText = () => {
    flushParagraph();
    flushList();
  };

  const collectInlineMedia = (line: string) => {
    INLINE_LINK_OR_URL_RE.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = INLINE_LINK_OR_URL_RE.exec(line)) !== null) {
      const label = match[1];
      const rawUrl = match[2] ?? stripTrailingUrlPunctuation(match[3]).url;
      const media = classifyVideoUrl(rawUrl, label, lang) ?? classifyRepoUrl(rawUrl, label);
      if (!media) continue;
      const key = canonicalMediaKey(media);
      if (!renderedKeys.has(key) && !trailingKeys.has(key)) {
        trailingKeys.add(key);
        trailingMedia.push(media);
      }
    }
  };

  const lines = normalized.split('\n');
  for (const rawLine of lines) {
    const trimmedEnd = rawLine.trimEnd();
    const trimmed = trimmedEnd.trim();

    if (!trimmed) {
      flushAllText();
      continue;
    }

    // Standalone compact flow diagram: FLOW: Step A -> Step B -> Step C
    const flowMatch = /^FLOW\s*:\s*(.+)$/i.exec(trimmed);
    if (flowMatch) {
      const steps = flowMatch[1]
        .split(/\s*(?:->|→)\s*/)
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 6);
      if (steps.length >= 2) {
        flushAllText();
        blocks.push({ type: 'flow', steps });
        continue;
      }
    }

    // Standalone compact KPI metrics bar: METRICS: 10+ Clients | 99.9% Uptime
    const metricsMatch = /^METRICS\s*:\s*(.+)$/i.exec(trimmed);
    if (metricsMatch) {
      const items = metricsMatch[1]
        .split('|')
        .map((raw) => raw.trim())
        .filter(Boolean)
        .slice(0, 4)
        .map((entry) => {
          const spaceIdx = entry.indexOf(' ');
          if (spaceIdx === -1) return { value: entry, label: '' };
          return {
            value: entry.slice(0, spaceIdx).trim(),
            label: entry.slice(spaceIdx + 1).trim(),
          };
        });
      if (items.length >= 2) {
        flushAllText();
        blocks.push({ type: 'metrics', items });
        continue;
      }
    }

    // Standalone image line (also tolerates optional leading bullet "- " or "1. ")
    const standaloneImgMatch = /^(?:(?:[-*]|\d+\.)\s+)?!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(trimmed);
    if (standaloneImgMatch) {
      const cleanSrc = sanitizeUrl(standaloneImgMatch[2], true);
      if (cleanSrc) {
        flushAllText();
        blocks.push({
          type: 'media',
          item: { kind: 'image', alt: standaloneImgMatch[1].trim(), src: cleanSrc },
        });
        continue;
      }
    }

    // Standalone Markdown link or bare URL (not inside a bullet list)
    const standaloneLinkMatch = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(trimmed);
    if (standaloneLinkMatch) {
      const media =
        classifyVideoUrl(standaloneLinkMatch[2], standaloneLinkMatch[1], lang) ??
        classifyRepoUrl(standaloneLinkMatch[2], standaloneLinkMatch[1]);
      if (media) {
        flushAllText();
        const key = canonicalMediaKey(media);
        renderedKeys.add(key);
        blocks.push({ type: 'media', item: media });
        continue;
      }
    }

    const standaloneBareMatch = /^(https?:\/\/[^\s<>()]+)$/.exec(trimmed);
    if (standaloneBareMatch) {
      const cleanBare = stripTrailingUrlPunctuation(standaloneBareMatch[1]).url;
      const media = classifyVideoUrl(cleanBare, undefined, lang) ?? classifyRepoUrl(cleanBare);
      if (media) {
        flushAllText();
        const key = canonicalMediaKey(media);
        renderedKeys.add(key);
        blocks.push({ type: 'media', item: media });
        continue;
      }
    }

    // Strip any inline Markdown image tokens so raw syntax doesn't leak into prose
    const extractedImages: ImageMeta[] = [];
    const cleanedLine = trimmedEnd.replace(IMAGE_MD_RE, (_full, alt: string, src: string) => {
      const cleanSrc = sanitizeUrl(src, true);
      if (cleanSrc) {
        extractedImages.push({ kind: 'image', alt: alt.trim(), src: cleanSrc });
        return '';
      }
      return alt.trim();
    }).trimEnd();

    const isBullet = /^[-*]\s+/.test(cleanedLine.trimStart());
    if (isBullet) {
      flushParagraph();
      const bulletContent = cleanedLine.trimStart().replace(/^[-*]\s+/, '').trim();
      if (bulletContent) {
        listItems.push(bulletContent);
        collectInlineMedia(bulletContent);
      }
      if (extractedImages.length > 0) {
        pendingInlineImages.push(...extractedImages);
      }
    } else {
      flushList();
      if (cleanedLine.trim()) {
        paragraphLines.push(cleanedLine.trim());
        collectInlineMedia(cleanedLine);
      }
      if (extractedImages.length > 0) {
        pendingInlineImages.push(...extractedImages);
      }
    }
  }

  flushAllText();

  // Avoid duplicate card in trailingMedia if a standalone block already rendered it later in the message
  const filteredTrailing = trailingMedia.filter((item) => !renderedKeys.has(canonicalMediaKey(item)));

  return { blocks, trailingMedia: filteredTrailing };
}

export function formatPlainTextForClipboard(raw: string): string {
  const outLines: string[] = [];

  for (const rawLine of raw.replace(/\r\n?/g, '\n').split('\n')) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      if (outLines.length > 0 && outLines[outLines.length - 1] !== '') {
        outLines.push('');
      }
      continue;
    }

    // Omit standalone local /media/... images that have no meaning outside the site
    if (/^(?:(?:[-*]|\d+\.)\s+)?!\[[^\]]*\]\(\/[^)\s]+\)$/.test(trimmed)) {
      continue;
    }

    const metricsMatch = /^METRICS\s*:\s*(.+)$/i.exec(trimmed);
    if (metricsMatch) {
      const items = metricsMatch[1]
        .split('|')
        .map((s) => s.trim())
        .filter(Boolean);
      if (items.length > 0) outLines.push(`• ${items.join(' · ')}`);
      continue;
    }

    const flowMatch = /^FLOW\s*:\s*(.+)$/i.exec(trimmed);
    if (flowMatch) {
      const steps = flowMatch[1]
        .split(/\s*(?:->|→)\s*/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (steps.length > 0) outLines.push(`• ${steps.join(' → ')}`);
      continue;
    }

    const cleaned = trimmed
      .replace(/!\[[^\]]*\]\(\/[^)\s]+\)/g, '')
      .replace(/!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g, (_m, alt: string, url: string) =>
        alt.trim() ? `${alt.trim()}: ${url}` : url,
      )
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_m, label: string, url: string) =>
        label.trim().toLowerCase() === url.trim().toLowerCase() ? url : `${label.trim()} (${url})`,
      )
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/^[-*]\s+/, '• ')
      .trim();

    if (cleaned) outLines.push(cleaned);
  }

  return outLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
