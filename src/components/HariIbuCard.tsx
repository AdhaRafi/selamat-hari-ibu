"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent,
} from "react";
import { FloralBloomOverlay } from "./FloralBloomOverlay";
import {
  BLOOM_FLOWER_SPRITES,
  HARI_IBU_BG_MUSIC,
  HARI_IBU_DATE,
  HARI_IBU_LETTER,
  HARI_IBU_QUOTES,
  HERO_POLAROIDS,
  MEMORY_GRID_PHOTOS,
  resolveHariIbuAsset,
  type MomPhoto,
} from "@/lib/hari-ibu-data";
import {
  playBloomRevealSfx,
  playEnvelopeOpenSfx,
  playPageTurnSfx,
} from "@/lib/hari-ibu-sfx";

type Stage = "closed" | "blooming" | "revealing" | "opened";

const TOTAL_CARDS = 4;

const CARD_LABELS = [
  "Ucapan Selamat Hari Ibu",
  "Buket Mawar & Pesan Cinta",
  "Kenangan Indah Bersama",
  "Surat Untuk Ibu Tersayang",
];

function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

function EnvelopeSmallIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function VolumeOnIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function VolumeOffIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

function CloseXIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

/** Real Pinterest antique laurel gold wax seal with subtle embossed "IBU TERBAIK" stamp */
function WaxSealMedallion({
  assetBase = "",
  className = "h-40 w-40 sm:h-48 sm:w-48",
  compact = false,
}: {
  assetBase?: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      <img
        src={resolveHariIbuAsset("/hari-ibu/wax-seal.png", assetBase)}
        alt=""
        aria-hidden="true"
        className="h-full w-full object-contain drop-shadow-[0_12px_22px_rgba(32,3,4,0.58)]"
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center font-editorial font-bold uppercase tracking-[0.08em] text-[#432a08] [text-shadow:0_1px_0_rgba(255,235,175,0.55),0_-1px_0_rgba(68,42,8,0.28)] ${
          compact ? "text-[9px] leading-[1.06] sm:text-xs" : "text-sm leading-[1.12] sm:text-base"
        }`}
      >
        <span>IBU</span>
        <span>TERBAIK</span>
      </span>
    </span>
  );
}

function ScallopedCard({
  children,
  decorations,
  assetBase = "",
  className = "",
}: {
  children: ReactNode;
  decorations?: ReactNode;
  assetBase?: string;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto w-full max-w-[840px] ${className}`}>
      {/* Real Pinterest kraft heart washi tape holding the top center of the card */}
      <img
        src={resolveHariIbuAsset("/hari-ibu/kraft-tape.png", assetBase)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 left-1/2 z-30 h-7 w-28 -translate-x-1/2 -rotate-[1deg] object-contain drop-shadow-[0_3px_6px_rgba(56,30,14,0.24)] sm:-top-5 sm:h-10 sm:w-44"
      />

      {/* Overlapping Pinterest scrapbook stickers */}
      {decorations}

      {/* Scalloped vintage postage-stamp cream paper */}
      <div className="scalloped-card-shadow relative z-10">
        <div className="scalloped-card-surface relative px-4 py-7 min-[390px]:px-5 sm:px-10 sm:py-9">
          {children}
        </div>
      </div>
    </div>
  );
}

function PolaroidTile({
  photo,
  rotationClass,
  onSelect,
  assetBase = "",
  showCaption = true,
}: {
  photo: MomPhoto;
  rotationClass: string;
  onSelect: (photo: MomPhoto) => void;
  assetBase?: string;
  showCaption?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(photo)}
      aria-label={`Perbesar foto: ${photo.alt}`}
      className={`group block w-full bg-[#fdfbf7] text-left shadow-[0_10px_22px_rgba(45,12,12,0.28)] ring-1 ring-[#d9ccb4] transition-transform duration-300 ease-out hover:z-30 hover:scale-105 active:scale-[0.98] focus-visible:z-30 ${
        showCaption
          ? "p-2 pb-3.5 sm:p-2.5 sm:pb-5"
          : "p-1.5 pb-5 sm:p-2.5 sm:pb-7"
      } ${rotationClass}`}
    >
      <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#dfd4c2]">
        <img
          src={resolveHariIbuAsset(photo.src, assetBase)}
          alt={photo.alt}
          style={{ objectPosition: photo.objectPosition ?? "50% 28%" }}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      {showCaption && (
        <span className="mt-1.5 block truncate text-center font-editorial text-sm italic text-[#52382f] sm:text-base">
          {photo.caption}
        </span>
      )}
    </button>
  );
}

export function HariIbuCard({ assetBase = "" }: { assetBase?: string }) {
  const [stage, setStage] = useState<Stage>("closed");
  const [cardIndex, setCardIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<MomPhoto | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicActive, setMusicActive] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const lightboxCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedBeforeLightboxRef = useRef<HTMLElement | null>(null);

  const asset = useCallback(
    (p: string) => resolveHariIbuAsset(p, assetBase),
    [assetBase],
  );

  // Preload Pinterest watercolor bloom sprites while envelope is closed so eruption is instant
  useEffect(() => {
    for (const src of BLOOM_FLOWER_SPRITES) {
      const preload = new Image();
      preload.src = asset(src);
    }
  }, [asset]);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio: HTMLAudioElement, from: number, to: number, durationMs: number, onDone?: () => void) => {
      cancelFade();
      const start = performance.now();
      audio.volume = Math.max(0, Math.min(1, from));
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * progress));
        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(tick);
        } else {
          fadeRafRef.current = null;
          onDone?.();
        }
      };
      fadeRafRef.current = window.requestAnimationFrame(tick);
    },
    [cancelFade],
  );

  const startMusicFromGesture = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !soundEnabled) return;
    try {
      audio.currentTime = 0;
      audio.volume = 0;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            setMusicActive(true);
            fadeVolume(audio, 0.02, 0.72, 1600);
          })
          .catch(() => {
            setMusicActive(false);
          });
      } else {
        setMusicActive(true);
        fadeVolume(audio, 0.02, 0.72, 1600);
      }
    } catch {
      setMusicActive(false);
    }
  }, [fadeVolume, soundEnabled]);

  const toggleSound = useCallback(() => {
    const audio = audioRef.current;
    if (soundEnabled) {
      setSoundEnabled(false);
      if (audio && !audio.paused) {
        fadeVolume(audio, audio.volume, 0, 320, () => {
          audio.pause();
          setMusicActive(false);
        });
      } else {
        setMusicActive(false);
      }
    } else {
      setSoundEnabled(true);
      if (audio && stage !== "closed") {
        audio.volume = 0.02;
        const p = audio.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            setMusicActive(true);
            fadeVolume(audio, 0.02, 0.72, 700);
          }).catch(() => setMusicActive(false));
        }
      }
    }
  }, [fadeVolume, soundEnabled, stage]);

  const openEnvelope = useCallback(() => {
    if (stage !== "closed") return;
    if (soundEnabled) {
      playEnvelopeOpenSfx();
      startMusicFromGesture();
    }
    setCardIndex(0);
    setStage("blooming");
  }, [soundEnabled, stage, startMusicFromGesture]);

  const revealCards = useCallback(() => {
    if (stage !== "blooming") return;
    if (soundEnabled) {
      playBloomRevealSfx();
      // Retry music start if browser held back initial audio on first click
      const audio = audioRef.current;
      if (audio && audio.paused) {
        startMusicFromGesture();
      }
    }
    setStage("revealing");
    revealTimerRef.current = window.setTimeout(() => {
      setStage("opened");
    }, 860);
  }, [soundEnabled, stage, startMusicFromGesture]);

  const closeEnvelope = useCallback(() => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      fadeVolume(audio, audio.volume, 0, 420, () => {
        audio.pause();
        audio.currentTime = 0;
        setMusicActive(false);
      });
    } else {
      setMusicActive(false);
    }
    setSelectedPhoto(null);
    setCardIndex(0);
    setStage("closed");
  }, [fadeVolume]);

  const goToCard = useCallback(
    (nextIndex: number) => {
      setCardIndex((prev) => {
        if (prev !== nextIndex && soundEnabled) {
          playPageTurnSfx();
        }
        return nextIndex;
      });
    },
    [soundEnabled],
  );

  const goNext = useCallback(() => {
    setCardIndex((prev) => {
      if (prev >= TOTAL_CARDS - 1) return prev;
      if (soundEnabled) playPageTurnSfx();
      return prev + 1;
    });
  }, [soundEnabled]);

  const goPrev = useCallback(() => {
    setCardIndex((prev) => {
      if (prev <= 0) return prev;
      if (soundEnabled) playPageTurnSfx();
      return prev - 1;
    });
  }, [soundEnabled]);

  useEffect(() => {
    return () => {
      cancelFade();
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
      }
    };
  }, [cancelFade]);

  useEffect(() => {
    if (selectedPhoto) {
      lastFocusedBeforeLightboxRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      lightboxCloseBtnRef.current?.focus();
    } else if (lastFocusedBeforeLightboxRef.current) {
      lastFocusedBeforeLightboxRef.current.focus();
      lastFocusedBeforeLightboxRef.current = null;
    }
  }, [selectedPhoto]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedPhoto) {
        if (e.key === "Escape") {
          setSelectedPhoto(null);
        }
        return;
      }
      if (stage !== "opened") return;
      if (e.key === "ArrowRight") {
        goNext();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stage, goNext, goPrev, selectedPhoto]);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length !== 1 || selectedPhoto) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const isEnvelopeScreen = stage === "closed" || stage === "blooming";
  const isBlooming = stage === "blooming";

  return (
    <div className="relative min-h-dvh w-full">
      {/* Persistent single <audio> element so background song never interrupts across stage transitions */}
      <audio
        ref={audioRef}
        src={asset(HARI_IBU_BG_MUSIC)}
        loop
        preload="auto"
        playsInline
        aria-hidden="true"
      />

      {isEnvelopeScreen ? (
        /* --------------------------------------------------------------------------
         * STAGE 0 & 1: CLOSED ENVELOPE -> FLAP OPENS + SFX + SONG -> FLORAL BLOOM
         * -------------------------------------------------------------------------- */
        <main className="crimson-envelope-bg envelope-stage relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden select-none">

        {/* Soft warm parchment interior glow as flap lifts */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-[#f6efe1] transition-opacity duration-700 ${
            isBlooming ? "opacity-90" : "opacity-0"
          }`}
        />

        {/* Left, Right & Bottom Velvet Crimson Envelope Flaps */}
        <svg
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 h-full w-full transition-opacity duration-700 ${
            isBlooming ? "opacity-35" : "opacity-100"
          }`}
        >
          <defs>
            <linearGradient id="envLeft" x1="0" y1="0" x2="1" y2="0.5">
              <stop offset="0%" stopColor="#8d0a0f" />
              <stop offset="100%" stopColor="#a70e14" />
            </linearGradient>
            <linearGradient id="envRight" x1="1" y1="0" x2="0" y2="0.5">
              <stop offset="0%" stopColor="#88090e" />
              <stop offset="100%" stopColor="#a30d13" />
            </linearGradient>
            <linearGradient id="envBottom" x1="0.5" y1="1" x2="0.5" y2="0">
              <stop offset="0%" stopColor="#7c070b" />
              <stop offset="65%" stopColor="#9c0c12" />
              <stop offset="100%" stopColor="#b01016" />
            </linearGradient>
            <filter id="flapShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow
                dx="0"
                dy="-4"
                stdDeviation="10"
                floodColor="#3b0204"
                floodOpacity="0.45"
              />
            </filter>
          </defs>

          <polygon points="0,0 500,500 0,1000" fill="url(#envLeft)" />
          <polygon points="1000,0 500,500 1000,1000" fill="url(#envRight)" />
          <line
            x1="0"
            y1="0"
            x2="500"
            y2="500"
            stroke="#5a0407"
            strokeOpacity="0.42"
            strokeWidth="2"
          />
          <line
            x1="1000"
            y1="0"
            x2="500"
            y2="500"
            stroke="#5a0407"
            strokeOpacity="0.42"
            strokeWidth="2"
          />
          <polygon
            points="0,1000 500,485 1000,1000"
            fill="url(#envBottom)"
            filter="url(#flapShadow)"
          />
        </svg>

        {/* Top Hinged Flap rotating open upward */}
        <div
          className={`envelope-top-flap pointer-events-none absolute inset-x-0 top-0 z-20 h-[56dvh] w-full ${
            isBlooming ? "is-open" : ""
          }`}
        >
          <svg
            viewBox="0 0 1000 560"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="h-full w-full drop-shadow-[0_14px_22px_rgba(45,2,5,0.52)]"
          >
            <defs>
              <linearGradient id="envTop" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#b51117" />
                <stop offset="68%" stopColor="#9c0c11" />
                <stop offset="100%" stopColor="#85080d" />
              </linearGradient>
            </defs>
            <polygon points="0,0 1000,0 500,540" fill="url(#envTop)" />
          </svg>
        </div>

        {/* Center Real Pinterest Antique Gold Wax Seal Button */}
        <div
          className={`relative z-30 flex flex-col items-center px-4 text-center transition-all duration-500 ${
            isBlooming ? "-translate-y-20 scale-75 opacity-0" : "opacity-100"
          }`}
        >
          <button
            type="button"
            onClick={openEnvelope}
            aria-label="Buka amplop ucapan Hari Ibu untuk Ibu Terbaik"
            className="group cursor-pointer rounded-full transition-transform duration-300 ease-out hover:scale-105 active:scale-95 focus-visible:outline-3 focus-visible:outline-offset-6 focus-visible:outline-[#f7dfa0]"
          >
            <WaxSealMedallion
              assetBase={assetBase}
              className="h-44 w-44 transition-transform duration-300 group-hover:-rotate-2 sm:h-52 sm:w-52"
            />
          </button>

          <p className="mt-6 max-w-xs font-editorial text-lg italic tracking-wide text-[#faebd0] drop-shadow-[0_2px_6px_rgba(45,4,6,0.65)] sm:text-xl">
            Ketuk segel emas untuk membuka surat spesial Hari Ibu
          </p>
        </div>

        {/* Full-screen radial watercolor flower burst right as envelope opens */}
        {isBlooming && (
          <FloralBloomOverlay
            dissolving={false}
            onReveal={revealCards}
            assetBase={assetBase}
          />
        )}
        </main>
      ) : (
        /* --------------------------------------------------------------------------
         * STAGES 2–5: OPENED ENVELOPE STAGE WITH 4 SCRAPBOOK CARDS (+ DISSOLVING BLOOM)
         * -------------------------------------------------------------------------- */
        <main
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex min-h-dvh w-full flex-col justify-between overflow-x-clip"
        >

      {/* Cross-fading flower canopy dissolve into Card 1 */}
      {stage === "revealing" && (
        <FloralBloomOverlay
          dissolving={true}
          onReveal={() => {}}
          assetBase={assetBase}
        />
      )}

      {/* Persistent Warm Softly Blurred Mom Portrait Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <img
          src={asset("/hari-ibu/mom-backdrop.jpg")}
          alt=""
          className="h-full w-full scale-105 object-cover object-center"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(78,24,22,0.12)_0%,rgba(54,8,10,0.52)_100%)]" />
      </div>

      {/* Top Crimson Opened V-Flap + Gold Wax Seal on Card 1 */}
      {cardIndex === 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-10 flex flex-col items-center"
        >
          <svg
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            className="h-16 w-full drop-shadow-[0_10px_20px_rgba(40,3,5,0.42)] sm:h-24"
          >
            <defs>
              <linearGradient id="openTopFlap" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#89080d" />
                <stop offset="100%" stopColor="#aa1016" />
              </linearGradient>
            </defs>
            <polygon points="220,0 980,0 600,170" fill="url(#openTopFlap)" />
          </svg>
          <div className="-mt-12 sm:-mt-20">
            <WaxSealMedallion
              assetBase={assetBase}
              compact
              className="h-16 w-16 sm:h-24 sm:w-24"
            />
          </div>
        </div>
      )}

      {/* Persistent Bottom-Left & Bottom-Right Crimson Envelope Corner Flaps */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-24 sm:h-40"
      >
        <svg
          viewBox="0 0 1200 220"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="cornerLeft" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#8a080d" />
              <stop offset="100%" stopColor="#b01016" />
            </linearGradient>
            <linearGradient id="cornerRight" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#83070c" />
              <stop offset="100%" stopColor="#aa0f15" />
            </linearGradient>
          </defs>
          <polygon
            points="0,30 340,220 0,220"
            fill="url(#cornerLeft)"
            className="drop-shadow-[0_-4px_10px_rgba(38,2,4,0.4)]"
          />
          <polygon
            points="1200,30 860,220 1200,220"
            fill="url(#cornerRight)"
            className="drop-shadow-[0_-4px_10px_rgba(38,2,4,0.4)]"
          />
        </svg>
      </div>

      {/* Top Safe-Area Utility Bar: Tutup Amplop + Musik Toggle + Counter */}
      <header className="relative z-30 flex items-center justify-between gap-2 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 sm:pt-4">
        <button
          type="button"
          onClick={closeEnvelope}
          aria-label="Tutup amplop"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#f5e3c3]/35 bg-[#5a070b]/72 px-3 py-2 font-sans text-xs font-semibold text-[#fdf1dc] backdrop-blur-xs transition-colors hover:bg-[#5a070b]/90 sm:gap-2 sm:px-4"
        >
          <EnvelopeSmallIcon className="h-4 w-4 shrink-0" />
          <span className="hidden min-[400px]:inline">Tutup Amplop</span>
          <span className="min-[400px]:hidden">Tutup</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled && musicActive}
            aria-label={soundEnabled ? "Matikan musik dan suara" : "Nyalakan musik"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-[#f5e3c3]/35 bg-[#5a070b]/72 px-2.5 py-2 font-sans text-xs font-semibold text-[#fdf1dc] backdrop-blur-xs transition-colors hover:bg-[#5a070b]/90 min-[430px]:px-3.5"
          >
            {soundEnabled ? (
              <VolumeOnIcon className="h-4 w-4 shrink-0 text-[#f2d282]" />
            ) : (
              <VolumeOffIcon className="h-4 w-4 shrink-0 text-[#f5d0d0]" />
            )}
            <span className="hidden min-[430px]:inline">
              {soundEnabled ? "Musik" : "Hening"}
            </span>
          </button>

          <span className="inline-flex min-h-11 items-center rounded-full border border-[#f5e3c3]/25 bg-[#5a070b]/55 px-3 font-sans text-xs font-semibold text-[#f8e7ca] backdrop-blur-xs">
            {cardIndex + 1}/{TOTAL_CARDS}
          </span>
        </div>
      </header>

      {/* Main Centered Scalloped Card Viewport */}
      <section
        aria-label={CARD_LABELS[cardIndex]}
        className={`relative z-20 flex flex-1 items-center justify-center px-3 sm:px-8 ${
          cardIndex === 0 ? "pb-3 pt-10 sm:pb-3 sm:pt-12" : "py-4 sm:py-6"
        }`}
      >
        {/* CARD 1: HERO GREETING + BIGGER MOM POLAROIDS */}
        {cardIndex === 0 && (
          <div key="card-0" className="anim-card-emerge w-full">
            <ScallopedCard
              assetBase={assetBase}
              className="max-w-[860px]"
              decorations={
                <>
                  {/* Real Pinterest stitched maroon heart overlapping top-left */}
                  <img
                    src={asset("/hari-ibu/stitched-heart.png")}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-0.5 -top-5 z-20 w-18 -rotate-12 drop-shadow-[0_8px_14px_rgba(45,7,9,0.28)] min-[400px]:w-20 sm:-left-11 sm:-top-10 sm:w-36"
                  />
                  {/* Real Pinterest kraft red rose bouquet overlapping bottom-left */}
                  <img
                    src={asset("/hari-ibu/bouquet.png")}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-5 -left-0.5 z-20 w-18 -rotate-6 drop-shadow-[0_10px_16px_rgba(45,7,9,0.3)] min-[400px]:w-20 sm:-bottom-9 sm:-left-11 sm:w-36"
                  />
                </>
              }
            >
              <div className="grid items-center gap-5 sm:grid-cols-12 sm:gap-5">
                {/* Center-left calligraphy greeting */}
                <div className="pt-2 text-center sm:col-span-6 sm:pl-12 sm:pt-0">
                  <p className="font-editorial text-xl italic font-medium text-[#4a2e25] sm:text-2xl">
                    Halo, Ibu!
                  </p>

                  <p className="mt-0.5 font-editorial text-2xl font-medium tracking-tight text-[#2b1b17] min-[390px]:text-3xl sm:text-4xl">
                    Selamat
                  </p>

                  <h1 className="font-script mt-0.5 text-[3.05rem] leading-[1.08] font-normal text-[#261612] min-[390px]:text-[3.45rem] sm:whitespace-nowrap sm:text-[4.8rem]">
                    Hari Ibu!
                  </h1>

                  <p className="mt-1 font-editorial text-2xl font-semibold tracking-[0.12em] text-[#432922] sm:text-3xl">
                    {HARI_IBU_DATE}
                  </p>

                  <p className="mt-1.5 font-sans text-xs text-[#694c42]">
                    Ketuk foto Ibu untuk memperbesar
                  </p>
                </div>

                {/* Right generous enlarged Polaroids of Mom */}
                <div className="relative mx-auto w-full max-w-[330px] pb-11 sm:col-span-6 sm:max-w-none sm:pb-0">
                  {/* Mobile: 2 big Polaroids top + 1 big Polaroid centered bottom */}
                  <div className="grid grid-cols-2 gap-2.5 sm:hidden">
                    <PolaroidTile
                      assetBase={assetBase}
                      photo={HERO_POLAROIDS[0]}
                      rotationClass="-rotate-3"
                      onSelect={setSelectedPhoto}
                      showCaption={false}
                    />
                    <PolaroidTile
                      assetBase={assetBase}
                      photo={HERO_POLAROIDS[1]}
                      rotationClass="rotate-3 translate-y-2"
                      onSelect={setSelectedPhoto}
                      showCaption={false}
                    />
                    <div className="col-span-2 mx-auto -mt-1 w-[60%]">
                      <PolaroidTile
                        assetBase={assetBase}
                        photo={HERO_POLAROIDS[2]}
                        rotationClass="-rotate-2"
                        onSelect={setSelectedPhoto}
                        showCaption={false}
                      />
                    </div>
                  </div>

                  {/* Desktop: enlarged 2-column staggered Polaroid collage */}
                  <div className="hidden sm:grid sm:grid-cols-2 sm:items-center sm:gap-3.5 sm:pr-1">
                    <div className="space-y-3.5">
                      <PolaroidTile
                        assetBase={assetBase}
                        photo={HERO_POLAROIDS[0]}
                        rotationClass="-rotate-4"
                        onSelect={setSelectedPhoto}
                        showCaption={false}
                      />
                      <PolaroidTile
                        assetBase={assetBase}
                        photo={HERO_POLAROIDS[2]}
                        rotationClass="rotate-3"
                        onSelect={setSelectedPhoto}
                        showCaption={false}
                      />
                    </div>
                    <div className="-ml-2 translate-y-2">
                      <PolaroidTile
                        assetBase={assetBase}
                        photo={HERO_POLAROIDS[1]}
                        rotationClass="rotate-4 scale-105"
                        onSelect={setSelectedPhoto}
                        showCaption={false}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </ScallopedCard>
          </div>
        )}

        {/* CARD 2: ROSE BOUQUET CENTERPIECE & 4 TORN-PAPER LOVE NOTES */}
        {cardIndex === 1 && (
          <div key="card-1" className="anim-card-emerge w-full">
            <ScallopedCard assetBase={assetBase} className="max-w-[840px]">
              <h2 className="sr-only">Pesan Kasih Sayang Untuk Ibu</h2>

              <div className="grid items-center gap-4 md:grid-cols-12 md:gap-4 md:py-4">
                <div className="order-2 flex flex-col gap-3.5 md:order-1 md:col-span-4 md:gap-9">
                  <div className="torn-note-shadow -rotate-[1.5deg]">
                    <div className="torn-note-paper px-4 py-3.5 text-center sm:px-5 sm:py-4">
                      <p className="font-editorial text-[1.06rem] leading-snug font-medium text-[#2b1b17] sm:text-[1.16rem]">
                        {HARI_IBU_QUOTES[0].text}
                      </p>
                    </div>
                  </div>
                  <div className="torn-note-shadow rotate-[1.2deg]">
                    <div className="torn-note-paper-alt px-4 py-3.5 text-center sm:px-5 sm:py-4">
                      <p className="font-editorial text-[1.06rem] leading-snug font-medium text-[#2b1b17] sm:text-[1.16rem]">
                        {HARI_IBU_QUOTES[1].text}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Centerpiece: Real Pinterest Stitched Heart + Kraft Red Rose Bouquet */}
                <div className="relative order-1 mx-auto flex h-52 w-52 items-center justify-center sm:h-68 sm:w-68 md:order-2 md:col-span-4 md:h-76 md:w-full">
                  <img
                    src={asset("/hari-ibu/stitched-heart.png")}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute w-48 -rotate-3 drop-shadow-[0_10px_18px_rgba(52,10,12,0.25)] sm:w-60 md:w-64"
                  />
                  <img
                    src={asset("/hari-ibu/bouquet.png")}
                    alt="Buket mawar merah dalam kertas kraft untuk Ibu"
                    className="relative z-10 w-40 translate-y-2 drop-shadow-[0_12px_18px_rgba(45,7,9,0.28)] sm:w-52 md:w-56"
                  />
                </div>

                <div className="order-3 flex flex-col gap-3.5 md:order-3 md:col-span-4 md:gap-9">
                  <div className="torn-note-shadow rotate-[1.4deg]">
                    <div className="torn-note-paper-alt px-4 py-3.5 text-center sm:px-5 sm:py-4">
                      <p className="font-editorial text-[1.06rem] leading-snug font-medium text-[#2b1b17] sm:text-[1.16rem]">
                        {HARI_IBU_QUOTES[2].text}
                      </p>
                    </div>
                  </div>
                  <div className="torn-note-shadow -rotate-[1.2deg]">
                    <div className="torn-note-paper px-4 py-3.5 text-center sm:px-5 sm:py-4">
                      <p className="font-editorial text-[1.06rem] leading-snug font-medium text-[#2b1b17] sm:text-[1.16rem]">
                        {HARI_IBU_QUOTES[3].text}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScallopedCard>
          </div>
        )}

        {/* CARD 3: ENLARGED PHOTO COLLAGE (Kenangan Indah Bersama) */}
        {cardIndex === 2 && (
          <div key="card-2" className="anim-card-emerge w-full">
            <ScallopedCard
              assetBase={assetBase}
              className="max-w-[940px]"
              decorations={
                <>
                  <img
                    src={asset("/hari-ibu/stitched-heart.png")}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-0.5 -top-5 z-20 w-16 rotate-12 drop-shadow-[0_8px_14px_rgba(45,7,9,0.25)] sm:-right-9 sm:-top-10 sm:w-32"
                  />
                  <img
                    src={asset("/hari-ibu/bouquet.png")}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-5 left-0 z-20 w-16 -rotate-6 drop-shadow-[0_10px_16px_rgba(45,7,9,0.28)] sm:-bottom-10 sm:-left-10 sm:w-36"
                  />
                </>
              }
            >
              <div className="mb-4 text-center sm:mb-5">
                <h2 className="flex flex-wrap items-baseline justify-center gap-x-2.5 text-[#2b1b17]">
                  <span className="font-script text-[2.9rem] leading-none font-normal min-[390px]:text-5xl sm:text-6xl">
                    Kenangan
                  </span>
                  <span className="font-editorial text-2xl font-medium tracking-tight sm:text-4xl">
                    Indah Bersama
                  </span>
                </h2>
                <p className="mt-0.5 font-sans text-xs text-[#674b40]">
                  Ketuk foto mana saja untuk melihat ukuran penuh
                </p>
              </div>

              {/* Generous Enlarged Collage Layout */}
              <div className="grid gap-4 md:grid-cols-12 md:items-start">
                <div className="space-y-3 md:col-span-7">
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(MEMORY_GRID_PHOTOS.featured)}
                    aria-label={`Perbesar foto: ${MEMORY_GRID_PHOTOS.featured.alt}`}
                    className="group block w-full bg-[#fdfbf7] p-2 shadow-[0_10px_20px_rgba(45,12,12,0.22)] ring-1 ring-[#d9ccb4] transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.99] sm:p-2.5"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#dfd4c2]">
                      <img
                        src={asset(MEMORY_GRID_PHOTOS.featured.src)}
                        alt={MEMORY_GRID_PHOTOS.featured.alt}
                        style={{
                          objectPosition:
                            MEMORY_GRID_PHOTOS.featured.objectPosition,
                        }}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </button>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      MEMORY_GRID_PHOTOS.bottomLeft,
                      MEMORY_GRID_PHOTOS.bottomRight,
                    ].map((photo) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setSelectedPhoto(photo)}
                        aria-label={`Perbesar foto: ${photo.alt}`}
                        className="group block w-full bg-[#fdfbf7] p-1.5 shadow-[0_8px_16px_rgba(45,12,12,0.2)] ring-1 ring-[#d9ccb4] transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.99] sm:p-2"
                      >
                        <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#dfd4c2]">
                          <img
                            src={asset(photo.src)}
                            alt={photo.alt}
                            style={{ objectPosition: photo.objectPosition }}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Column: 3 Enlarged Polaroids */}
                <div className="grid grid-cols-2 gap-3 pb-12 pt-1 md:col-span-5 md:flex md:flex-col md:items-center md:gap-2.5 md:pb-0">
                  <div className="md:w-52 md:-translate-x-4">
                    <PolaroidTile
                      assetBase={assetBase}
                      photo={MEMORY_GRID_PHOTOS.polaroids[0]}
                      rotationClass="-rotate-3 md:rotate-[-4deg]"
                      onSelect={setSelectedPhoto}
                    />
                  </div>
                  <div className="md:-mt-4 md:w-52 md:translate-x-5">
                    <PolaroidTile
                      assetBase={assetBase}
                      photo={MEMORY_GRID_PHOTOS.polaroids[1]}
                      rotationClass="rotate-3 md:rotate-[5deg]"
                      onSelect={setSelectedPhoto}
                    />
                  </div>
                  <div className="col-span-2 mx-auto w-[64%] md:col-span-1 md:-mt-4 md:w-52 md:-translate-x-2">
                    <PolaroidTile
                      assetBase={assetBase}
                      photo={MEMORY_GRID_PHOTOS.polaroids[2]}
                      rotationClass="-rotate-2 md:rotate-[-3deg]"
                      onSelect={setSelectedPhoto}
                    />
                  </div>
                </div>
              </div>
            </ScallopedCard>
          </div>
        )}

        {/* CARD 4: LONG HEARTFELT LETTER (Untuk Ibu Tersayang,) */}
        {cardIndex === 3 && (
          <div key="card-3" className="anim-card-emerge w-full">
            <ScallopedCard
              assetBase={assetBase}
              className="max-w-[780px]"
              decorations={
                <>
                  <img
                    src={asset("/hari-ibu/stitched-heart.png")}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-0.5 -top-5 z-20 w-16 rotate-12 drop-shadow-[0_8px_14px_rgba(45,7,9,0.25)] sm:-right-8 sm:-top-9 sm:w-28"
                  />
                  <img
                    src={asset("/hari-ibu/bouquet.png")}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-5 left-0 z-20 w-16 -rotate-6 drop-shadow-[0_10px_16px_rgba(45,7,9,0.28)] sm:-bottom-9 sm:-left-9 sm:w-32"
                  />
                </>
              }
            >
              <article className="mx-auto max-w-[640px] py-1 pb-6 sm:py-3">
                <h2 className="anim-letter-fade font-script text-4xl leading-tight font-normal text-[#78161a] sm:text-5xl">
                  {HARI_IBU_LETTER.salutation}
                </h2>

                <div className="anim-letter-fade-delay mt-4 space-y-4 font-editorial text-[1.14rem] leading-[1.82] font-medium text-[#2b1b17] sm:text-[1.26rem]">
                  {HARI_IBU_LETTER.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="anim-letter-fade-delay mt-6 flex flex-col items-end text-right">
                  <span className="font-editorial text-base italic text-[#5a3d33] sm:text-lg">
                    {HARI_IBU_LETTER.closing}
                  </span>
                  <span className="font-script text-4xl text-[#78161a] sm:text-5xl">
                    {HARI_IBU_LETTER.signature}
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-center border-t border-[#d4bfa0] pt-5">
                  <button
                    type="button"
                    onClick={closeEnvelope}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#7d161b] px-6 py-3 font-sans text-sm font-semibold text-[#fdf5e6] shadow-xs transition-colors hover:bg-[#5e0f13] active:scale-[0.98]"
                  >
                    <EnvelopeSmallIcon className="h-4 w-4" />
                    <span>Buka Amplop Lagi</span>
                  </button>
                </div>
              </article>
            </ScallopedCard>
          </div>
        )}
      </section>

      {/* Bottom Safe-Area Interactive Card Switcher Bar */}
      <nav
        aria-label="Navigasi halaman kartu Hari Ibu"
        className="relative z-30 flex items-center justify-center px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-1 sm:px-4 sm:pb-6"
      >
        <div className="flex items-center gap-1.5 rounded-full border border-[#f5e3c3]/35 bg-[#53060a]/84 px-2 py-1.5 text-[#fdf2dd] shadow-[0_10px_24px_rgba(32,3,4,0.48)] backdrop-blur-sm sm:gap-3 sm:px-3.5">
          <button
            type="button"
            onClick={goPrev}
            disabled={cardIndex === 0}
            aria-label="Halaman sebelumnya"
            className="inline-flex min-h-12 min-w-12 items-center justify-center gap-1 rounded-full px-3 py-2 font-sans text-xs font-semibold text-[#fdf2dd] transition-colors hover:bg-white/15 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:px-3.5 sm:text-sm"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Sebelumnya</span>
          </button>

          <div className="flex items-center gap-1" role="tablist" aria-label="Pilih kartu">
            {CARD_LABELS.map((label, idx) => {
              const active = idx === cardIndex;
              return (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Halaman ${idx + 1}: ${label}`}
                  onClick={() => goToCard(idx)}
                  className="inline-flex h-11 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/10"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      active
                        ? "h-2.5 w-6 bg-[#e9c87a]"
                        : "h-2.5 w-2.5 bg-[#f7e7cb]/75 ring-1 ring-[#f7e7cb]/45 hover:bg-[#f7e7cb]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={cardIndex < TOTAL_CARDS - 1 ? goNext : closeEnvelope}
            aria-label={
              cardIndex < TOTAL_CARDS - 1
                ? "Halaman berikutnya"
                : "Tutup dan buka ulang amplop"
            }
            className="inline-flex min-h-12 items-center gap-1 rounded-full bg-[#e9c87a] px-4 py-2 font-sans text-xs font-bold text-[#3b1512] transition-colors hover:bg-[#f3d893] active:scale-95 sm:text-sm"
          >
            <span>{cardIndex < TOTAL_CARDS - 1 ? "Lanjut" : "Ulangi"}</span>
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </nav>

      {/* Photo Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.alt}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e0708]/88 p-3 backdrop-blur-xs sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl bg-[#fbf6ec] p-2.5 shadow-2xl ring-1 ring-[#d8c3a0] sm:p-4"
          >
            <button
              ref={lightboxCloseBtnRef}
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Tutup tampilan foto"
              className="absolute right-3 top-3 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#53060a]/88 text-[#fdf2dd] shadow-md transition-colors hover:bg-[#7d161b] active:scale-95"
            >
              <CloseXIcon className="h-5 w-5" />
            </button>
            <div className="max-h-[76dvh] overflow-hidden rounded-xl bg-[#dfd4c2]">
              <img
                src={asset(selectedPhoto.src)}
                alt={selectedPhoto.alt}
                className="mx-auto max-h-[76dvh] w-full object-contain"
              />
            </div>
            <p className="mt-3 text-center font-editorial text-lg italic text-[#3a241d]">
              {selectedPhoto.caption}
            </p>
          </div>
        </div>
      )}
        </main>
      )}
    </div>
  );
}
