import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { UI_COPY, type Locale } from './i18n';
import {
  parseAssistantMessage,
  sanitizeInlineHref,
  stripTrailingUrlPunctuation,
  toWebpMediaUrl,
  type ImageMeta,
  type RepoMeta,
  type VideoMeta,
} from './mediaParser';

const INLINE_TOKEN_RE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s<>()]+)/g;

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572a5',
  CSS: '#663399',
  HTML: '#e34c26',
  Go: '#00add8',
  Rust: '#dea584',
  Java: '#b07219',
  Swift: '#f05138',
  Kotlin: '#a97bff',
};

interface GitHubRepoMeta {
  description: string | null;
  language: string | null;
  stars: number;
}

function renderInline(text: string): ReactNode[] {
  return text.split(INLINE_TOKEN_RE).map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }

    const linkMatch = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (linkMatch) {
      const safeHref = sanitizeInlineHref(linkMatch[2]);
      if (!safeHref) return linkMatch[1];
      const isHttp = safeHref.startsWith('http://') || safeHref.startsWith('https://');
      return (
        <a
          key={idx}
          href={safeHref}
          target={isHttp ? '_blank' : undefined}
          rel={isHttp ? 'noreferrer noopener' : undefined}
        >
          {linkMatch[1]}
        </a>
      );
    }

    if (part.startsWith('http://') || part.startsWith('https://')) {
      const { url, trailing } = stripTrailingUrlPunctuation(part);
      const safeHref = sanitizeInlineHref(url);
      if (!safeHref) return part;
      return (
        <span key={idx}>
          <a href={safeHref} target="_blank" rel="noreferrer noopener">
            {url}
          </a>
          {trailing}
        </span>
      );
    }

    return part;
  });
}

function ExternalArrowIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17L17 7M17 7H9M17 7V15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MediaPicture({
  src,
  alt,
  className,
  loading = 'lazy',
  decoding = 'async',
  onError,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  onError?: () => void;
}) {
  const webpSrc = toWebpMediaUrl(src);
  const imgEl = (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      onError={onError}
    />
  );

  if (!webpSrc) return imgEl;
  return (
    <picture style={{ display: 'contents' }}>
      <source srcSet={webpSrc} type="image/webp" />
      {imgEl}
    </picture>
  );
}

export function ViewportVideo({
  src,
  poster,
  className = 'home-loop-video',
  active = true,
}: {
  src: string;
  poster?: string;
  className?: string;
  active?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inViewRef = useRef(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const syncPlayback = () => {
      if (inViewRef.current && active) {
        if (el.preload === 'none') el.preload = 'metadata';
        void el.play().catch(() => {});
      } else {
        el.pause();
      }
    };

    if (!('IntersectionObserver' in window)) {
      inViewRef.current = true;
      syncPlayback();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        syncPlayback();
      },
      { rootMargin: '200px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [src, active]);

  return (
    <video
      ref={videoRef}
      className={className}
      src={src}
      poster={poster}
      loop
      muted
      playsInline
      preload="none"
    />
  );
}

export function ViewportYoutubePreview({
  embedUrl,
  posterUrl,
  title,
  className = 'home-loop-iframe',
}: {
  embedUrl: string;
  posterUrl?: string;
  title: string;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [embedUrl]);

  return (
    <div ref={hostRef} className={className}>
      {inView ? (
        <iframe
          className={className}
          src={embedUrl}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
        />
      ) : (
        posterUrl && (
          <img
            className="video-poster"
            src={posterUrl}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )
      )}
    </div>
  );
}

export function ChatImage({ item, lang }: { item: ImageMeta; lang: Locale }) {
  const [failed, setFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const copy = UI_COPY[lang].media;

  const openLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      setLightboxOpen(true);
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
  };

  if (failed) {
    return (
      <figure className="msg-media msg-media-image msg-media-image--fallback">
        <div className="msg-image-error">
          <span>{copy.imageUnavailable}</span>
          {item.alt && <span className="msg-image-error-alt">{item.alt}</span>}
        </div>
      </figure>
    );
  }

  return (
    <>
      <figure className="msg-media msg-media-image">
        <button
          type="button"
          className="msg-image-frame"
          onClick={openLightbox}
          aria-label={item.alt ? `${copy.expandAriaPrefix}: ${item.alt}` : copy.expandImageAria}
        >
          <MediaPicture
            src={item.src}
            alt={item.alt || copy.projectPreviewAlt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
          <span className="msg-image-zoom" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {copy.expand}
          </span>
        </button>
        {item.alt && <figcaption className="msg-image-caption">{item.alt}</figcaption>}
      </figure>

      <dialog
        ref={dialogRef}
        className="media-lightbox"
        aria-label={item.alt || copy.previewTitle}
        onClose={() => setLightboxOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <div className="media-lightbox__panel">
          <div className="media-lightbox__bar">
            <span className="media-lightbox__title">{item.alt || copy.previewTitle}</span>
            <div className="media-lightbox__actions">
              <a
                href={item.src}
                target="_blank"
                rel="noreferrer noopener"
                className="media-ext-link"
              >
                {copy.openOriginal}
                <ExternalArrowIcon />
              </a>
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={closeLightbox}
                aria-label={copy.closePreviewAria}
              >
                {copy.close}
              </button>
            </div>
          </div>
          <div className="media-lightbox__stage">
            {lightboxOpen && (
              <MediaPicture
                src={item.src}
                alt={item.alt || copy.projectPreviewAlt}
                loading="eager"
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

export type CarouselItem = ImageMeta | VideoMeta;

function buildLoopEmbedUrl(embedUrl: string): string {
  const idMatch = /\/embed\/([\w-]+)/.exec(embedUrl);
  const id = idMatch?.[1];
  return id
    ? `${embedUrl}&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&modestbranding=1`
    : `${embedUrl}&mute=1&controls=0&playsinline=1`;
}

export function ImageCarousel({
  items,
  lang,
  autoplayVideos = false,
}: {
  items: CarouselItem[];
  lang: Locale;
  autoplayVideos?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedMap, setFailedMap] = useState<Record<number, boolean>>({});
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const slideDirRef = useRef<1 | -1>(1);
  const wasLightboxOpenRef = useRef(false);
  const copy = UI_COPY[lang].media;

  const activeItem = items[activeIndex] ?? items[0];
  const activeTitle =
    activeItem.kind === 'image'
      ? activeItem.alt || copy.previewTitle
      : activeItem.label || copy.previewTitle;
  const activeUrl = activeItem.kind === 'image' ? activeItem.src : activeItem.url;

  const scrollToIndex = (nextIdx: number) => {
    const track = trackRef.current;
    const clamped = Math.max(0, Math.min(items.length - 1, nextIdx));
    if (clamped !== activeIndex) {
      slideDirRef.current = clamped > activeIndex ? 1 : -1;
    }
    setActiveIndex(clamped);
    if (track) {
      track.scrollTo({ left: clamped * track.clientWidth, behavior: 'smooth' });
    }
  };

  useGSAP(
    () => {
      const wasOpen = wasLightboxOpenRef.current;
      wasLightboxOpenRef.current = lightboxOpen;
      if (!lightboxOpen || !dialogRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!wasOpen) {
          gsap.fromTo(
            '.media-lightbox__panel',
            { scale: 0.96, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.18,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
          );
          return;
        }
        gsap.fromTo(
          '.media-lightbox__slide',
          { x: slideDirRef.current * 44, autoAlpha: 0, scale: 0.985 },
          {
            x: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.22,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
          },
        );
      });
    },
    { dependencies: [activeIndex, lightboxOpen], scope: dialogRef },
  );

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  const openLightbox = (idx = activeIndex) => {
    if (items[idx]?.kind === 'image' && failedMap[idx]) return;
    setActiveIndex(idx);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      setLightboxOpen(true);
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <figure className="msg-media msg-carousel" aria-label={copy.carouselAria}>
        <div className="msg-carousel__viewport">
          <div ref={trackRef} className="msg-carousel__track" onScroll={handleScroll}>
            {items.map((item, idx) => (
              <div
                key={`${item.kind === 'image' ? item.src : item.url}-${idx}`}
                className="msg-carousel__slide"
              >
                {item.kind === 'video' ? (
                  <button
                    type="button"
                    className={`video-stage msg-carousel__video-slide ${autoplayVideos || (item.posterUrl && !failedMap[idx]) ? '' : 'video-stage--studio'}`}
                    onClick={() => openLightbox(idx)}
                    aria-label={`${copy.playVideoPrefix}: ${item.label}`}
                  >
                    {autoplayVideos && item.provider === 'file' ? (
                      <ViewportVideo
                        className="video-poster"
                        src={item.url}
                        poster={item.posterUrl}
                        active={idx === activeIndex}
                      />
                    ) : autoplayVideos && item.provider === 'youtube' && item.embedUrl ? (
                      <ViewportYoutubePreview
                        className="video-poster home-loop-iframe"
                        embedUrl={buildLoopEmbedUrl(item.embedUrl)}
                        posterUrl={item.posterUrl}
                        title={item.label}
                      />
                    ) : (
                      <>
                        {item.posterUrl && !failedMap[idx] && (
                          <MediaPicture
                            className="video-poster"
                            src={item.posterUrl}
                            alt={item.label}
                            loading="lazy"
                            decoding="async"
                            onError={() => setFailedMap((prev) => ({ ...prev, [idx]: true }))}
                          />
                        )}
                        <span className="video-scrim" aria-hidden="true" />
                        <span className="video-play-btn" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8.5 5.6v12.8c0 .8.9 1.3 1.6.9l10.2-6.4c.7-.4.7-1.4 0-1.8L10.1 4.7c-.7-.4-1.6.1-1.6.9z" />
                          </svg>
                        </span>
                      </>
                    )}
                    <span className="video-provider-pill">{item.hostLabel}</span>
                  </button>
                ) : failedMap[idx] ? (
                  <div className="msg-image-error">
                    <span>{copy.imageUnavailable}</span>
                    {item.alt && <span className="msg-image-error-alt">{item.alt}</span>}
                  </div>
                ) : (
                  <button
                    type="button"
                    className="msg-image-frame msg-carousel__frame"
                    onClick={() => openLightbox(idx)}
                    aria-label={item.alt ? `${copy.expandAriaPrefix}: ${item.alt}` : copy.expandImageAria}
                  >
                    <MediaPicture
                      src={item.src}
                      alt={item.alt || copy.projectPreviewAlt}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      onError={() => setFailedMap((prev) => ({ ...prev, [idx]: true }))}
                    />
                    <span className="msg-image-zoom" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {copy.expand}
                    </span>
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            className="msg-carousel__nav msg-carousel__nav--prev"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label={copy.prevImage}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="msg-carousel__nav msg-carousel__nav--next"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === items.length - 1}
            aria-label={copy.nextImage}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 18l6-6-6-6"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <span className="msg-carousel__counter" aria-hidden="true">
            {activeIndex + 1} / {items.length}
          </span>
        </div>

        <figcaption key={activeIndex} className="msg-carousel__caption">
          {activeItem.kind === 'image'
            ? activeItem.alt || copy.projectPreviewAlt
            : activeItem.label || copy.watchVideoDemo}
        </figcaption>

        <div className="msg-carousel__dots" role="tablist" aria-label={copy.carouselAria}>
          {items.map((item, idx) => (
            <button
              key={`dot-${idx}`}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={
                (item.kind === 'image' ? item.alt : item.label) ||
                `${copy.projectPreviewAlt} ${idx + 1}`
              }
              className={`msg-carousel__dot ${idx === activeIndex ? 'msg-carousel__dot--active' : ''}`}
              onClick={() => scrollToIndex(idx)}
            />
          ))}
        </div>
      </figure>

      <dialog
        ref={dialogRef}
        className="media-lightbox"
        aria-label={activeTitle}
        onClose={() => setLightboxOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            scrollToIndex(activeIndex - 1);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            scrollToIndex(activeIndex + 1);
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <div className="media-lightbox__panel">
          <div className="media-lightbox__bar">
            <span className="media-lightbox__title">
              {items.length > 1 ? `${activeIndex + 1}/${items.length} · ` : ''}
              {activeTitle}
            </span>
            <div className="media-lightbox__actions">
              <a
                href={activeUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="media-ext-link"
              >
                {copy.openOriginal}
                <ExternalArrowIcon />
              </a>
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={closeLightbox}
                aria-label={copy.closePreviewAria}
              >
                {copy.close}
              </button>
            </div>
          </div>
          <div className="media-lightbox__stage">
            <div key={activeIndex} className="media-lightbox__slide">
              {lightboxOpen && activeItem.kind === 'video' ? (
                <div className="media-lightbox__video">
                  {activeItem.provider === 'file' ? (
                    <video
                      className="video-player"
                      src={activeItem.url}
                      controls
                      autoPlay
                      playsInline
                    />
                  ) : (
                    <iframe
                      className="video-player"
                      src={activeItem.embedUrl}
                      title={activeItem.label}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  )}
                </div>
              ) : (
                lightboxOpen && activeItem.kind === 'image' && (
                  <MediaPicture
                    src={activeItem.src}
                    alt={activeItem.alt || copy.projectPreviewAlt}
                    loading="eager"
                  />
                )
              )}
            </div>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  className="msg-carousel__nav msg-carousel__nav--prev lightbox-nav"
                  onClick={() => scrollToIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label={copy.prevImage}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M15 18l-6-6 6-6"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  className="msg-carousel__nav msg-carousel__nav--next lightbox-nav"
                  onClick={() => scrollToIndex(activeIndex + 1)}
                  disabled={activeIndex === items.length - 1}
                  aria-label={copy.nextImage}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M9 18l6-6-6-6"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </>
            )}
          </div>
          {items.length > 1 && (
            <div className="msg-carousel__dots" role="tablist" aria-label={copy.carouselAria}>
              {items.map((item, idx) => (
                <button
                  key={`lb-dot-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={
                    (item.kind === 'image' ? item.alt : item.label) ||
                    `${copy.projectPreviewAlt} ${idx + 1}`
                  }
                  className={`msg-carousel__dot ${idx === activeIndex ? 'msg-carousel__dot--active' : ''}`}
                  onClick={() => scrollToIndex(idx)}
                />
              ))}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}

export function VideoCard({
  item,
  lang,
  expandOnClick = false,
  autoplayPreview = false,
}: {
  item: VideoMeta;
  lang: Locale;
  expandOnClick?: boolean;
  autoplayPreview?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const copy = UI_COPY[lang].media;

  const showPoster = Boolean(item.posterUrl) && !posterFailed;

  const openLightbox = () => {
    setPlaying(false);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      setLightboxOpen(true);
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <div className="msg-media msg-media-video">
        {playing && !expandOnClick ? (
          <div className="video-stage video-stage--active">
            {item.provider === 'file' ? (
              <video className="video-player" src={item.url} controls autoPlay playsInline />
            ) : (
              <iframe
                className="video-player"
                src={item.embedUrl}
                title={item.label}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )}
          </div>
        ) : (
          <button
            type="button"
            className={`video-stage ${autoplayPreview || showPoster ? '' : 'video-stage--studio'}`}
            onClick={expandOnClick ? openLightbox : () => setPlaying(true)}
            aria-label={
              expandOnClick
                ? `${copy.expandAriaPrefix}: ${item.label}`
                : `${copy.playVideoPrefix}: ${item.label}`
            }
          >
            {autoplayPreview && item.provider === 'file' ? (
              <ViewportVideo
                className="video-poster"
                src={item.url}
                poster={item.posterUrl}
              />
            ) : autoplayPreview && item.provider === 'youtube' && item.embedUrl ? (
              <ViewportYoutubePreview
                className="video-poster home-loop-iframe"
                embedUrl={buildLoopEmbedUrl(item.embedUrl)}
                posterUrl={item.posterUrl}
                title={item.label}
              />
            ) : (
              <>
                {showPoster && (
                  <MediaPicture
                    className="video-poster"
                    src={item.posterUrl!}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() => setPosterFailed(true)}
                  />
                )}
                <span className="video-scrim" aria-hidden="true" />
                <span className="video-play-btn" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8.5 5.6v12.8c0 .8.9 1.3 1.6.9l10.2-6.4c.7-.4.7-1.4 0-1.8L10.1 4.7c-.7-.4-1.6.1-1.6.9z" />
                  </svg>
                </span>
              </>
            )}
            <span className="video-provider-pill">{item.hostLabel}</span>
          </button>
        )}

        <div className="video-meta-bar">
          <span className="video-title">{item.label}</span>
          <div className="media-lightbox__actions">
            <button
              type="button"
              className="media-ext-link"
              onClick={openLightbox}
              aria-label={`${copy.expandAriaPrefix}: ${item.label}`}
            >
              {copy.expand}
            </button>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer noopener"
              className="media-ext-link"
            >
              {copy.open}
              <ExternalArrowIcon />
            </a>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="media-lightbox"
        aria-label={item.label || copy.previewTitle}
        onClose={() => setLightboxOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <div className="media-lightbox__panel">
          <div className="media-lightbox__bar">
            <span className="media-lightbox__title">{item.label || copy.previewTitle}</span>
            <div className="media-lightbox__actions">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer noopener"
                className="media-ext-link"
              >
                {copy.openOriginal}
                <ExternalArrowIcon />
              </a>
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={closeLightbox}
                aria-label={copy.closePreviewAria}
              >
                {copy.close}
              </button>
            </div>
          </div>
          <div className="media-lightbox__stage">
            {lightboxOpen && (
              <div className="media-lightbox__video">
                {item.provider === 'file' ? (
                  <video className="video-player" src={item.url} controls autoPlay playsInline />
                ) : (
                  <iframe
                    className="video-player"
                    src={item.embedUrl}
                    title={item.label}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

function RepoProviderIcon({ provider }: { provider: RepoMeta['provider'] }) {
  if (provider === 'github') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 3v12M18 9a3 3 0 100-6 3 3 0 000 6zM6 21a3 3 0 100-6 3 3 0 000 6zM18 9a9 9 0 01-9 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RepoCard({ item, lang }: { item: RepoMeta; lang: Locale }) {
  const [ghMeta, setGhMeta] = useState<GitHubRepoMeta | null>(null);
  const copy = UI_COPY[lang].media;

  useEffect(() => {
    if (item.provider !== 'github' || item.owner.endsWith('-esempio')) return;

    const cacheKey = `gh-repo-meta:${item.owner.toLowerCase()}/${item.repo.toLowerCase()}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached === 'none') return;
      if (cached) {
        setGhMeta(JSON.parse(cached) as GitHubRepoMeta);
        return;
      }
    } catch {
      // sessionStorage unavailable
    }

    const controller = new AbortController();
    fetch(
      `https://api.github.com/repos/${encodeURIComponent(item.owner)}/${encodeURIComponent(item.repo)}`,
      { signal: controller.signal },
    )
      .then((res) => {
        if (res.status === 404) {
          try {
            sessionStorage.setItem(cacheKey, 'none');
          } catch {
            // ignore storage errors
          }
          return null;
        }
        if (!res.ok) return null;
        return res.json();
      })
      .then((data: { description?: string | null; language?: string | null; stargazers_count?: number } | null) => {
        if (!data) return;
        const meta: GitHubRepoMeta = {
          description: data.description ?? null,
          language: data.language ?? null,
          stars: typeof data.stargazers_count === 'number' ? data.stargazers_count : 0,
        };
        setGhMeta(meta);
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify(meta));
        } catch {
          // ignore storage errors
        }
      })
      .catch(() => {
        // Silent fallback when offline or rate-limited
      });

    return () => controller.abort();
  }, [item.provider, item.owner, item.repo]);

  const description = ghMeta?.description || item.label;
  const providerLabel =
    item.provider === 'github' ? 'GitHub' : item.provider === 'gitlab' ? 'GitLab' : 'Bitbucket';

  return (
    <a href={item.url} target="_blank" rel="noreferrer noopener" className="msg-media msg-media-repo">
      <span className="repo-icon-wrap">
        <RepoProviderIcon provider={item.provider} />
      </span>

      <span className="repo-body">
        <span className="repo-header">
          <span className="repo-slug">
            <span className="repo-owner">{item.owner}/</span>
            <strong className="repo-name">{item.repo}</strong>
          </span>
          {item.subpath && <span className="repo-subpath">{item.subpath}</span>}
        </span>

        {description && <span className="repo-desc">{description}</span>}

        <span className="repo-meta">
          {ghMeta?.language && (
            <span className="repo-stat">
              <span
                className="repo-lang-dot"
                style={{ backgroundColor: LANG_COLORS[ghMeta.language] ?? 'var(--teal)' }}
                aria-hidden="true"
              />
              {ghMeta.language}
            </span>
          )}
          {ghMeta && ghMeta.stars > 0 && <span className="repo-stat">★ {ghMeta.stars}</span>}
          <span className="repo-provider-text">
            {copy.sourceCodePrefix} · {providerLabel}
          </span>
        </span>
      </span>

      <span className="repo-arrow" aria-hidden="true">
        <ExternalArrowIcon />
      </span>
    </a>
  );
}

export function formatMessage(text: string, lang: Locale = 'en'): ReactNode {
  const { blocks, trailingMedia } = parseAssistantMessage(text, lang);

  const renderedBlocks: ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];

    if (block.type === 'media' && block.item.kind === 'image') {
      const imageGroup: ImageMeta[] = [block.item];
      while (i + 1 < blocks.length) {
        const next = blocks[i + 1];
        if (next.type === 'media' && next.item.kind === 'image') {
          imageGroup.push(next.item);
          i += 1;
        } else {
          break;
        }
      }

      if (imageGroup.length >= 2) {
        renderedBlocks.push(<ImageCarousel key={`carousel-${i}`} items={imageGroup} lang={lang} />);
      } else {
        renderedBlocks.push(<ChatImage key={`img-${i}`} item={imageGroup[0]} lang={lang} />);
      }
      continue;
    }

    if (block.type === 'flow') {
      renderedBlocks.push(
        <div key={i} className="msg-flow" role="img" aria-label={block.steps.join(' to ')}>
          {block.steps.map((step, stepIdx) => (
            <span key={stepIdx} className="msg-flow__group">
              <span className="msg-flow__node">{step}</span>
              {stepIdx < block.steps.length - 1 && (
                <span className="msg-flow__arrow" aria-hidden="true">→</span>
              )}
            </span>
          ))}
        </div>,
      );
      continue;
    }

    if (block.type === 'metrics') {
      renderedBlocks.push(
        <div key={i} className="msg-metrics">
          {block.items.map((metric, mIdx) => (
            <div key={mIdx} className="msg-metric-card">
              <span className="msg-metric-card__value">{metric.value}</span>
              {metric.label && <span className="msg-metric-card__label">{metric.label}</span>}
            </div>
          ))}
        </div>,
      );
      continue;
    }

    if (block.type === 'list') {
      renderedBlocks.push(
        <ul key={i} className="msg-list">
          {block.items.map((item, lineIdx) => (
            <li key={lineIdx}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (block.type === 'media') {
      if (block.item.kind === 'video') {
        renderedBlocks.push(<VideoCard key={i} item={block.item} lang={lang} />);
      } else if (block.item.kind === 'repo') {
        renderedBlocks.push(<RepoCard key={i} item={block.item} lang={lang} />);
      }
      continue;
    }

    renderedBlocks.push(
      <p key={i} className="msg-paragraph">
        {block.lines.map((line, lineIdx) => (
          <span key={lineIdx}>
            {lineIdx > 0 && <br />}
            {renderInline(line)}
          </span>
        ))}
      </p>,
    );
  }

  return (
    <>
      {renderedBlocks}

      {trailingMedia.length > 0 && (
        <div className="msg-media-deck">
          {trailingMedia.map((item, idx) =>
            item.kind === 'video' ? (
              <VideoCard key={`t-v-${idx}`} item={item} lang={lang} />
            ) : (
              <RepoCard key={`t-r-${idx}`} item={item} lang={lang} />
            ),
          )}
        </div>
      )}
    </>
  );
}
