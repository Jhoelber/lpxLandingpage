import { useEffect, useLayoutEffect, useRef, useState } from "react";

const navLinks = [
  ["Solução", "#solucao"],
  ["Projetos reais", "#projetos"],
  ["Como funciona", "#como-funciona"],
  ["Recursos", "#recursos"],
  ["Hardware", "#hardware"],
] as const;

const contactHref =
  "https://wa.me/5543996619529?text=Ol%C3%A1%2C%20gostaria%20de%20conhecer%20a%20solu%C3%A7%C3%A3o%20de%20totens%20da%20LPX.";

const heroStartTime = 0.08;
const mobileBreakpoint = 768;
const heroVideoSources = {
  mobile: {
    webm: "/assets/hero-scroll-mobile-keyframes.webm",
    mp4: "/assets/hero-scroll-mobile-keyframes.mp4",
    poster: "/assets/hero-poster-mobile.webp",
  },
  desktop: {
    webm: "/assets/hero-scroll-desktop-composite.webm",
    mp4: "/assets/hero-scroll-desktop-composite.mp4",
    poster: "/assets/hero-poster-wide.webp",
  },
} as const;
const mobileHeroScrollTravelPx = 1100;
const mobileAnimationEndProgress = 0.86;
const mobileSeekFrameRate = 12;
const desktopSeekFrameRate = 24;
const reloadScrollStorageKey = "lpx:reload-scroll-y";
const mobileStartResetProgress = 0.025;

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const decoderPrimedRef = useRef(false);
  const [heroVideoVariant, setHeroVideoVariant] = useState<keyof typeof heroVideoSources>(() =>
    typeof window !== "undefined" &&
    window.matchMedia(`(max-width: ${mobileBreakpoint - 1}px)`).matches
      ? "mobile"
      : "desktop",
  );
  const heroVideo = heroVideoSources[heroVideoVariant];
  const [ready, setReady] = useState(false);
  const [seekingStartFrame, setSeekingStartFrame] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const mobileMedia = window.matchMedia(`(max-width: ${mobileBreakpoint - 1}px)`);

    const updateVideoSource = () => {
      const nextVariant = mobileMedia.matches ? "mobile" : "desktop";
      if (nextVariant === heroVideoVariant) return;

      decoderPrimedRef.current = false;
      setReady(false);
      setSeekingStartFrame(false);
      setHeroVideoVariant(nextVariant);
    };

    mobileMedia.addEventListener("change", updateVideoSource);
    return () => mobileMedia.removeEventListener("change", updateVideoSource);
  }, [heroVideoVariant]);

  useLayoutEffect(() => {
    const storeScrollPosition = () => {
      try {
        window.sessionStorage.setItem(reloadScrollStorageKey, String(window.scrollY));
      } catch {
        // The scroll fix remains optional when browser storage is unavailable.
      }
    };

    window.addEventListener("pagehide", storeScrollPosition);

    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isMobile = window.matchMedia(`(max-width: ${mobileBreakpoint - 1}px)`).matches;
    const hasNonHeroHash = window.location.hash && window.location.hash !== "#inicio";

    if (!isMobile || navigation?.type !== "reload" || hasNonHeroHash) {
      return () => window.removeEventListener("pagehide", storeScrollPosition);
    }

    const heroExtent = window.innerHeight + mobileHeroScrollTravelPx;
    let reloadScrollY = window.scrollY;

    try {
      const storedValue = window.sessionStorage.getItem(reloadScrollStorageKey);
      if (storedValue !== null) {
        const storedScrollY = Number(storedValue);
        if (Number.isFinite(storedScrollY)) reloadScrollY = storedScrollY;
      }
    } catch {
      // Fall back to the browser-restored position.
    }

    if (reloadScrollY <= 0 || reloadScrollY >= heroExtent) {
      return () => window.removeEventListener("pagehide", storeScrollPosition);
    }

    const previousScrollRestoration = window.history.scrollRestoration;
    let firstFrame: number | null = null;
    let secondFrame: number | null = null;
    let restorationTimer: number | null = null;

    const resetIfRestoredInsideHero = () => {
      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      root.style.scrollBehavior = previousScrollBehavior;
    };

    window.history.scrollRestoration = "manual";
    resetIfRestoredInsideHero();
    firstFrame = window.requestAnimationFrame(() => {
      resetIfRestoredInsideHero();
      secondFrame = window.requestAnimationFrame(resetIfRestoredInsideHero);
    });
    window.addEventListener("pageshow", resetIfRestoredInsideHero);
    restorationTimer = window.setTimeout(() => {
      window.history.scrollRestoration = previousScrollRestoration;
      restorationTimer = null;
    }, 250);

    return () => {
      if (firstFrame !== null) window.cancelAnimationFrame(firstFrame);
      if (secondFrame !== null) window.cancelAnimationFrame(secondFrame);
      if (restorationTimer !== null) window.clearTimeout(restorationTimer);
      window.removeEventListener("pageshow", resetIfRestoredInsideHero);
      window.removeEventListener("pagehide", storeScrollPosition);
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    let priming = false;
    let primeFrame: number | null = null;
    let primeFallback: number | null = null;

    const primeDecoderFromTouch = () => {
      if (
        decoderPrimedRef.current ||
        priming ||
        video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA
      ) {
        return;
      }

      priming = true;
      const playAttempt = video.play();

      void playAttempt
        .then(() => {
          const finishPriming = () => {
            if (cancelled || !priming) return;
            if (primeFrame !== null && typeof video.cancelVideoFrameCallback === "function") {
              video.cancelVideoFrameCallback(primeFrame);
            }
            if (primeFallback !== null) window.clearTimeout(primeFallback);
            primeFallback = null;
            primeFrame = null;
            priming = false;
            decoderPrimedRef.current = true;
            video.pause();
            setReady(true);
          };

          if (typeof video.requestVideoFrameCallback === "function") {
            primeFrame = video.requestVideoFrameCallback(finishPriming);
            primeFallback = window.setTimeout(finishPriming, 600);
          } else {
            window.requestAnimationFrame(finishPriming);
          }
        })
        .catch(() => {
          priming = false;
          // Safari can reject autoplay; the next trusted touch retries it.
        });
    };

    video.addEventListener("canplay", primeDecoderFromTouch);
    window.addEventListener("touchstart", primeDecoderFromTouch, { passive: true });
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) primeDecoderFromTouch();

    return () => {
      cancelled = true;
      video.removeEventListener("canplay", primeDecoderFromTouch);
      window.removeEventListener("touchstart", primeDecoderFromTouch);
      if (primeFallback !== null) window.clearTimeout(primeFallback);
      if (primeFrame !== null && typeof video.cancelVideoFrameCallback === "function") {
        video.cancelVideoFrameCallback(primeFrame);
      }
    };
  }, [heroVideoVariant]);

  useEffect(() => {
    if (!ready) return;

    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    const activeVideo = video;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;
    let pendingTime: number | null = null;
    let seekInProgress = false;
    let hasLeftStart = false;
    let activeSeekTime: number | null = null;
    let lastSeekAt = Number.NEGATIVE_INFINITY;
    let forceNextSync = false;
    let presentedFrameCallback: number | null = null;
    let presentedFrameFallback: number | null = null;

    function clearPresentedFrameWait() {
      if (
        presentedFrameCallback !== null &&
        typeof activeVideo.cancelVideoFrameCallback === "function"
      ) {
        activeVideo.cancelVideoFrameCallback(presentedFrameCallback);
      }
      if (presentedFrameFallback !== null) window.clearTimeout(presentedFrameFallback);
      presentedFrameCallback = null;
      presentedFrameFallback = null;
    }

    function completeSeek() {
      if (!seekInProgress) return;
      clearPresentedFrameWait();
      seekInProgress = false;
      const completedTime = activeSeekTime;
      activeSeekTime = null;
      if (completedTime !== null && completedTime <= heroStartTime + 0.02) {
        setSeekingStartFrame(false);
      }
      applyPendingSeek();
    }

    function applyPendingSeek() {
      if (pendingTime === null || seekInProgress) return;

      const targetTime = pendingTime;
      pendingTime = null;

      const isMobile = window.innerWidth < mobileBreakpoint;
      const seekFrameRate = isMobile ? mobileSeekFrameRate : desktopSeekFrameRate;
      const minimumSeekDifference = 0.75 / seekFrameRate;

      if (Math.abs(activeVideo.currentTime - targetTime) <= minimumSeekDifference) {
        if (targetTime <= heroStartTime + 0.02) setSeekingStartFrame(false);
        return;
      }

      seekInProgress = true;
      activeSeekTime = targetTime;

      if (typeof activeVideo.requestVideoFrameCallback === "function") {
        presentedFrameCallback = activeVideo.requestVideoFrameCallback(() => {
          presentedFrameCallback = null;
          completeSeek();
        });
        presentedFrameFallback = window.setTimeout(completeSeek, 600);
      }

      const seekableVideo = activeVideo as HTMLVideoElement & {
        fastSeek?: (time: number) => void;
      };

      if (typeof seekableVideo.fastSeek === "function") seekableVideo.fastSeek(targetTime);
      else seekableVideo.currentTime = targetTime;
    }

    const queueSeek = (targetTime: number) => {
      pendingTime = targetTime;
      applyPendingSeek();
    };

    const handleSeeked = () => {
      if (typeof video.requestVideoFrameCallback !== "function") completeSeek();
    };

    const seekMobileVideoToStart = () => {
      setSeekingStartFrame(true);
      queueSeek(heroStartTime);
    };

    const updateSectionHeight = () => {
      const isMobile = window.innerWidth < mobileBreakpoint;
      section.style.minHeight = reducedMotion.matches
        ? "100dvh"
        : isMobile
          ? `calc(100dvh + ${mobileHeroScrollTravelPx}px)`
          : "194dvh";
    };

    const syncVideo = (timestamp: number) => {
      frame = null;
      if (reducedMotion.matches) {
        queueSeek(heroStartTime);
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      const isMobile = window.innerWidth < mobileBreakpoint;
      const animationProgress = isMobile
        ? Math.min(progress / mobileAnimationEndProgress, 1)
        : progress;
      const usableDuration = Math.max(0, video.duration - heroStartTime - 0.04);
      const seekFrameRate = isMobile ? mobileSeekFrameRate : desktopSeekFrameRate;
      const rawTargetTime = heroStartTime + animationProgress * usableDuration;
      const targetTime = Math.round(rawTargetTime * seekFrameRate) / seekFrameRate;
      const seekIntervalMs = 1000 / seekFrameRate;

      const forceSync = forceNextSync;
      forceNextSync = false;

      if (
        !forceSync &&
        progress > mobileStartResetProgress &&
        timestamp - lastSeekAt < seekIntervalMs
      ) {
        return;
      }

      lastSeekAt = timestamp;

      if (isMobile && progress <= mobileStartResetProgress) {
        if (hasLeftStart) {
          hasLeftStart = false;
          seekMobileVideoToStart();
          return;
        }

        queueSeek(heroStartTime);
        return;
      }

      if (progress > mobileStartResetProgress) hasLeftStart = true;
      queueSeek(targetTime);
    };

    const requestSync = () => {
      if (frame === null) frame = window.requestAnimationFrame(syncVideo);
    };

    const requestForcedSync = () => {
      forceNextSync = true;
      requestSync();
    };

    const handleResize = () => {
      updateSectionHeight();
      requestForcedSync();
    };

    video.muted = true;
    video.pause();
    video.addEventListener("seeked", handleSeeked);
    updateSectionHeight();
    requestSync();

    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("scrollend", requestForcedSync, { passive: true });
    window.addEventListener("touchend", requestForcedSync, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    reducedMotion.addEventListener("change", handleResize);
    window.visualViewport?.addEventListener("resize", handleResize, { passive: true });
    window.visualViewport?.addEventListener("scroll", requestSync, { passive: true });

    return () => {
      video.removeEventListener("seeked", handleSeeked);
      window.removeEventListener("scroll", requestSync);
      window.removeEventListener("scrollend", requestForcedSync);
      window.removeEventListener("touchend", requestForcedSync);
      window.removeEventListener("resize", handleResize);
      reducedMotion.removeEventListener("change", handleResize);
      window.visualViewport?.removeEventListener("resize", handleResize);
      window.visualViewport?.removeEventListener("scroll", requestSync);
      clearPresentedFrameWait();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [ready]);

  return (
    <section ref={sectionRef} className="scroll-hero relative bg-lpx-950 text-white">
      <div className="hero-sticky sticky top-0 grid min-h-dvh overflow-hidden px-5 pb-10 pt-24 sm:px-8 md:px-12 md:pb-14 lg:px-16">
        <video
          key={heroVideoVariant}
          ref={videoRef}
          className={`hero-video absolute inset-0 h-full w-full object-cover object-center ${ready && !seekingStartFrame ? "opacity-100" : "opacity-0"}`}
          poster={heroVideo.poster}
          muted
          autoPlay
          playsInline
          preload="auto"
          aria-hidden="true"
          onLoadedMetadata={(event) => {
            const video = event.currentTarget;
            video.currentTime = Math.min(heroStartTime, Math.max(0, video.duration - 0.04));
          }}
          onSeeked={(event) => {
            if (typeof event.currentTarget.requestVideoFrameCallback !== "function") {
              setReady(true);
            }
          }}
        >
          <source src={heroVideo.webm} type="video/webm; codecs=vp9" />
          <source src={heroVideo.mp4} type="video/mp4" />
        </video>
        <div className="hero-overlay absolute inset-0" />

        <header className="absolute inset-x-0 top-0 z-30 border-b border-white/12 bg-lpx-950/85 md:bg-lpx-950/60 md:backdrop-blur-xl">
          <div className="mx-auto flex min-h-18 max-w-[1540px] items-center justify-between gap-4 px-5 py-3 sm:px-8 md:px-12 lg:px-16">
            <a href="#inicio" className="flex min-w-0 items-center gap-3 font-extrabold">
              <span className="grid h-10 w-12 shrink-0 place-items-center rounded-lg bg-lpx-600 text-sm font-black text-white">
                LPX
              </span>
              <span className="hidden truncate sm:inline">Desenvolvimento e Inovação</span>
            </a>

            <nav className="hidden items-center gap-1 text-sm text-white/78 xl:flex" aria-label="Navegação principal">
              {navLinks.map(([label, href]) => (
                <a key={href} className="px-3 py-3 transition hover:text-white" href={href}>
                  {label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                className="min-h-11 border border-white/22 px-4 text-sm font-extrabold text-white xl:hidden"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((current) => !current)}
              >
                {menuOpen ? "Fechar" : "Menu"}
              </button>
              <a
                className="hidden min-h-11 items-center bg-white px-5 text-sm font-extrabold text-lpx-950 sm:inline-flex"
                href={contactHref}
                target="_blank"
                rel="noreferrer"
              >
                Falar pelo WhatsApp
              </a>
            </div>
          </div>

          {menuOpen && (
            <nav
              id="mobile-menu"
              className="border-t border-white/12 bg-lpx-950 px-5 pb-5 pt-2 sm:px-8 xl:hidden"
              aria-label="Navegação mobile"
            >
              {navLinks.map(([label, href]) => (
                <a
                  key={href}
                  className="block border-b border-white/12 py-4 text-lg font-extrabold"
                  href={href}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
              <a
                className="mt-5 flex min-h-12 items-center justify-center bg-white px-5 font-extrabold text-lpx-950 sm:hidden"
                href={contactHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                Falar pelo WhatsApp
              </a>
            </nav>
          )}
        </header>

        <div id="inicio" className="relative z-10 mx-auto grid w-full max-w-[1540px] content-center pt-6">
          <h1 className="max-w-[10.5ch] text-[clamp(2.25rem,10.8vw,4.35rem)] font-black leading-[.9] tracking-[-0.045em] md:text-[clamp(4rem,7.2vw,7.6rem)] md:leading-[.86]">
            Autoatendimento inteligente para serviços públicos.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/78 sm:text-lg md:mt-7 md:max-w-2xl md:text-xl md:leading-8">
            Hardware, software personalizado e gestão remota para aproximar cidadãos dos serviços digitais.
          </p>
        </div>
      </div>
    </section>
  );
}
