import { useEffect, useMemo, useRef, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ScrollTypography3DProps = {
  words?: string[];
  monogram?: string;
  label?: string;
  caption?: string;
  serifWords?: string[];
  ariaLabel?: string;
  className?: string;
};

type LetterSpec = {
  char: string;
  isSpace: boolean;
  key: string;
  mobileAnimated: boolean;
  orderIndex: number;
  startX: number; // fraction of stage width (-0.5..0.5)
  startY: number; // fraction of stage height (-0.5..0.5)
  startZ: number; // px
  startRx: number; // deg
  startRy: number; // deg
  startRz: number; // deg
  startScale: number;
  startOpacity: number;
  startBlur: number; // px (desktop only)
  arcX: number; // curved path perpendicular offset (fraction of stage width)
  arcY: number; // curved path perpendicular offset (fraction of stage height)
  grazeZ: number; // positive camera-graze peak (px)
  grazesCamera: boolean;
  exitX: number; // fraction of stage width
  exitY: number; // fraction of stage height
  exitZ: number; // px
  exitRx: number; // deg
  exitRy: number; // deg
  exitRz: number; // deg
  exitDelay: number; // 0..1 within exit window
  inDelay: number; // 0..1 within assemble window
};

type WordPhase = {
  word: string;
  inStart: number;
  inEnd: number;
  holdEnd: number;
  outEnd: number;
  sizeClass: string;
  letters: LetterSpec[];
};

const DEFAULT_WORDS = ["DAANVISUALS", "VIDEO", "FOTO", "FPV DRONE"];

const seeded = (seed: number) => {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const easeInCubic = (t: number) => t * t * t;

const easeOutClick = (t: number) => {
  const c1 = 0.72;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

const cleanToken = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const wordSizeClass = (word: string) => {
  const len = word.length;
  if (len <= 5) return "text-[clamp(3.1rem,15.5vw,10.75rem)]";
  if (len <= 9) return "text-[clamp(2.35rem,11.6vw,8.75rem)]";
  return "text-[clamp(2.1rem,10.2vw,8rem)]";
};

function buildWordPhases(words: string[]): WordPhase[] {
  // Hand-tuned overlapping timeline so explosions seamlessly feed the next word's arrival
  const count = words.length;
  return words.map((word, wIdx) => {
    let inStart = 0;
    let inEnd = 0.2;
    let holdEnd = 0.28;
    let outEnd = 0.36;

    if (count === 4) {
      const windows: [number, number, number, number][] = [
        [0.0, 0.21, 0.28, 0.36],
        [0.3, 0.44, 0.52, 0.6],
        [0.54, 0.68, 0.76, 0.84],
        [0.78, 0.92, 1.0, 1.0],
      ];
      [inStart, inEnd, holdEnd, outEnd] = windows[wIdx];
    } else if (count > 1) {
      const span = 1 / count;
      const overlap = span * 0.18;
      inStart = Math.max(0, wIdx * span - (wIdx > 0 ? overlap : 0));
      inEnd = wIdx * span + span * 0.56;
      holdEnd = wIdx * span + span * 0.78;
      outEnd = wIdx === count - 1 ? 1.0 : Math.min(1, (wIdx + 1) * span + overlap * 0.6);
    } else {
      inStart = 0;
      inEnd = 0.65;
      holdEnd = 1;
      outEnd = 1;
    }

    const chars = Array.from(word);
    const nonSpaceTotal = chars.filter((ch) => ch !== " ").length;
    const mid = (chars.length - 1) / 2;
    let nonSpaceIdx = 0;

    const letters: LetterSpec[] = chars.map((char, cIdx) => {
      if (char === " ") {
        return {
          char,
          isSpace: true,
          key: `w${wIdx}-s${cIdx}`,
          mobileAnimated: false,
          orderIndex: cIdx,
          startX: 0,
          startY: 0,
          startZ: 0,
          startRx: 0,
          startRy: 0,
          startRz: 0,
          startScale: 1,
          startOpacity: 1,
          startBlur: 0,
          arcX: 0,
          arcY: 0,
          grazeZ: 0,
          grazesCamera: false,
          exitX: 0,
          exitY: 0,
          exitZ: 0,
          exitRx: 0,
          exitRy: 0,
          exitRz: 0,
          exitDelay: 0,
          inDelay: 0,
        };
      }

      const seedBase = wIdx * 101 + cIdx * 17 + 3;
      const r1 = seeded(seedBase + 1);
      const r2 = seeded(seedBase + 2);
      const r3 = seeded(seedBase + 3);
      const r4 = seeded(seedBase + 4);
      const r5 = seeded(seedBase + 5);
      const r6 = seeded(seedBase + 6);
      const r7 = seeded(seedBase + 7);
      const r8 = seeded(seedBase + 8);
      const r9 = seeded(seedBase + 9);

      const rel = nonSpaceTotal > 1 ? (cIdx - mid) / Math.max(1, mid) : 0;
      const side = rel === 0 ? (r1 > 0.5 ? 1 : -1) : Math.sign(rel);

      // Word 0 starts scattered at mixed depths: ~35% close (large, light blur), ~65% far (small, dimmed)
      const isNearStart = wIdx === 0 && r4 > 0.62;
      const grazesCamera = !isNearStart && r8 > 0.58;

      const startX =
        wIdx === 0
          ? (r1 - 0.5) * 0.72 + side * (0.04 + r2 * 0.08)
          : side * (0.14 + r1 * 0.28) + (r2 - 0.5) * 0.22;
      const startY =
        wIdx === 0
          ? (r2 - 0.5) * 0.62
          : (r2 - 0.5) * 0.56;
      const startZ =
        wIdx === 0
          ? isNearStart
            ? 200 + r3 * 240
            : -520 + r3 * 360
          : -560 + r3 * 320;

      const startScale = wIdx === 0 ? (isNearStart ? 1.18 + r5 * 0.28 : 0.62 + r5 * 0.26) : 0.58 + r5 * 0.3;
      const startOpacity = wIdx === 0 ? (isNearStart ? 0.62 + r6 * 0.22 : 0.28 + r6 * 0.28) : 0;
      const startBlur = wIdx === 0 ? (isNearStart ? 2.4 + r7 * 1.4 : 0.9 + r7 * 0.9) : 2.2;

      const arcSign = r5 > 0.5 ? 1 : -1;
      const arcX = arcSign * (0.08 + r6 * 0.14);
      const arcY = (r7 > 0.5 ? 1 : -1) * (0.09 + r8 * 0.16);
      const grazeZ = grazesCamera ? 320 + r9 * 220 : 0;

      const exitX = rel * (0.34 + r1 * 0.28) + (r2 - 0.5) * 0.18;
      const exitY = (cIdx % 2 === 0 ? -1 : 1) * (0.14 + r3 * 0.26);
      const exitZ = 440 + r4 * 320;

      // Mobile animates ~half the letters dramatically, leaving the rest calm near their slots
      const mobileAnimated = nonSpaceIdx % 2 === 0 || (nonSpaceTotal <= 4 && nonSpaceIdx === 1);
      const currentOrder = nonSpaceIdx;
      nonSpaceIdx += 1;

      const inDelay =
        nonSpaceTotal > 1 ? (currentOrder / (nonSpaceTotal - 1)) * 0.42 : 0;
      const exitDelay =
        nonSpaceTotal > 1 ? (Math.abs(rel) * 0.18 + r9 * 0.14) : 0;

      return {
        char,
        isSpace: false,
        key: `w${wIdx}-c${cIdx}-${char}`,
        mobileAnimated,
        orderIndex: currentOrder,
        startX,
        startY,
        startZ,
        startRx: (r1 - 0.5) * 190,
        startRy: (r2 - 0.5) * 230,
        startRz: (r3 - 0.5) * 120,
        startScale,
        startOpacity,
        startBlur,
        arcX,
        arcY,
        grazeZ,
        grazesCamera,
        exitX,
        exitY,
        exitZ,
        exitRx: (r5 - 0.5) * 170,
        exitRy: (r6 - 0.5) * 210,
        exitRz: (r7 - 0.5) * 100,
        exitDelay,
        inDelay,
      };
    });

    return {
      word,
      inStart,
      inEnd,
      holdEnd,
      outEnd,
      sizeClass: wordSizeClass(word),
      letters,
    };
  });
}

const ScrollTypography3D = ({
  words = DEFAULT_WORDS,
  monogram = "DV",
  label = "Over Daan",
  caption,
  serifWords = [],
  ariaLabel,
  className,
}: ScrollTypography3DProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLDivElement | null)[]>([]);
  const letterRefs = useRef<(HTMLSpanElement | null)[][]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const lastBlurRef = useRef<number[][]>([]);
  const metricsRef = useRef<{ baseX: number; halfW: number; halfH: number }[][]>([]);

  const wordsKey = words
    .map((w) => w.trim())
    .filter(Boolean)
    .join("\n");

  const cleanWords = useMemo(() => {
    const filtered = wordsKey ? wordsKey.split("\n") : [];
    return filtered.length > 0 ? filtered : DEFAULT_WORDS;
  }, [wordsKey]);

  const phases = useMemo(() => buildWordPhases(cleanWords), [cleanWords]);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const PERSPECTIVE = 1100;
    const MOBILE_EDGE_PAD = 14;
    const mobileMq = window.matchMedia("(max-width: 767px)");
    let isMobile = mobileMq.matches;
    let stageW = section.clientWidth || window.innerWidth;
    let stageH = window.innerHeight;
    let lastActiveIdx = -1;
    let disposed = false;

    const measureLetters = () => {
      metricsRef.current = phases.map((phase, wIdx) => {
        const spans = letterRefs.current[wIdx];
        if (!spans) return [];
        return phase.letters.map((spec, cIdx) => {
          if (spec.isSpace) return { baseX: 0, halfW: 0, halfH: 0 };
          const el = spans[cIdx];
          const row = el?.parentElement;
          if (!el || !row) return { baseX: 0, halfW: 0, halfH: 0 };
          const centerInRow =
            el.offsetParent === row
              ? el.offsetLeft + el.offsetWidth / 2
              : el.offsetLeft - row.offsetLeft + el.offsetWidth / 2;
          return {
            baseX: centerInRow - row.offsetWidth / 2,
            halfW: el.offsetWidth / 2,
            halfH: el.offsetHeight / 2,
          };
        });
      });
    };

    const onResize = () => {
      isMobile = mobileMq.matches;
      stageW = section.clientWidth || window.innerWidth;
      stageH = window.innerHeight;
      measureLetters();
    };

    measureLetters();

    const ro = new ResizeObserver(onResize);
    ro.observe(section);
    mobileMq.addEventListener("change", onResize);

    const progressFromScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? clamp01(-rect.top / total) : 0;
    };

    const applyFrame = (p: number) => {
      const count = phases.length;
      const lastWordIdx = count - 1;

      let activeIdx = 0;
      let bestScore = -1;

      for (let wIdx = 0; wIdx < count; wIdx++) {
        const phase = phases[wIdx];
        const wordEl = wordRefs.current[wIdx];
        if (!wordEl) continue;

        const isLast = wIdx === lastWordIdx;
        const inDur = Math.max(0.001, phase.inEnd - phase.inStart);
        const outDur = isLast ? 0 : Math.max(0.001, phase.outEnd - phase.holdEnd);

        // Quick visibility guard so off-phase words skip transform work
        const earlyCutoff = wIdx === 0 ? -0.01 : phase.inStart - 0.01;
        const lateCutoff = isLast ? 1.01 : phase.outEnd + 0.01;

        if (p < earlyCutoff || p > lateCutoff) {
          wordEl.style.visibility = "hidden";
          continue;
        }
        wordEl.style.visibility = "visible";

        const rawIn = clamp01((p - phase.inStart) / inDur);
        const rawOut = isLast ? 0 : clamp01((p - phase.holdEnd) / outDur);

        const visibilityScore = isLast ? rawIn : Math.min(rawIn, 1 - rawOut);
        if (visibilityScore > bestScore) {
          bestScore = visibilityScore;
          activeIdx = wIdx;
        }

        const spans = letterRefs.current[wIdx];
        if (!spans) continue;
        if (!lastBlurRef.current[wIdx]) lastBlurRef.current[wIdx] = [];
        const blurCache = lastBlurRef.current[wIdx];
        const wordMetrics = metricsRef.current[wIdx];

        const maxX = isMobile ? stageW * 0.11 : stageW * 0.52;
        const maxY = isMobile ? stageH * 0.2 : stageH * 0.48;
        const safeHalfW = Math.max(40, stageW / 2 - MOBILE_EDGE_PAD);
        const clampX = (v: number) => (v < -maxX ? -maxX : v > maxX ? maxX : v);
        const clampY = (v: number) => (v < -maxY ? -maxY : v > maxY ? maxY : v);

        const letters = phase.letters;
        for (let cIdx = 0; cIdx < letters.length; cIdx++) {
          const spec = letters[cIdx];
          if (spec.isSpace) continue;
          const el = spans[cIdx];
          if (!el) continue;

          // Staggered per-letter assembly progress ("klikken één voor één op hun plek")
          const localInSpan = 1 - Math.min(0.45, spec.inDelay);
          const ltIn = clamp01((rawIn - spec.inDelay) / Math.max(0.1, localInSpan));
          const easeMove = easeOutClick(ltIn);
          const easeDepth = easeOutCubic(ltIn);

          // Arc & camera-graze peak strictly mid-flight (0 at start and arrival)
          const flightArc = Math.sin(easeDepth * Math.PI);
          const grazePeak = spec.grazesCamera ? Math.sin(Math.pow(ltIn, 0.82) * Math.PI) : 0;

          // Staggered per-letter burst toward the viewer
          const ltOut = isLast
            ? 0
            : clamp01((rawOut - spec.exitDelay) / Math.max(0.15, 1 - spec.exitDelay));
          const easeOutBurst = easeInCubic(ltOut);

          const calmMobile = isMobile && !spec.mobileAnimated;
          const motionScaleX = isMobile ? (calmMobile ? 0.03 : 0.16) : 1;
          const motionScaleY = isMobile ? (calmMobile ? 0.12 : 0.38) : 1;
          const motionScaleZ = isMobile ? (calmMobile ? 0.05 : 0.22) : 1;
          const rotScale = isMobile ? (calmMobile ? 0.05 : 0.36) : 1;

          const inX = (spec.startX * (1 - easeMove) + spec.arcX * flightArc) * stageW * motionScaleX;
          const inY = (spec.startY * (1 - easeMove) + spec.arcY * flightArc) * stageH * motionScaleY;
          const inZ = (spec.startZ * (1 - easeDepth) + spec.grazeZ * grazePeak) * motionScaleZ;

          const outX = spec.exitX * easeOutBurst * stageW * motionScaleX;
          const outY = spec.exitY * easeOutBurst * stageH * motionScaleY;
          const outZ = spec.exitZ * easeOutBurst * motionScaleZ;

          let x = clampX(inX + outX);
          const y = clampY(inY + outY);
          let z = isMobile ? Math.min(110, Math.max(-260, inZ + outZ)) : inZ + outZ;

          const rx = (spec.startRx * (1 - easeDepth) + spec.exitRx * easeOutBurst) * rotScale;
          const ry = (spec.startRy * (1 - easeDepth) + spec.exitRy * easeOutBurst) * rotScale;
          const rz = (spec.startRz * (1 - easeDepth) + spec.exitRz * easeOutBurst) * rotScale;

          const effStartScale = isMobile ? 1 + (spec.startScale - 1) * 0.35 : spec.startScale;
          const scaleIn = 1 + (effStartScale - 1) * (1 - easeMove);
          let scale = scaleIn + easeOutBurst * (isMobile ? 0.08 : 0.42);

          // Opacity: word 0 starts visibly scattered; words 1..3 emerge cleanly from depth
          let opacity = 1;
          if (wIdx === 0) {
            opacity = spec.startOpacity + (1 - spec.startOpacity) * easeOutCubic(clamp01(ltIn * 1.15));
          } else {
            opacity = easeOutCubic(clamp01(ltIn * 1.35));
          }
          if (!isLast && ltOut > 0) {
            opacity *= 1 - easeInCubic(clamp01(ltOut * 1.15));
          }

          if (ltIn >= 0.999 && ltOut <= 0.001) {
            el.style.transform = "translate3d(0, 0, 0)";
            el.style.opacity = "1";
            if (blurCache[cIdx] !== 0) {
              blurCache[cIdx] = 0;
              el.style.filter = "";
            }
            continue;
          }

          // On mobile, clamp positive z, scale, and horizontal offset against each letter's
          // measured resting position and perspective magnification so no glyph clips off-screen
          if (isMobile) {
            const metric = wordMetrics?.[cIdx];
            if (metric && metric.halfW > 0) {
              const { baseX, halfW, halfH } = metric;
              const ryRad = (ry * Math.PI) / 180;
              const rzRad = (rz * Math.PI) / 180;

              const restingExtent = Math.abs(baseX) + halfW * 1.1;
              if (z > 0 && restingExtent * (PERSPECTIVE / (PERSPECTIVE - z)) > safeHalfW) {
                const targetPersp = safeHalfW / restingExtent;
                const maxSafeZ = targetPersp > 1 ? PERSPECTIVE * (1 - 1 / targetPersp) : 0;
                z = Math.min(z, Math.max(0, maxSafeZ));
              }

              const effZ = z + halfW * Math.abs(Math.sin(ryRad)) * scale;
              const perspFactor = PERSPECTIVE / Math.max(200, PERSPECTIVE - effZ);
              const rotatedHalfW =
                (halfW * Math.abs(Math.cos(rzRad)) + halfH * Math.abs(Math.sin(rzRad))) * scale;
              const maxCenterDist = safeHalfW / perspFactor - rotatedHalfW;

              if (maxCenterDist <= 0) {
                x = -baseX;
                scale = Math.min(scale, safeHalfW / Math.max(1, halfW * perspFactor));
              } else {
                const minAllowedX = -maxCenterDist - baseX;
                const maxAllowedX = maxCenterDist - baseX;
                if (x < minAllowedX) x = minAllowedX;
                else if (x > maxAllowedX) x = maxAllowedX;
              }
            }
          }

          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);

          // Light blur on desktop only; strictly zero blur on mobile
          if (isMobile) {
            if (blurCache[cIdx] !== 0) {
              blurCache[cIdx] = 0;
              el.style.filter = "";
            }
          } else {
            const startBlurContrib = spec.startBlur * (1 - easeDepth);
            const grazeBlurContrib = spec.grazesCamera ? grazePeak * 2.4 : 0;
            const burstBlurContrib = easeOutBurst * 3.4;
            const rawBlur = Math.min(4.2, startBlurContrib + grazeBlurContrib + burstBlurContrib);
            const qBlur = rawBlur < 0.35 ? 0 : Math.round(rawBlur * 2) / 2;
            if (blurCache[cIdx] !== qBlur) {
              blurCache[cIdx] = qBlur;
              el.style.filter = qBlur === 0 ? "" : `blur(${qBlur}px)`;
            }
          }
        }
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      if (activeIdx !== lastActiveIdx) {
        lastActiveIdx = activeIdx;
        if (counterRef.current) {
          counterRef.current.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
        }
        dotRefs.current.forEach((dot, i) => {
          if (!dot) return;
          dot.style.opacity = i === activeIdx ? "1" : i < activeIdx ? "0.65" : "0.28";
          dot.style.transform = i === activeIdx ? "scale(1.35)" : "scale(1)";
        });
      }
    };

    let smoothP = progressFromScroll();
    applyFrame(smoothP);

    let raf = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const targetP = progressFromScroll();
      const diff = targetP - smoothP;

      if (Math.abs(diff) < 0.0002) {
        if (smoothP !== targetP) {
          smoothP = targetP;
          applyFrame(smoothP);
        }
        return;
      }

      // Fast, responsive symmetric damping (~0.2s settle) for buttery 60fps mouse-wheel scrolling
      const damp = 1 - Math.exp(-dt * 12);
      smoothP += diff * damp;
      applyFrame(smoothP);
    };

    raf = requestAnimationFrame(tick);

    document.fonts?.ready.then(() => {
      if (disposed) return;
      measureLetters();
      applyFrame(smoothP);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      mobileMq.removeEventListener("change", onResize);
    };
  }, [phases, reducedMotion]);

  const marks = useMemo(() => serifWords.map(cleanToken), [serifWords]);
  const captionWords = useMemo(() => (caption ? caption.split(/\s+/).filter(Boolean) : []), [caption]);

  const renderCaption = () => {
    if (captionWords.length === 0) return null;
    return (
      <p className="mx-auto max-w-[42ch] text-balance text-center text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
        {captionWords.map((word, i) => {
          const isSerif = marks.includes(cleanToken(word));
          return (
            <span key={`${word}-${i}`}>
              {isSerif ? (
                <span className="font-serif text-[1.15em] italic tracking-[-0.01em] text-foreground/90">
                  {word}
                </span>
              ) : (
                word
              )}
              {i < captionWords.length - 1 ? " " : ""}
            </span>
          );
        })}
      </p>
    );
  };

  // Reduced motion: display all words directly in clean static layout, no pin or flying effect
  if (reducedMotion) {
    return (
      <section
        aria-label={ariaLabel ?? label ?? "Over Daan"}
        className={cn("relative py-[var(--section-space)] text-foreground", className)}
      >
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          {monogram && (
            <p className="mb-[clamp(1rem,2vw,1.5rem)] font-serif text-[length:var(--text-h3)] italic leading-none opacity-80">
              {monogram}
            </p>
          )}
          {label && (
            <p className="mb-[clamp(1.5rem,3vw,2.5rem)] font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">
              {label}
            </p>
          )}
          <h2 className="m-0 flex flex-col items-center gap-3 text-center">
            {cleanWords.map((word) => (
              <span
                key={word}
                className={cn(
                  "block font-[family-name:var(--font-heading)] font-extrabold uppercase leading-[0.9] tracking-[var(--heading-tracking)] text-foreground [font-stretch:78%]",
                  wordSizeClass(word),
                )}
              >
                {word}
              </span>
            ))}
          </h2>
          {caption && <div className="mt-10">{renderCaption()}</div>}
        </div>
      </section>
    );
  }

  const sectionHeight = `${Math.max(320, 110 + cleanWords.length * 105)}svh`;

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? label ?? "Over Daan"}
      style={{ height: sectionHeight }}
      className={cn("relative w-full text-foreground", className)}
    >
      <div className="sticky top-0 flex h-svh w-full flex-col items-center justify-between overflow-hidden px-[var(--gutter)] py-[clamp(3.25rem,8svh,5.5rem)]">
        {/* Subtle radial red ambient light matching the hero's tone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,color-mix(in_srgb,var(--primary)_11%,transparent)_0%,transparent_72%)]"
        />

        {/* Top header: preserves existing monogram + label identity */}
        <div className="relative z-20 flex flex-col items-center text-center">
          {monogram && (
            <p className="mb-3 font-serif text-[length:var(--text-h3)] italic leading-none opacity-80">
              {monogram}
            </p>
          )}
          {label && (
            <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">
              {label}
            </p>
          )}
        </div>

        {/* Center 3D typography stage */}
        <div className="pointer-events-none relative z-10 flex w-full flex-1 items-center justify-center">
          <h2 className="sr-only">{cleanWords.join(" — ")}</h2>
          <div
            aria-hidden="true"
            className="pointer-events-none relative flex h-full w-full items-center justify-center [perspective:1100px] [transform-style:preserve-3d]"
          >
            {phases.map((phase, wIdx) => (
              <div
                key={phase.word}
                ref={(el) => {
                  wordRefs.current[wIdx] = el;
                }}
                style={{ visibility: wIdx === 0 ? "visible" : "hidden" }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center [transform-style:preserve-3d]"
              >
                <div
                  className={cn(
                    "flex max-w-full flex-nowrap items-center justify-center whitespace-nowrap font-[family-name:var(--font-heading)] font-extrabold uppercase leading-[0.9] tracking-[var(--heading-tracking)] text-foreground [font-stretch:78%] [transform-style:preserve-3d]",
                    phase.sizeClass,
                  )}
                >
                  {phase.letters.map((spec, cIdx) =>
                    spec.isSpace ? (
                      <span key={spec.key} className="inline-block w-[0.26em]" />
                    ) : (
                      <span
                        key={spec.key}
                        ref={(el) => {
                          if (!letterRefs.current[wIdx]) letterRefs.current[wIdx] = [];
                          letterRefs.current[wIdx][cIdx] = el;
                        }}
                        className="inline-block will-change-transform"
                      >
                        {spec.char}
                      </span>
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom minimal step indicator + preserved original statement */}
        <div className="relative z-20 flex w-full max-w-[var(--max-w)] flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-4">
            <span
              ref={counterRef}
              className="min-w-[3.4em] font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] tabular-nums text-muted-foreground"
            >
              {`01 / ${String(cleanWords.length).padStart(2, "0")}`}
            </span>
            <div className="relative h-px w-24 overflow-hidden bg-foreground/15 sm:w-36">
              <div
                ref={progressBarRef}
                style={{ transform: "scaleX(0)" }}
                className="h-full w-full origin-left bg-primary will-change-transform"
              />
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {cleanWords.map((word, i) => (
                <span
                  key={word}
                  ref={(el) => {
                    dotRefs.current[i] = el;
                  }}
                  style={{
                    opacity: i === 0 ? 1 : 0.28,
                    transform: i === 0 ? "scale(1.35)" : "scale(1)",
                  }}
                  className="size-1.5 rounded-full bg-primary transition-[opacity,transform] duration-300"
                />
              ))}
            </div>
          </div>
          {renderCaption()}
        </div>
      </div>
    </section>
  );
};

export default ScrollTypography3D;
