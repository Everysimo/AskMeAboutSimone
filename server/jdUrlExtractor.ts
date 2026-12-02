import { lookup } from 'node:dns/promises';
import net from 'node:net';

export type JdUrlExtractResult =
  | { ok: true; text: string; sourceUrl: string }
  | { ok: false; reason: 'invalid_url' | 'blocked_portal' | 'ssrf_blocked' | 'unreadable' };

const BLOCKED_PORTAL_HOSTS = [
  'linkedin.com',
  'indeed.com',
  'indeed.it',
  'glassdoor.com',
  'glassdoor.it',
  'wellfound.com',
];

const KNOWN_ATS_HOST_RE =
  /(?:^|\.)(?:greenhouse\.io|lever\.co|ashbyhq\.com|workable\.com|recruitee\.com|smartrecruiters\.com|personio\.(?:de|com)|teamtailor\.com|bamboohr\.com|myworkdayjobs\.com)$/i;

const ANTI_BOT_SHELL_RE =
  /\b(?:verify you are human|enable javascript and cookies to continue|just a moment\.\.\.|checking your browser|cf-chl-bypass|sign in to linkedin)\b/i;

const MAX_FETCH_BYTES = 512 * 1024;
const FETCH_TIMEOUT_MS = 6500;

export function isPrivateOrReservedIp(ip: string): boolean {
  const version = net.isIP(ip);
  if (version === 4) {
    const parts = ip.split('.').map(Number);
    const [a, b] = parts;
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 198 && (b === 18 || b === 19)) ||
      a >= 224
    ) {
      return true;
    }
    return false;
  }

  if (version === 6) {
    const lower = ip.toLowerCase();
    if (
      lower === '::' ||
      lower === '::1' ||
      lower.startsWith('fc') ||
      lower.startsWith('fd') ||
      lower.startsWith('fe8') ||
      lower.startsWith('fe9') ||
      lower.startsWith('fea') ||
      lower.startsWith('feb')
    ) {
      return true;
    }
    if (lower.startsWith('::ffff:')) {
      const v4Part = lower.slice(7);
      if (net.isIP(v4Part) === 4) return isPrivateOrReservedIp(v4Part);
    }
    return false;
  }

  return true;
}

async function validateSafePublicUrl(
  rawUrl: string,
  resolveHost: (hostname: string) => Promise<string[]> = defaultLookupIps,
): Promise<{ ok: true; parsed: URL } | { ok: false; reason: 'invalid_url' | 'blocked_portal' | 'ssrf_blocked' }> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { ok: false, reason: 'invalid_url' };
  }

  if (parsed.protocol !== 'https:' || parsed.username || parsed.password) {
    return { ok: false, reason: 'invalid_url' };
  }
  if (parsed.port && parsed.port !== '443') {
    return { ok: false, reason: 'invalid_url' };
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
  if (
    !host ||
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    net.isIP(host) !== 0
  ) {
    return { ok: false, reason: 'ssrf_blocked' };
  }

  if (BLOCKED_PORTAL_HOSTS.some((blocked) => host === blocked || host.endsWith(`.${blocked}`))) {
    return { ok: false, reason: 'blocked_portal' };
  }

  try {
    const ips = await resolveHost(parsed.hostname);
    if (ips.length === 0 || ips.some((ip) => isPrivateOrReservedIp(ip))) {
      return { ok: false, reason: 'ssrf_blocked' };
    }
  } catch {
    return { ok: false, reason: 'unreadable' as 'ssrf_blocked' };
  }

  return { ok: true, parsed };
}

async function defaultLookupIps(hostname: string): Promise<string[]> {
  const records = await lookup(hostname, { all: true, verbatim: true });
  return records.map((r) => r.address);
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_m, dec: string) => {
      const code = Number(dec);
      return Number.isFinite(code) && code > 31 && code < 127000 ? String.fromCodePoint(code) : ' ';
    });
}

export function stripHtmlToText(html: string): string {
  const withoutNoise = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(?:script|style|svg|noscript|iframe|nav|footer|header)\b[^>]*>[\s\S]*?<\/(?:script|style|svg|noscript|iframe|nav|footer|header)>/gi, ' ')
    .replace(/<(?:br|\/p|\/div|\/li|\/h[1-6]|\/tr|\/section|\/article)\b[^>]*>/gi, '\n')
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<[^>]+>/g, ' ');

  return decodeHtmlEntities(withoutNoise)
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function extractJobPostingFromHtml(html: string): string | null {
  const scriptRe = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;

  const findJobNode = (node: unknown): Record<string, unknown> | null => {
    if (!node || typeof node !== 'object') return null;
    if (Array.isArray(node)) {
      for (const item of node) {
        const found = findJobNode(item);
        if (found) return found;
      }
      return null;
    }
    const obj = node as Record<string, unknown>;
    const typeVal = obj['@type'];
    const isJob =
      typeVal === 'JobPosting' ||
      (Array.isArray(typeVal) && typeVal.includes('JobPosting'));
    if (isJob) return obj;
    if (obj['@graph']) return findJobNode(obj['@graph']);
    return null;
  };

  while ((match = scriptRe.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(match[1].trim()) as unknown;
      const job = findJobNode(parsed);
      if (!job) continue;

      const parts: string[] = [];
      if (typeof job.title === 'string' && job.title.trim()) {
        parts.push(`Role: ${decodeHtmlEntities(job.title.trim())}`);
      }
      const org = job.hiringOrganization as Record<string, unknown> | undefined;
      if (org && typeof org.name === 'string' && org.name.trim()) {
        parts.push(`Company: ${decodeHtmlEntities(org.name.trim())}`);
      }
      for (const field of ['description', 'responsibilities', 'qualifications', 'skills']) {
        const val = job[field];
        if (typeof val === 'string' && val.trim()) {
          parts.push(stripHtmlToText(val));
        }
      }
      const combined = parts.join('\n\n').trim();
      if (combined.length >= 80) return combined;
    } catch {
      // ignore malformed JSON-LD block
    }
  }

  const bodyText = stripHtmlToText(html);
  if (bodyText.length < 80 || ANTI_BOT_SHELL_RE.test(bodyText.slice(0, 600))) {
    return null;
  }
  return bodyText;
}

async function readBoundedText(res: Response, maxBytes = MAX_FETCH_BYTES): Promise<string> {
  if (!res.body) return (await res.text()).slice(0, maxBytes);
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      total += value.byteLength;
      if (total > maxBytes) {
        chunks.push(value.subarray(0, value.byteLength - (total - maxBytes)));
        await reader.cancel().catch(() => undefined);
        break;
      }
      chunks.push(value);
    }
  }

  return Buffer.concat(chunks).toString('utf8');
}

async function safeFetchText(
  targetUrl: string,
  resolveHost?: (hostname: string) => Promise<string[]>,
): Promise<{ ok: true; body: string; contentType: string } | { ok: false; reason: 'invalid_url' | 'blocked_portal' | 'ssrf_blocked' | 'unreadable' }> {
  let currentUrl = targetUrl;

  for (let hop = 0; hop <= 3; hop++) {
    const check = await validateSafePublicUrl(currentUrl, resolveHost);
    if (!check.ok) return check;

    let res: Response;
    try {
      res = await fetch(check.parsed.toString(), {
        method: 'GET',
        redirect: 'manual',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; AskMeAboutSimoneBot/1.0)',
          Accept: 'text/html,application/json;q=0.9,*/*;q=0.5',
        },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
    } catch {
      return { ok: false, reason: 'unreadable' };
    }

    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location');
      if (!loc) return { ok: false, reason: 'unreadable' };
      try {
        currentUrl = new URL(loc, check.parsed).toString();
        continue;
      } catch {
        return { ok: false, reason: 'invalid_url' };
      }
    }

    if (!res.ok) {
      return { ok: false, reason: 'unreadable' };
    }

    const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
    const body = await readBoundedText(res);
    return { ok: true, body, contentType };
  }

  return { ok: false, reason: 'unreadable' };
}

function resolvePublicAtsApiUrl(parsed: URL): { provider: 'greenhouse' | 'lever'; apiUrl: string } | null {
  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');

  if (host === 'boards.greenhouse.io' || host === 'job-boards.greenhouse.io') {
    const m = /^\/([^/]+)\/jobs\/(\d+)/.exec(parsed.pathname);
    if (m) {
      return {
        provider: 'greenhouse',
        apiUrl: `https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(m[1])}/jobs/${m[2]}`,
      };
    }
  }

  if (host === 'jobs.lever.co' || host === 'jobs.eu.lever.co') {
    const apiHost = host === 'jobs.eu.lever.co' ? 'api.eu.lever.co' : 'api.lever.co';
    const m = /^\/([^/]+)\/([0-9a-f-]{20,})/i.exec(parsed.pathname);
    if (m) {
      return {
        provider: 'lever',
        apiUrl: `https://${apiHost}/v0/postings/${encodeURIComponent(m[1])}/${encodeURIComponent(m[2])}?mode=json`,
      };
    }
  }

  return null;
}

export function detectJobUrlCandidate(message: string, mode: 'chat' | 'jd_fit'): string | null {
  const urlMatch = /https:\/\/[^\s<>()"']+/i.exec(message);
  if (!urlMatch) return null;

  const cleanUrl = urlMatch[0].replace(/[.,;:!?)]+$/, '');
  let parsed: URL;
  try {
    parsed = new URL(cleanUrl);
  } catch {
    return null;
  }

  const remainder = message.replace(urlMatch[0], '').trim();
  if (mode === 'jd_fit' && remainder.length <= 140) {
    return parsed.toString();
  }

  // In standard chat mode, auto-trigger if the visitor pasted a bare known ATS URL
  if (remainder.length <= 80 && KNOWN_ATS_HOST_RE.test(parsed.hostname)) {
    return parsed.toString();
  }

  return null;
}

export async function extractJobDescriptionFromUrl(
  rawUrl: string,
  resolveHost?: (hostname: string) => Promise<string[]>,
): Promise<JdUrlExtractResult> {
  const check = await validateSafePublicUrl(rawUrl, resolveHost);
  if (!check.ok) return check;

  // Fast path for Greenhouse & Lever public JSON APIs
  const atsApi = resolvePublicAtsApiUrl(check.parsed);
  if (atsApi) {
    const apiRes = await safeFetchText(atsApi.apiUrl, resolveHost);
    if (apiRes.ok) {
      try {
        const data = JSON.parse(apiRes.body) as Record<string, unknown>;
        if (atsApi.provider === 'greenhouse' && typeof data.content === 'string') {
          const title = typeof data.title === 'string' ? `Role: ${data.title}\n` : '';
          const decodedHtml = decodeHtmlEntities(data.content);
          const text = `${title}${stripHtmlToText(decodedHtml)}`.trim();
          if (text.length >= 60) {
            return { ok: true, text, sourceUrl: check.parsed.toString() };
          }
        }
        if (atsApi.provider === 'lever') {
          const parts: string[] = [];
          if (typeof data.text === 'string') parts.push(`Role: ${data.text}`);
          if (typeof data.descriptionPlain === 'string') parts.push(data.descriptionPlain);
          if (Array.isArray(data.lists)) {
            for (const list of data.lists as Array<Record<string, unknown>>) {
              if (typeof list.text === 'string') parts.push(list.text);
              if (typeof list.content === 'string') parts.push(stripHtmlToText(list.content));
            }
          }
          const text = parts.join('\n\n').trim();
          if (text.length >= 60) {
            return { ok: true, text, sourceUrl: check.parsed.toString() };
          }
        }
      } catch {
        // fall through to standard HTML fetch
      }
    }
  }

  const pageRes = await safeFetchText(check.parsed.toString(), resolveHost);
  if (!pageRes.ok) return pageRes;

  const extracted = extractJobPostingFromHtml(pageRes.body);
  if (!extracted) {
    return { ok: false, reason: 'unreadable' };
  }

  return {
    ok: true,
    text: extracted,
    sourceUrl: check.parsed.toString(),
  };
}
