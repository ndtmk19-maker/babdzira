import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { COPY } from '../data/i18n';
import { Locale } from '../data/menuData';

interface DoorIntroProps {
  locale: Locale;
  onComplete: () => void;
}

export function DoorIntro({ locale, onComplete }: DoorIntroProps) {
  const t = COPY[locale].door;
  const rootRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const archFrameRef = useRef<HTMLDivElement>(null);
  const seamGlowRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const backdropLightRef = useRef<HTMLDivElement>(null);
  const hasOpened = useRef(false);
  const [opening, setOpening] = useState(false);

  const openDoors = () => {
    if (hasOpened.current || !rootRef.current) return;
    hasOpened.current = true;
    setOpening(true);

    const tl = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem('bd_door_seen', '1');
        } catch {
          /* ignore storage restrictions */
        }
        onComplete();
      },
    });

    tl.to(promptRef.current, { opacity: 0, y: 12, duration: 0.35, ease: 'power2.in' }, 0)
      .to(seamGlowRef.current, { opacity: 1, scaleX: 1.8, duration: 0.45, ease: 'power2.out' }, 0.05)
      .to(
        leftDoorRef.current,
        {
          rotateY: -108,
          transformOrigin: 'left center',
          duration: 1.55,
          ease: 'power3.inOut',
        },
        0.18
      )
      .to(
        rightDoorRef.current,
        {
          rotateY: 108,
          transformOrigin: 'right center',
          duration: 1.55,
          ease: 'power3.inOut',
        },
        0.18
      )
      .to(
        backdropLightRef.current,
        {
          opacity: 1,
          scale: 1.15,
          duration: 1.4,
          ease: 'power2.out',
        },
        0.25
      )
      .fromTo(
        emblemRef.current,
        { opacity: 0, scale: 0.86, y: 14 },
        { opacity: 1, scale: 1, y: 0, duration: 0.85, ease: 'power3.out' },
        0.72
      )
      .to(
        archFrameRef.current,
        { scale: 1.22, duration: 1.1, ease: 'power2.inOut' },
        1.45
      )
      .to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.72,
          ease: 'power2.inOut',
        },
        1.85
      );
  };

  useEffect(() => {
    // Respect reduced motion immediately
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    // Ambient entrance pulse on the brass seam light
    const ctx = gsap.context(() => {
      gsap.fromTo(
        promptRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, delay: 0.25, ease: 'power3.out' }
      );
      gsap.to(seamGlowRef.current, {
        opacity: 0.75,
        duration: 1.6,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
    }, rootRef);

    // Subtle auto-open after 2.4s so passive visitors still experience the gateway smoothly
    const timer = window.setTimeout(() => {
      if (!hasOpened.current) openDoors();
    }, 2400);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSkip = () => {
    try {
      sessionStorage.setItem('bd_door_seen', '1');
    } catch {
      /* ignore */
    }
    onComplete();
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="Bab Dzira opening experience"
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-[#04121D] select-none"
    >
      {/* Background atmospheric texture */}
      <div className="pointer-events-none absolute inset-0 zellij-pattern opacity-40" />

      {/* 3D Perspective Stage */}
      <div
        ref={archFrameRef}
        className="relative h-full w-full overflow-hidden"
        style={{ perspective: '1800px', transformStyle: 'preserve-3d' }}
        onClick={() => !opening && openDoors()}
      >
        {/* Illuminated Algiers harbor scene behind the doors */}
        <div
          ref={backdropLightRef}
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(./images/hero-algiers-bay.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#061A29]/85 via-[#082B45]/45 to-[#061A29]/55" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(240,217,146,0.36),transparent_60%)]" />
        </div>

        {/* Center medallion revealed as doors part */}
        <div
          ref={emblemRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center opacity-0"
        >
          <img
            src="./images/babdzira-emblem.png"
            alt="Bab Dzira & Coffee"
            className="h-28 w-28 sm:h-36 sm:w-36 rounded-full drop-shadow-[0_0_40px_rgba(201,168,76,0.55)]"
          />
          <p className="mt-5 font-display text-3xl sm:text-5xl text-[#F4EBDA] tracking-wide">
            باب دزيرة كوفي
          </p>
          <p className="mt-2 font-ui text-[11px] sm:text-xs uppercase tracking-[0.42em] text-[#E5C878]">
            Bab Dzira &amp; Coffee
          </p>
        </div>

        {/* Left Door Leaf — exact left 50% of symmetrical Casbah door */}
        <div
          ref={leftDoorRef}
          className="absolute inset-y-0 left-0 z-20 w-1/2 overflow-hidden cursor-pointer shadow-[inset_-18px_0_40px_rgba(0,0,0,0.65)]"
          style={{
            backfaceVisibility: 'hidden',
            transformStyle: 'preserve-3d',
            transformOrigin: 'left center',
          }}
        >
          <img
            src="./images/algiers-door-texture.jpg"
            alt=""
            aria-hidden="true"
            className="h-full max-w-none w-[200%] object-cover object-left pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04121D]/45 via-transparent to-[#04121D]/35" />
          <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[#E5C878]/65 to-transparent" />
        </div>

        {/* Right Door Leaf — exact right 50% of symmetrical Casbah door */}
        <div
          ref={rightDoorRef}
          className="absolute inset-y-0 right-0 z-20 w-1/2 overflow-hidden cursor-pointer shadow-[inset_18px_0_40px_rgba(0,0,0,0.65)]"
          style={{
            backfaceVisibility: 'hidden',
            transformStyle: 'preserve-3d',
            transformOrigin: 'right center',
          }}
        >
          <img
            src="./images/algiers-door-texture.jpg"
            alt=""
            aria-hidden="true"
            className="h-full max-w-none w-[200%] object-cover object-right -translate-x-1/2 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#04121D]/45 via-transparent to-[#04121D]/35" />
          <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#E5C878]/65 to-transparent" />
        </div>

        {/* Golden Mediterranean seam glow */}
        <div
          ref={seamGlowRef}
          className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-16 -translate-x-1/2 opacity-30 blur-xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(240,217,146,0) 0%, rgba(240,217,146,0.95) 50%, rgba(240,217,146,0) 100%)',
          }}
        />
      </div>

      {/* Entry Prompt */}
      <div
        ref={promptRef}
        className="pointer-events-none fixed inset-x-0 bottom-10 sm:bottom-14 z-40 flex flex-col items-center gap-4 px-6 text-center"
      >
        <p className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.38em] text-[#F0D992] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          {t.eyebrow}
        </p>
        <button
          type="button"
          onClick={openDoors}
          className="pointer-events-auto group inline-flex items-center gap-3 rounded-full border border-[#E5C878]/60 bg-[#061A29]/75 px-7 py-3 text-xs font-medium uppercase tracking-[0.26em] text-[#F4EBDA] backdrop-blur-md transition-all duration-500 hover:border-[#F0D992] hover:bg-[#C9A84C] hover:text-[#061A29]"
        >
          <span>{t.openBtn}</span>
        </button>
        <p className="font-display italic text-sm text-[#F4EBDA]/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          {t.hint}
        </p>
      </div>

      {/* Always-accessible Skip button */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed top-6 right-6 z-50 rounded-full border border-[#F4EBDA]/25 bg-[#061A29]/65 px-4 py-2 font-ui text-[11px] uppercase tracking-[0.2em] text-[#F4EBDA]/85 backdrop-blur-md transition hover:border-[#C9A84C] hover:text-[#F0D992]"
      >
        {t.skip}
      </button>
    </div>
  );
}
