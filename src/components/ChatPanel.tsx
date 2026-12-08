import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
} from 'react';
import { slugifySegment, trackSignal } from '../analytics';
import type { Project } from '../content/projects';
import { formatMessage } from '../formatMessage';
import { UI_COPY, type Locale } from '../i18n';
import { formatPlainTextForClipboard } from '../mediaParser';
import GlassSurface from './GlassSurface';

export type ChatMode = 'chat' | 'jd_fit';
type PromptSource = 'typed' | 'starter' | 'followup' | 'quick' | 'recruiter' | 'pdf' | 'retry';

export interface VisitorContext {
  ref?: string;
  company?: string;
  role?: string;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestions?: string[];
  isJdFit?: boolean;
  pdfName?: string;
  project?: string;
}

export interface ChatPanelProps {
  lang: Locale;
  visitorContext: VisitorContext;
  variant: 'full' | 'dock';
  open: boolean;
  onToggle: () => void;
  onExpand: () => void;
  attachedProject: Project | null;
  onClearProject: () => void;
  recruiterOpen: boolean;
  nudgeDismissed: boolean;
  onOpenRecruiter: () => void;
  onCloseRecruiter: () => void;
  onDismissNudge: () => void;
}

const NORMAL_MAX_CHARS = 600;
const PROJECT_PREFIX_RESERVE = 80;
const JD_MAX_CHARS = 4000;
const MAX_PDF_BYTES = Math.floor(2.5 * 1024 * 1024);

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = res.indexOf(',');
      resolve(commaIdx >= 0 ? res.slice(commaIdx + 1) : res);
    };
    reader.onerror = () => reject(new Error('File read error'));
    reader.readAsDataURL(file);
  });
}

function CopyReplyButton({ content, lang }: { content: string; lang: Locale }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const t = UI_COPY[lang];

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(formatPlainTextForClipboard(content));
      setCopied(true);
      trackSignal('chat_reply_copied', { lang }, { route: '/_f/chat/copy-reply', path: '/_f/chat/copy-reply' });
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <button
      type="button"
      className={`bubble-copy-btn ${copied ? 'bubble-copy-btn--copied' : ''}`}
      onClick={() => void handleCopy()}
      aria-label={copied ? t.copiedReply : t.copyReply}
      title={copied ? t.copiedReply : t.copyReply}
    >
      {copied ? (
        <>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20 6L9 17l-5-5"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{t.copiedReply}</span>
        </>
      ) : (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="9" y="9" width="11" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M5 15V6.5A2.5 2.5 0 017.5 4H15"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}

export default function ChatPanel({
  lang,
  visitorContext,
  variant,
  open,
  onToggle,
  onExpand,
  attachedProject,
  onClearProject,
  recruiterOpen,
  nudgeDismissed,
  onOpenRecruiter,
  onCloseRecruiter,
  onDismissNudge,
}: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [jdMode, setJdMode] = useState(false);
  const [draggingPdf, setDraggingPdf] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [hasUnread, setHasUnread] = useState(false);
  const [promptedProjectId, setPromptedProjectId] = useState<string | null>(null);
  const [lastFailedReq, setLastFailedReq] = useState<{
    text: string;
    mode: ChatMode;
    jdPdfBase64?: string;
  } | null>(null);

  const shellRef = useRef<HTMLElement>(null);
  const streamRef = useRef<HTMLDivElement>(null);
  const recruiterRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const sendBtnRef = useRef<HTMLButtonElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const prevOpenRef = useRef(open);
  const prevVariantRef = useRef(variant);

  const t = UI_COPY[lang];
  const isDock = variant === 'dock';
  const isHiddenDock = isDock && !open;

  useEffect(() => {
    if (attachedProject) {
      setJdMode(false);
      setPromptedProjectId(null);
      window.requestAnimationFrame(() => textareaRef.current?.focus());
    }
  }, [attachedProject]);

  useEffect(() => {
    if (!isHiddenDock && hasUnread) {
      setHasUnread(false);
    }
  }, [isHiddenDock, hasUnread]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from(shellRef.current, {
          autoAlpha: 0,
          y: 12,
          scale: 0.99,
          duration: 0.32,
          clearProps: 'transform,opacity,visibility',
        });
        if (visitorContext.company) {
          tl.from(
            '.company-pill',
            { autoAlpha: 0, y: -4, scale: 0.97, duration: 0.2, clearProps: 'transform,opacity,visibility' },
            '-=0.18',
          );
        }
        tl.from(
          '.prompt-chip',
          {
            autoAlpha: 0,
            y: 8,
            stagger: 0.025,
            duration: 0.22,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
          },
          '-=0.18',
        );
      });
    },
    { scope: shellRef },
  );

  useGSAP(
    () => {
      const toggledOpen =
        variant === 'dock' &&
        prevVariantRef.current === 'dock' &&
        !prevOpenRef.current &&
        open;
      prevOpenRef.current = open;
      prevVariantRef.current = variant;

      if (!toggledOpen || !shellRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          shellRef.current,
          { scale: 0.9, autoAlpha: 0 },
          {
            scale: 1,
            autoAlpha: 1,
            duration: 0.22,
            ease: 'back.out(1.4)',
            transformOrigin: 'bottom right',
            clearProps: 'transform,opacity,visibility',
          },
        );
      });
    },
    { dependencies: [variant, open], scope: shellRef },
  );

  useGSAP(
    () => {
      if (messages.length === 0) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = streamRef.current?.querySelectorAll('.message-item');
        const latest = items?.[items.length - 1];
        if (latest) {
          gsap.fromTo(
            latest,
            { autoAlpha: 0, y: 6 },
            { autoAlpha: 1, y: 0, duration: 0.18, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
          );
        }
      });
    },
    { dependencies: [messages.length], scope: shellRef },
  );

  useGSAP(
    () => {
      if (!recruiterOpen || !recruiterRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.fromTo(
          recruiterRef.current,
          { autoAlpha: 0, y: 12, scale: 0.97 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.28, clearProps: 'transform,opacity,visibility' },
        ).from(
          recruiterRef.current!.querySelectorAll('.recruiter-card'),
          {
            autoAlpha: 0,
            y: 8,
            stagger: 0.05,
            duration: 0.22,
            clearProps: 'transform,opacity,visibility',
          },
          '-=0.14',
        );
      });
    },
    { dependencies: [recruiterOpen], scope: shellRef },
  );

  const { contextSafe } = useGSAP({ scope: shellRef });
  const pulseSendButton = contextSafe(() => {
    if (!sendBtnRef.current) return;
    gsap.fromTo(
      sendBtnRef.current,
      { scale: 0.9 },
      { scale: 1, duration: 0.16, ease: 'back.out(2)' },
    );
  });

  useEffect(() => {
    if (streamRef.current && !isHiddenDock) {
      streamRef.current.scrollTo({ top: streamRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, loading, errorText, isHiddenDock]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const maxHeight = jdMode ? 180 : 140;
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
  }, [input, jdMode, variant, open]);

  function activateJdMode(method: 'chip' | 'recruiter' = 'chip') {
    onClearProject();
    setJdMode(true);
    trackSignal(
      'jd_input_started',
      { method },
      { route: '/_f/jd/[method]', path: `/_f/jd/${method}` },
    );
    window.requestAnimationFrame(() => textareaRef.current?.focus());
  }

  async function submitPrompt(
    rawText: string,
    appendUserMessage = true,
    explicitMode?: ChatMode,
    pdfPayload?: { fileName: string; base64: string },
    promptSource: PromptSource = 'typed',
  ) {
    const text = rawText.trim();
    if ((!text && !pdfPayload) || loading) return;

    const activeMode: ChatMode = pdfPayload
      ? 'jd_fit'
      : (explicitMode ?? (jdMode ? 'jd_fit' : 'chat'));
    const activeProject = activeMode === 'chat' ? attachedProject : null;
    const isFirstTurn = messages.length === 0;
    const effectiveSource: PromptSource = appendUserMessage ? promptSource : 'retry';
    const userMsgId = `${Date.now()}-u`;

    trackSignal(
      'chat_prompt_sent',
      { mode: activeMode, source: effectiveSource },
      { route: '/_f/chat/sent/[mode]', path: `/_f/chat/sent/${activeMode}` },
    );
    if (activeProject) {
      trackSignal('project_chat_prompt', { projectId: activeProject.id });
    }

    setErrorText(null);
    setLastFailedReq(null);
    pulseSendButton();

    const nextHistory: Message[] = appendUserMessage
      ? [
        ...messages,
        {
          id: userMsgId,
          role: 'user',
          content: text || pdfPayload!.fileName,
          isJdFit: activeMode === 'jd_fit',
          pdfName: pdfPayload?.fileName,
          project: activeProject?.title,
        },
      ]
      : messages;

    if (appendUserMessage) {
      setMessages(nextHistory);
      if (!pdfPayload) setInput('');
      setJdMode(false);
      if (activeProject) {
        setPromptedProjectId(activeProject.id);
      }
    }
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.project ? `About the project "${m.project}": ${m.content}` : m.content,
          })),
          ref: visitorContext.ref,
          lang,
          mode: activeMode,
          company: visitorContext.company,
          role: visitorContext.role,
          jdPdfBase64: pdfPayload?.base64,
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        suggestions?: string[];
        extractedText?: string;
        error?: string;
      };
      if (!res.ok || !data.reply) {
        trackSignal(
          'chat_error',
          { mode: activeMode, kind: 'api' },
          { route: '/_f/chat/error/[kind]', path: '/_f/chat/error/api' },
        );
        setErrorText(data.error || t.genericError);
        setLastFailedReq({ text, mode: activeMode, jdPdfBase64: pdfPayload?.base64 });
        return;
      }

      trackSignal(
        'chat_reply_ok',
        { mode: activeMode, turn: isFirstTurn ? 'first' : 'multi' },
        { route: '/_f/chat/reply/[mode]', path: `/_f/chat/reply/${activeMode}` },
      );

      if (variant === 'dock' && !open) {
        setHasUnread(true);
      }

      setMessages((prev) => {
        const updated = data.extractedText
          ? prev.map((m) =>
            m.id === userMsgId
              ? { ...m, content: data.extractedText!, isJdFit: true }
              : m,
          )
          : prev;
        return [
          ...updated,
          {
            id: `${Date.now()}-a`,
            role: 'assistant',
            content: data.reply!,
            suggestions: Array.isArray(data.suggestions) ? data.suggestions : undefined,
          },
        ];
      });
    } catch {
      trackSignal(
        'chat_error',
        { mode: activeMode, kind: 'network' },
        { route: '/_f/chat/error/[kind]', path: '/_f/chat/error/network' },
      );
      setErrorText(t.networkError);
      setLastFailedReq({ text, mode: activeMode, jdPdfBase64: pdfPayload?.base64 });
    } finally {
      setLoading(false);
    }
  }

  async function processPdfFile(file: File, via: 'picker' | 'drop') {
    if (loading) return;
    const method = via === 'drop' ? 'pdf_drop' : 'pdf_picker';
    trackSignal(
      'jd_input_started',
      { method },
      { route: '/_f/jd/[method]', path: `/_f/jd/${slugifySegment(method)}` },
    );
    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      trackSignal(
        'chat_error',
        { mode: 'jd_fit', kind: 'pdf' },
        { route: '/_f/chat/error/[kind]', path: '/_f/chat/error/pdf' },
      );
      setErrorText(t.pdfTypeError);
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      trackSignal(
        'chat_error',
        { mode: 'jd_fit', kind: 'pdf' },
        { route: '/_f/chat/error/[kind]', path: '/_f/chat/error/pdf' },
      );
      setErrorText(t.pdfSizeError);
      return;
    }
    onClearProject();
    try {
      const base64 = await readFileAsBase64(file);
      await submitPrompt(file.name, true, 'jd_fit', { fileName: file.name, base64 }, 'pdf');
    } catch {
      trackSignal(
        'chat_error',
        { mode: 'jd_fit', kind: 'pdf' },
        { route: '/_f/chat/error/[kind]', path: '/_f/chat/error/pdf' },
      );
      setErrorText(t.pdfTypeError);
    }
  }

  function handlePdfInputChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) void processPdfFile(file, 'picker');
  }

  function handleShellDragOver(e: DragEvent<HTMLElement>) {
    if (e.dataTransfer.types.includes('Files')) {
      e.preventDefault();
      if (!draggingPdf) setDraggingPdf(true);
    }
  }

  function handleShellDragLeave(e: DragEvent<HTMLElement>) {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    setDraggingPdf(false);
  }

  function handleShellDrop(e: DragEvent<HTMLElement>) {
    e.preventDefault();
    setDraggingPdf(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void processPdfFile(file, 'drop');
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void submitPrompt(input);
    }
  }

  function resetChat() {
    setMessages([]);
    setErrorText(null);
    setLastFailedReq(null);
    setInput('');
    setJdMode(false);
    setPromptedProjectId(null);
    textareaRef.current?.focus();
  }

  function handleStreamMediaLoad() {
    const el = streamRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (distanceFromBottom < 380) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }

  const activeMaxChars = jdMode
    ? JD_MAX_CHARS
    : attachedProject
      ? NORMAL_MAX_CHARS - PROJECT_PREFIX_RESERVE
      : NORMAL_MAX_CHARS;
  const canSend = input.trim().length > 0 && !loading;
  const starterPrompts = visitorContext.company
    ? t.companyPrompts(visitorContext.company, visitorContext.role)
    : t.prompts;
  const activePlaceholder = jdMode
    ? t.jdPlaceholder
    : attachedProject
      ? t.askAboutProject(attachedProject.title)
      : t.placeholder;
  const showQuickPrompts = Boolean(attachedProject && promptedProjectId !== attachedProject.id);

  return (
    <>
      <input
        ref={pdfInputRef}
        type="file"
        accept="application/pdf,.pdf"
        hidden
        onChange={handlePdfInputChange}
      />

      <main
        ref={shellRef}
        className={`chat-shell chat-shell--${variant} ${draggingPdf ? 'chat-shell--drop' : ''}`}
        style={isHiddenDock ? { display: 'none' } : undefined}
        aria-label={t.chatAria}
        aria-hidden={isHiddenDock || undefined}
        onDragOver={handleShellDragOver}
        onDragLeave={handleShellDragLeave}
        onDrop={handleShellDrop}
      >
        {draggingPdf && (
          <div className="pdf-drop-overlay" aria-hidden="true">
            <div className="pdf-drop-overlay__card">{t.jdDropHint}</div>
          </div>
        )}

        <header className="chat-header">
          <div className="identity">
            <img src="/media/Logos/LogoSimoneSpera.svg" alt="" className="brand-logo" aria-hidden="true" />
            <div className="identity-meta">
              {isDock ? (
                <h2 className="identity-title">{t.dock.title}</h2>
              ) : (
                <>
                  <div className="identity-row">
                    <h1 className="identity-title">Simone Spera</h1>
                    {visitorContext.company && (
                      <span className="company-pill">× {visitorContext.company}</span>
                    )}
                  </div>
                  <p className="identity-sub">
                    {visitorContext.role ? `${visitorContext.role} · ${t.subtitle}` : t.subtitle}
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="header-actions">
            {messages.length > 0 && (
              <button type="button" className="reset-btn" onClick={resetChat}>
                {t.newChat}
              </button>
            )}
            {isDock && (
              <>
                <button
                  type="button"
                  className="dock-icon-btn"
                  onClick={onExpand}
                  aria-label={t.dock.expand}
                  title={t.dock.expand}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  className="dock-icon-btn"
                  onClick={onToggle}
                  aria-label={t.dock.minimize}
                  title={t.dock.minimize}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 12h14"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </>
            )}
          </div>
        </header>

        <div
          ref={streamRef}
          className="chat-stream"
          aria-live="polite"
          onLoadCapture={handleStreamMediaLoad}
        >
          {messages.length === 0 ? (
            <section className="empty-state">
              {!isDock && (
                <>
                  <h2 className="empty-headline">
                    {visitorContext.company
                      ? t.companyHeadline(visitorContext.company, visitorContext.role)
                      : t.headline}
                  </h2>
                  <p className="empty-copy">
                    {visitorContext.company ? t.companyCopy(visitorContext.company) : t.copy}
                  </p>
                </>
              )}
              <div className="prompt-grid">
                {starterPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="prompt-chip"
                    onClick={() => void submitPrompt(prompt, true, 'chat', undefined, 'starter')}
                  >
                    {prompt}
                  </button>
                ))}
                <button
                  type="button"
                  className="prompt-chip prompt-chip--jd"
                  onClick={() => activateJdMode('chip')}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{t.jdChipLabel}</span>
                </button>
              </div>
            </section>
          ) : (
            messages.map((msg, idx) => {
              const showFollowUps =
                idx === messages.length - 1 &&
                msg.role === 'assistant' &&
                !loading &&
                Boolean(msg.suggestions?.length);
              return (
                <div key={msg.id} className={`message-item message-item--${msg.role}`}>
                  <div className={`bubble bubble--${msg.role}`}>
                    {msg.role === 'assistant' ? (
                      formatMessage(msg.content, lang)
                    ) : msg.isJdFit ? (
                      <div className="user-jd-message">
                        <span className="user-jd-badge">
                          {msg.pdfName ? `PDF · ${msg.pdfName}` : t.jdBadge}
                        </span>
                        {(!msg.pdfName || msg.content !== msg.pdfName) && (
                          <span className="user-jd-preview">{msg.content}</span>
                        )}
                      </div>
                    ) : msg.project ? (
                      <div className="user-jd-message">
                        <span className="user-jd-badge">{msg.project}</span>
                        <span>{msg.content}</span>
                      </div>
                    ) : (
                      msg.content
                    )}
                  </div>
                  {msg.role === 'assistant' && (
                    <div className="bubble-meta-row">
                      <CopyReplyButton content={msg.content} lang={lang} />
                    </div>
                  )}
                  {showFollowUps && (
                    <div className="followup-grid" role="group" aria-label={t.followupAria}>
                      {msg.suggestions!.map((suggestion, sIdx) => (
                        <button
                          key={suggestion}
                          type="button"
                          className="followup-card"
                          onClick={() => {
                            trackSignal(
                              'chat_followup_clicked',
                              { index: sIdx + 1 },
                              { route: '/_f/chat/followup', path: '/_f/chat/followup' },
                            );
                            void submitPrompt(suggestion, true, 'chat', undefined, 'followup');
                          }}
                        >
                          <span className="followup-card__text">{suggestion}</span>
                          <span className="followup-card__arrow" aria-hidden="true">
                            →
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}

          {loading && (
            <div className="message-item message-item--assistant" aria-label={t.loadingAria}>
              <div className="bubble bubble--assistant">
                <div className="typing-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}

          {errorText && (
            <div className="message-item message-item--assistant" role="alert">
              <div className="bubble bubble--error">
                <span>{errorText}</span>
                {lastFailedReq && (
                  <button
                    type="button"
                    className="retry-btn"
                    onClick={() =>
                      void submitPrompt(
                        lastFailedReq.text,
                        false,
                        lastFailedReq.mode,
                        lastFailedReq.jdPdfBase64
                          ? { fileName: lastFailedReq.text, base64: lastFailedReq.jdPdfBase64 }
                          : undefined,
                      )
                    }
                  >
                    {t.retry}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {recruiterOpen && (
          <section
            ref={recruiterRef}
            className="recruiter-toolkit"
            aria-label={t.recruiter.menuTitle}
          >
            <div className="recruiter-toolkit__head">
              <div>
                <h3 className="recruiter-toolkit__title">{t.recruiter.menuTitle}</h3>
                <p className="recruiter-toolkit__sub">{t.recruiter.menuSubtitle}</p>
              </div>
              <button
                type="button"
                className="recruiter-toolkit__close"
                onClick={onCloseRecruiter}
                aria-label={t.recruiter.menuClose}
                title={t.recruiter.menuClose}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M18 6L6 18M6 6l12 12"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="recruiter-toolkit__grid">
              <button
                type="button"
                className="recruiter-card recruiter-card--jd"
                onClick={() => {
                  trackSignal(
                    'recruiter_card_clicked',
                    { card: 'jd' },
                    { route: '/_f/recruiter/[card]', path: '/_f/recruiter/jd' },
                  );
                  onCloseRecruiter();
                  activateJdMode('recruiter');
                }}
              >
                <div className="recruiter-card__top">
                  <span className="recruiter-card__title">{t.recruiter.jdTitle}</span>
                  <span className="recruiter-card__badge">{t.recruiter.jdAction} →</span>
                </div>
                <p className="recruiter-card__desc">{t.recruiter.jdDescription}</p>
              </button>

              <button
                type="button"
                className="recruiter-card"
                disabled={loading}
                onClick={() => {
                  trackSignal(
                    'recruiter_card_clicked',
                    { card: 'hire' },
                    { route: '/_f/recruiter/[card]', path: '/_f/recruiter/hire' },
                  );
                  onCloseRecruiter();
                  void submitPrompt(t.recruiter.hirePrompt, true, 'chat', undefined, 'recruiter');
                }}
              >
                <div className="recruiter-card__top">
                  <span className="recruiter-card__title">{t.recruiter.hireTitle}</span>
                  <span className="recruiter-card__arrow" aria-hidden="true">
                    →
                  </span>
                </div>
              </button>

              <button
                type="button"
                className="recruiter-card recruiter-card--playful"
                disabled={loading}
                onClick={() => {
                  trackSignal(
                    'recruiter_card_clicked',
                    { card: 'no_hire' },
                    { route: '/_f/recruiter/[card]', path: '/_f/recruiter/no_hire' },
                  );
                  onCloseRecruiter();
                  void submitPrompt(t.recruiter.noHirePrompt, true, 'chat', undefined, 'recruiter');
                }}
              >
                <div className="recruiter-card__top">
                  <span className="recruiter-card__title">{t.recruiter.noHireTitle}</span>
                  <span className="recruiter-card__arrow" aria-hidden="true">
                    →
                  </span>
                </div>
              </button>
            </div>
          </section>
        )}

        <form
          className="composer-wrap"
          onSubmit={(e) => {
            e.preventDefault();
            void submitPrompt(input);
          }}
        >
          {!recruiterOpen && !nudgeDismissed && !jdMode && !attachedProject && (
            <div className="recruiter-box" role="region" aria-label={t.recruiter.nudgeLabel}>
              <button type="button" className="recruiter-box__trigger" onClick={onOpenRecruiter}>
                <span className="recruiter-nudge__pulse" aria-hidden="true" />
                <span className="recruiter-box__label">{t.recruiter.nudgeLabel}</span>
                <span className="recruiter-box__arrow" aria-hidden="true">
                  →
                </span>
              </button>
              <button
                type="button"
                className="recruiter-box__close"
                onClick={onDismissNudge}
                aria-label={t.recruiter.nudgeDismiss}
                title={t.recruiter.nudgeDismiss}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M18 6L6 18M6 6l12 12"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          )}
          {jdMode && (
            <div className="jd-banner">
              <span className="jd-banner__text">{t.jdActiveHint}</span>
              <div className="jd-banner__meta">
                <button
                  type="button"
                  className="jd-upload-btn"
                  onClick={() => pdfInputRef.current?.click()}
                  disabled={loading}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14 2v6h6M12 18v-6m-2.5 2.5L12 12l2.5 2.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{t.jdUploadPdf}</span>
                </button>
                <span className="jd-char-count">
                  {input.length}/{JD_MAX_CHARS}
                </span>
                <button
                  type="button"
                  className="jd-cancel-btn"
                  onClick={() => {
                    setJdMode(false);
                    if (input.length > NORMAL_MAX_CHARS) {
                      setInput((prev) => prev.slice(0, NORMAL_MAX_CHARS));
                    }
                  }}
                >
                  {t.jdCancel}
                </button>
              </div>
            </div>
          )}

          {attachedProject && !jdMode && (
            <div className="project-context-bar">
              <span className="context-chip">
                <span>{attachedProject.title}</span>
                <button
                  type="button"
                  className="context-chip__remove"
                  onClick={onClearProject}
                  aria-label={t.removeProject}
                  title={t.removeProject}
                >
                  ×
                </button>
              </span>
              {showQuickPrompts && (
                <div className="project-quick-prompts">
                  {t.projectQuickPrompts.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="quick-prompt-pill"
                      onClick={() => void submitPrompt(q, true, 'chat', undefined, 'quick')}
                      disabled={loading}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={26}
            backgroundOpacity={0.22}
            saturation={1.65}
            brightness={104}
            blur={14}
            displace={0.2}
            distortionScale={-40}
            className={`composer-glass ${jdMode ? 'composer-glass--jd' : ''}`}
          >
            <div className="composer-tools">
              <button
                type="button"
                className={`jd-toggle-btn ${jdMode ? 'jd-toggle-btn--active' : ''}`}
                aria-pressed={jdMode}
                aria-label={t.jdToggleTitle}
                title={t.jdToggleTitle}
                onClick={() => {
                  setJdMode((prev) => {
                    const next = !prev;
                    if (next) {
                      onClearProject();
                      trackSignal(
                        'jd_input_started',
                        { method: 'toggle' },
                        { route: '/_f/jd/[method]', path: '/_f/jd/toggle' },
                      );
                    }
                    if (!next && input.length > NORMAL_MAX_CHARS) {
                      setInput((val) => val.slice(0, NORMAL_MAX_CHARS));
                    }
                    return next;
                  });
                  textareaRef.current?.focus();
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{t.jdToggleLabel}</span>
              </button>
            </div>
            <textarea
              ref={textareaRef}
              rows={jdMode ? 2 : 1}
              maxLength={activeMaxChars}
              className="composer-input"
              placeholder={activePlaceholder}
              aria-label={t.inputAria}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
            <button
              ref={sendBtnRef}
              type="submit"
              className={`send-btn ${canSend ? 'send-btn--active' : ''}`}
              disabled={!canSend}
              aria-label={t.sendAria}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 19V5m0 0-6 6m6-6 6 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </GlassSurface>
        </form>
      </main>

      {isHiddenDock && (
        <button
          type="button"
          className="chat-fab"
          onClick={onToggle}
          aria-label={t.dock.open}
          title={t.dock.open}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {hasUnread && <span className="chat-fab__dot" aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
