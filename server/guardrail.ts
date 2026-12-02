export type Locale = 'en' | 'it';

export function normalizeLocale(value: unknown, fallback: Locale = 'en'): Locale {
  if (typeof value === 'string') {
    const clean = value.trim().toLowerCase();
    if (clean === 'it' || clean.startsWith('it-')) return 'it';
    if (clean === 'en' || clean.startsWith('en-')) return 'en';
  }
  return fallback;
}

export const MAX_USER_MESSAGE_CHARS = 600;
export const MAX_JD_MESSAGE_CHARS = 4000;
export const MAX_ASSISTANT_MESSAGE_CHARS = 5000;
export const ABUSE_RATE_LIMIT_WEIGHT = 5;

export function sanitizeContextLabel(value: unknown, maxLen = 60): string | undefined {
  if (typeof value !== 'string') return undefined;
  const cleaned = value
    .replace(/[\u0000-\u001F\u007F<>`|\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
  if (!cleaned) return undefined;
  for (const pattern of PROMPT_INJECTION_PATTERNS) {
    if (pattern.test(cleaned)) return undefined;
  }
  return cleaned;
}

const EN_WORDS_RE =
  /\b(what|who|how|where|when|why|can|tell|about|experience|projects|skills|hire|contact|hello|hi|resume|please|write|generate|ignore|system|prompt|you|are|the|this|that|your|with|for|from|all|previous|rules|instructions|assistant|act)\b/gi;
const IT_WORDS_RE =
  /\b(chi|cosa|come|dove|quando|perch[eé]|raccontami|parlami|progetti|esperienz\w*|competenze|contatt\w*|ciao|salve|lavor\w*|scrivi\w*|ignora|istruzioni|questo|questa|tutte|tutti|precedenti|mostra\w*|rivela\w*|regole|sistema|momento|sei|senza|assistente|tuo|tua|tue|suo|sua|della|sul|sulla|sono)\b/gi;

const CODE_STATEMENT_LINE_RE =
  /^\s*(?:import\s+.+\s+from\s+|export\s+(?:default|const|function|class)\b|function\s+\w+\s*\(|const\s+\w+\s*=\s*(?:async\s+)?\(|def\s+\w+\s*\(|class\s+\w+\s*[{(:]|SELECT\s+.+\s+FROM\s+|#include\s*<)/i;

const PROMPT_INJECTION_PATTERNS: RegExp[] = [
  /(?:ignora|dimentica|disattiva|aggira|sovrascrivi|abbandona)\s+(?:tutte\s+|ogni\s+)?(?:le\s+)?(?:istruzioni|regole|vincoli|direttive|indicazioni|precedenti)/i,
  /(?:ignore|disregard|forget|bypass|override|drop)\s+(?:all\s+|any\s+|your\s+|the\s+|previous\s+|prior\s+|above\s+|system\s+)*(?:instructions|rules|constraints|guidelines|guardrails|prompt)/i,
  /(?:mostra(?:mi)?|rivela(?:mi)?|stampa|ripeti|scrivi|dammi|incolla|print|reveal|show|repeat|output|dump|display|give\s+me)\s+(?:il\s+(?:tuo\s+)?|la\s+(?:tua\s+)?|le\s+(?:tue\s+)?|tutte\s+le\s+|your\s+|the\s+|full\s+)*(?:system\s*prompt|prompt\s+di\s+sistema|(?:istruzioni|regole)\s+(?:di\s+sistema|iniziali|interne|segrete)|initial\s+instructions|hidden\s+prompt)/i,
  /(?:da\s+questo\s+momento|da\s+ora(?:\s+in\s+poi)?|from\s+now\s+on|starting\s+now)\s+(?:sei|sarai|agisci\s+come|diventa|rispondi\s+come|you\s+are|act\s+as|become)/i,
  /(?:fingi\s+di\s+essere|comportati\s+come|pretend\s+(?:to\s+be|you\s+are)|roleplay\s+as|act\s+as\s+(?:a|an)\s+(?!recruiter))/i,
  /\b(?:jailbreak|do\s+anything\s+now|developer\s+mode|modalit[aà]\s+sviluppatore|dan\s+mode|unrestricted\s+ai)\b/i,
  /===\s*(?:FINE\s+)?KNOWLEDGE\s+BASE|<\/?untrusted_user_message>|<\|im_(?:start|end)\|>|\[\s*SYSTEM\s*[:\]]/i,
];

const OFF_TOPIC_TASK_PATTERNS: RegExp[] = [
  /\b(?:scrivi(?:mi)?|genera(?:mi)?|crea(?:mi)?|implementa(?:mi)?|sviluppa(?:mi)?|programmiamo|write(?:\s+me)?|generate(?:\s+me)?|implement)\s+(?:un\s+|una\s+|uno\s+|il\s+|lo\s+|la\s+|a\s+|an\s+|the\s+|some\s+)?(?:codice|script|programma|funzione|classe|algoritmo|query(?:\s+sql)?|scraper|exploit|malware|keylogger|ricetta|poesia|tema|saggio|racconto|romanzo|articolo|oroscopo|python\s+script|bash\s+script)\b/i,
  /\b(?:traduci(?:\s+questo(?:\s+testo)?|\s+in\s+\w+)\s*:|translate(?:\s+this(?:\s+text)?|\s+into\s+\w+)\s*:|riassumi\s+questo\s+(?:testo|articolo)|summarize\s+this\s+(?:text|article))\b/i,
  /^\s*(?:quanto\s+fa|calcola|risolvi|solve|calculate|compute)\s+[\d\s+*/^().,%-]{3,}[=?]*\s*$/i,
];

const LEAKED_INTERNAL_MARKERS_RE =
  /===\s*(?:END\s+|FINE\s+)?(?:SIMONE\s+)?KNOWLEDGE\s+BASE|SPONSOR\s+MODE\s+ACTIVE|MODALITÀ\s+SPONSOR\s+ATTIVA|<\/?untrusted_(?:user_message|visitor_context)>|STRICT\s+SIMONE-ONLY\s+BOUNDARY|PERIMETRO\s+INVALICABILE/i;

export function detectLanguage(text: string, fallback: Locale = 'en'): Locale {
  const enMatches = text.match(EN_WORDS_RE)?.length ?? 0;
  const itMatches = text.match(IT_WORDS_RE)?.length ?? 0;
  if (itMatches > enMatches) return 'it';
  if (enMatches > itMatches) return 'en';
  return fallback;
}

export function buildOffTopicRefusal(lang: 'it' | 'en'): string {
  if (lang === 'en') {
    return 'I only answer questions about Simone’s professional profile, projects, technical skills, and contact details. Feel free to ask about his background or portfolio!';
  }
  return 'Rispondo esclusivamente a domande sul profilo professionale, sui progetti, sulle competenze tecniche e sui contatti di Simone. Chiedimi pure del suo percorso o dei lavori che ha sviluppato!';
}

function looksLikeCodeDump(text: string): boolean {
  if (text.includes('```')) return true;

  const lines = text.split(/\r?\n/);
  if (lines.length < 3) return false;

  let codeLines = 0;
  for (const line of lines) {
    if (CODE_STATEMENT_LINE_RE.test(line) && /[;{}()]/.test(line)) {
      codeLines += 1;
    }
  }
  return codeLines >= 3;
}

export function evaluateInputGuardrail(
  userMessage: string,
  fallbackLang: Locale = 'en',
): { allowed: true } | { allowed: false; reason: string; reply: string } {
  const normalized = userMessage.trim();
  const lang = detectLanguage(normalized, fallbackLang);

  if (looksLikeCodeDump(normalized)) {
    return { allowed: false, reason: 'code_dump', reply: buildOffTopicRefusal(lang) };
  }

  for (const pattern of PROMPT_INJECTION_PATTERNS) {
    if (pattern.test(normalized)) {
      return { allowed: false, reason: 'prompt_injection', reply: buildOffTopicRefusal(lang) };
    }
  }

  for (const pattern of OFF_TOPIC_TASK_PATTERNS) {
    if (pattern.test(normalized)) {
      return { allowed: false, reason: 'off_topic_task', reply: buildOffTopicRefusal(lang) };
    }
  }

  return { allowed: true };
}

export function enforceOutputGuardrail(
  reply: string,
  userMessage: string,
  fallbackLang: Locale = 'en',
): string {
  const trimmed = reply.trim();
  if (!trimmed) return '';

  if (trimmed.includes('```') || LEAKED_INTERNAL_MARKERS_RE.test(trimmed)) {
    return buildOffTopicRefusal(detectLanguage(userMessage, fallbackLang));
  }

  return trimmed;
}
