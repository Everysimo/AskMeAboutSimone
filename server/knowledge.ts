import { existsSync } from 'node:fs';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractText, getDocumentProxy } from 'unpdf';

const SUPPORTED_EXTS = new Set(['.md', '.txt', '.pdf']);

let cachedSignature = '';
let cachedContent = '';

export function resetKnowledgeCache(): void {
  cachedSignature = '';
  cachedContent = '';
}

function resolveKnowledgeDir(customDir?: string): string {
  if (customDir) return path.resolve(customDir);
  const cwdDir = path.resolve(process.cwd(), 'knowledge');
  if (existsSync(cwdDir)) return cwdDir;
  const moduleDir = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(moduleDir, '..', 'knowledge');
}

export function normalizeMarkdownForKnowledge(text: string, relPath: string): string {
  let out = text.replace(/\r\n?/g, '\n');

  // Convert HTML <img> tags (any attribute order) into standalone Markdown images
  out = out.replace(/<img\b([^>]*?)\/?>/gi, (_full, attrs: string) => {
    const srcMatch = /\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(attrs);
    const src = (srcMatch?.[1] ?? srcMatch?.[2] ?? '').trim();
    if (!src) return '';
    const altMatch = /\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(attrs);
    const alt = (altMatch?.[1] ?? altMatch?.[2] ?? '').replace(/&amp;/gi, '&').trim();
    return `\n![${alt}](${src})\n`;
  });

  // Strip purely decorative HTML layout wrappers often used in GitHub READMEs
  out = out
    .replace(/<\/?(?:p|table|tr|td|thead|tbody)\b[^>]*>/gi, '\n')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&');

  // Rewrite relative Screenshots/ paths under projects/<slug> to /media/projects/<slug>/
  const slugMatch = /^projects\/([^/]+?)(?:\.md|\/.*\.md)$/i.exec(relPath);
  if (slugMatch) {
    const slug = slugMatch[1].toLowerCase();
    out = out.replace(
      /!\[([^\]]*)\]\((?:\.\/)?Screenshots\/([^)\s]+)\)/gi,
      (_full, alt: string, file: string) => `![${alt}](/media/projects/${slug}/${file})`,
    );
  }

  // Strip triple-backtick code fence delimiters while preserving all enclosed lines
  out = out.replace(/^[ \t]*```[^\n]*$/gm, '');

  return out.replace(/\n{3,}/g, '\n\n').trim();
}

export async function extractPdfBufferText(buffer: Uint8Array): Promise<string> {
  const pdf = await getDocumentProxy(new Uint8Array(buffer));
  const { text } = await extractText(pdf, { mergePages: true });
  return text.replace(/\r\n?/g, '\n').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

async function extractFileContent(filePath: string, ext: string, relPath: string): Promise<string> {
  if (ext === '.pdf') {
    const buffer = await readFile(filePath);
    return extractPdfBufferText(new Uint8Array(buffer));
  }
  const raw = (await readFile(filePath, 'utf8')).trim();
  return ext === '.md' ? normalizeMarkdownForKnowledge(raw, relPath) : raw;
}

/**
 * Loads all .md, .txt, and .pdf files recursively from the knowledge directory
 * (ignoring dot-segments and top-level README.md), caching until mtime/size changes.
 */
export async function loadKnowledgeBase(customDir?: string): Promise<string> {
  const dir = resolveKnowledgeDir(customDir);
  if (!existsSync(dir)) return '';

  const rawEntries = await readdir(dir, { recursive: true });
  const entries = rawEntries
    .map((entry) => entry.split(path.sep).join('/'))
    .filter((relPath) => {
      if (relPath.split('/').some((seg) => seg.startsWith('.'))) return false;
      if (relPath.toLowerCase() === 'readme.md') return false;
      return SUPPORTED_EXTS.has(path.extname(relPath).toLowerCase());
    })
    .sort((a, b) => a.localeCompare(b));

  const filesWithStats = await Promise.all(
    entries.map(async (relPath) => {
      const fullPath = path.join(dir, ...relPath.split('/'));
      const info = await stat(fullPath);
      return { relPath, fullPath, info };
    }),
  );

  const validFiles = filesWithStats.filter((item) => item.info.isFile());
  const signature = validFiles
    .map((item) => `${dir}|${item.relPath}:${item.info.mtimeMs}:${item.info.size}`)
    .join(';');

  if (signature === cachedSignature && cachedContent) {
    return cachedContent;
  }

  const sections: string[] = [];
  for (const file of validFiles) {
    const ext = path.extname(file.relPath).toLowerCase();
    const content = await extractFileContent(file.fullPath, ext, file.relPath);
    if (content) {
      sections.push(`--- DOCUMENTO: ${file.relPath} ---\n${content}`);
    }
  }

  cachedSignature = signature;
  cachedContent = sections.join('\n\n');
  return cachedContent;
}
