"use client";

import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { FilmWaves, waveGlsl } from "@/components/kit/filmWaves";
import { frameBudget } from "@/components/kit/frameBudget";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import DaanVisualsLensLogo from "@/components/ui/DaanVisualsLensLogo";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Action = { text: string; href: string };

type ScreenWellHeroProps = {
  eyebrow?: string;
  title?: string;
  serifTitle?: string;
  primaryButton?: Action;
  secondaryButton?: Action;
  marquee?: string[];
  screens?: string[];
  length?: number;
  ariaLabel?: string;
  className?: string;
  titleClassName?: string;
  introDelay?: number;
};

const DEFAULT_SCREENS = [
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389411-kdkqdsus.mp4",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389410-nops230m.jpg",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980800337-6z5cch1z.mp4",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980174829-ozi3rc61.mp4",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389411-kdkqdsus.mp4",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980174829-ozi3rc61.mp4",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389410-nops230m.jpg",
];

const RADIUS = 5;
const FILL = 0.78;
const RING_GAP = 0.42;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

function makeRoundedMask() {
  const w = 640;
  const h = 400;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.roundRect(2, 2, w - 4, h - 4, 18);
  ctx.fill();
  return new THREE.CanvasTexture(canvas);
}

function makeCurvedScreen(width: number, height: number) {
  const geometry = new THREE.PlaneGeometry(width, height, 32, 16);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const phi = pos.getX(i) / RADIUS;
    pos.setX(i, Math.sin(phi) * RADIUS);
    pos.setZ(i, RADIUS - Math.cos(phi) * RADIUS);
  }
  geometry.computeBoundingSphere();
  return geometry;
}

const ScreenWellHero = ({
  eyebrow = "Beeld dat blijft hangen.",
  title = "DaanVisuals",
  serifTitle = "Videograaf",
  primaryButton = { text: "Plan een kennismaking", href: "#contact-form-portrait" },
  secondaryButton = { text: "Bekijk portfolio", href: "#portfolio" },
  marquee = ["Voor anderen een beeld", "Voor ons een cinematisch verhaal"],
  screens = DEFAULT_SCREENS,
  length = 3,
  ariaLabel = "Videografie video tunnel hero",
  className,
  titleClassName,
}: ScreenWellHeroProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  // Intro finished flag (flipped once, never per frame)
  const [introFinished, setIntroFinished] = useState(false);
  const [isMobileDevice, setIsMobileDevice] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  // Direct DOM refs for zero-re-render 60/120fps animations
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const group1Ref = useRef<HTMLDivElement>(null);
  const group2Ref = useRef<HTMLDivElement>(null);
  const group3Ref = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLImageElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);

  const logoScrollRefs = useMemo(
    () => ({
      group1: group1Ref,
      group2: group2Ref,
      group3: group3Ref,
      wordmark: wordmarkRef,
      flare: flareRef,
    }),
    []
  );

  // Load-intro state kept strictly in a ref so the unified rAF loop blends it cleanly into scroll
  const introRef = useRef({
    active: false,
    startTime: 0,
    durationMs: 2300,
    snapAtMs: 1800,
    g1Rot: 0,
    g2Rot: 0,
    g3Rot: 0,
    wordmarkOpacity: 1,
    wordmarkScale: 1,
    flareOpacity: 0,
    flareScale: 0.8,
  });
  const skipTriggeredRef = useRef(false);

  const skipIntro = useCallback(() => {
    if (skipTriggeredRef.current) return;
    skipTriggeredRef.current = true;
    introRef.current.active = false;
    try {
      sessionStorage.setItem("dv_intro_played", "true");
    } catch {}
    setIntroFinished(true);
  }, []);

  // 1. INTRO ANIMATION SETUP ON LOAD (max 2.3s, animated via rAF refs — zero per-frame state updates)
  useEffect(() => {
    const isMob = window.innerWidth < 768;
    setIsMobileDevice(isMob);

    let hasSeen = false;
    try {
      hasSeen = sessionStorage.getItem("dv_intro_played") === "true";
    } catch {}

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyScrolled = window.scrollY > 4;

    if (hasSeen || prefersReducedMotion || alreadyScrolled) {
      skipIntro();
      return;
    }

    const intro = introRef.current;
    intro.active = true;
    intro.startTime = performance.now();
    intro.durationMs = isMob ? 1600 : 2300;
    intro.snapAtMs = isMob ? 1200 : 1800;
    intro.wordmarkOpacity = 0;
    intro.wordmarkScale = 0.94;
    intro.flareOpacity = 0;
    intro.flareScale = 0.8;

    const handleSkipEvent = () => {
      skipIntro();
    };

    window.addEventListener("wheel", handleSkipEvent, { passive: true, once: true });
    window.addEventListener("touchmove", handleSkipEvent, { passive: true, once: true });
    window.addEventListener("click", handleSkipEvent, { once: true });
    window.addEventListener("keydown", handleSkipEvent, { once: true });

    return () => {
      window.removeEventListener("wheel", handleSkipEvent);
      window.removeEventListener("touchmove", handleSkipEvent);
      window.removeEventListener("click", handleSkipEvent);
      window.removeEventListener("keydown", handleSkipEvent);
    };
  }, [skipIntro]);

  // THREE.JS CANVAS & DAMPED SCROLL FLY-THROUGH
  useEffect(() => {
    const host = canvasHostRef.current;
    const section = sectionRef.current;
    if (!host || !section) return;

    const isMobile = window.innerWidth < 768;
    const perRing = isMobile ? 9 : 12;
    const ringCount = isMobile ? 12 : 15;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const slotAngle = (Math.PI * 2) / perRing;
    const panelW = RADIUS * slotAngle * FILL;
    const panelH = panelW / 1.6;
    const ringStep = panelH * (1 + RING_GAP);
    const topY = 0;
    const floorY = topY - ringCount * ringStep - 0.6;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    const tone = new THREE.Color(0x090809);
    const bg = getComputedStyle(section).backgroundColor;
    if (bg && bg.startsWith("rgb(")) tone.setStyle(bg);

    const budget = frameBudget();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(tone, 1);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(tone, 3, 26);
    const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 80);

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(RADIUS + 0.05, RADIUS + 0.05, topY - floorY + 4, 48, 1, true),
      new THREE.MeshBasicMaterial({ color: tone, side: THREE.BackSide, depthTest: false })
    );
    shaft.position.y = (topY + floorY) / 2;
    shaft.renderOrder = 0;
    scene.add(shaft);

    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");
    const videos: HTMLVideoElement[] = [];
    const textureByUrl = new Map<string, THREE.Texture>();
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    let visible = true;

    const isVideoUrl = (src: string) =>
      /\.(mp4|webm|mov)(\?|$)/i.test(src) || src.startsWith("video://");

    // Deduplicate & preload every unique video/image URL once so tunnel playback is stutter-free
    for (const src of new Set(screens)) {
      let t: THREE.Texture;
      if (isVideoUrl(src)) {
        const video = document.createElement("video");
        video.src = src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "auto";
        video.crossOrigin = "anonymous";
        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        video.setAttribute("webkit-playsinline", "");
        video.addEventListener(
          "loadedmetadata",
          () => {
            if (video.duration && isFinite(video.duration)) {
              video.currentTime = Math.random() * Math.min(4, video.duration);
            }
          },
          { once: true }
        );
        const startVideo = () => {
          if (visible && !document.hidden) {
            video.play().catch(() => {});
          }
        };
        video.addEventListener("canplay", startVideo, { once: true });
        video.load();
        startVideo();
        videos.push(video);
        t = new THREE.VideoTexture(video);
        t.minFilter = THREE.LinearFilter;
        t.magFilter = THREE.LinearFilter;
        t.generateMipmaps = false;
      } else {
        t = textureLoader.load(src, undefined, undefined, () => {});
      }
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = maxAnisotropy;
      textureByUrl.set(src, t);
    }

    const baseTextures = screens.map((src) => textureByUrl.get(src)!);
    const uniqueTextures = new Set(textureByUrl.values());
    const sharedMaterials = new Map<THREE.Texture, THREE.MeshBasicMaterial>();

    const filmWaves = new FilmWaves();
    filmWaves.setScale({ speed: 1.5, wavelength: 0.42, height: 0.08, reach: 0.22, drag: 0.009, spacing: 0.05, fullSpeed: 4.5 });
    const press = { uAspect: { value: 1 }, ...filmWaves.uniforms };
    const addWave = (material: THREE.MeshBasicMaterial) => {
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, press);
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", `#include <common>\nuniform float uAspect;\n${waveGlsl}`)
          .replace(
            "#include <project_vertex>",
            `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
            vec4 flat_ = projectionMatrix * mvPosition;
            vec2 sp = flat_.xy / flat_.w * vec2(uAspect, 1.0);
            mvPosition.z += waveHeight(sp);
            vec4 clip = projectionMatrix * mvPosition;
            clip.xy += waveDrag(sp) * vec2(1.0 / uAspect, 1.0) * clip.w;
            gl_Position = clip;`
          );
      };
    };

    const geometry = makeCurvedScreen(panelW, panelH);
    const roundedMask = makeRoundedMask();
    const materials: THREE.MeshBasicMaterial[] = [];
    const rings: THREE.Group[] = [];

    const siteAt: number[][] = [];
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let ring = 0; ring < ringCount && baseTextures.length; ring++) {
      const row: number[] = [];
      for (let slot = 0; slot < perRing; slot++) {
        const banned = new Set<number>();
        if (slot > 0) banned.add(row[slot - 1]);
        if (slot === perRing - 1) banned.add(row[0]);
        const above = siteAt[ring - 1];
        if (above) {
          const k = ring % 2 === 1 ? [slot, slot + 1] : [slot - 1, slot];
          k.forEach((j) => banned.add(above[(j + perRing) % perRing]));
        }
        const options = baseTextures.map((_, i) => i).filter((i) => !banned.has(i));
        const pool = options.length ? options : baseTextures.map((_, i) => i);
        row.push(pool[Math.floor(rand() * pool.length)]);
      }
      siteAt.push(row);
    }

    for (let ring = 0; ring < siteAt.length; ring++) {
      const group = new THREE.Group();
      group.position.y = topY - ring * ringStep - panelH / 2;
      for (let slot = 0; slot < perRing; slot++) {
        const base = baseTextures[siteAt[ring][slot]];
        const isVideo = base instanceof THREE.VideoTexture;
        let material = isVideo ? sharedMaterials.get(base) : undefined;
        if (!material) {
          const map = isVideo ? base : base.clone();
          if (!isVideo) {
            map.repeat.set(1, 0.72);
            map.offset.set(0, 0.28 * hash(ring * 31 + slot));
          }
          material = new THREE.MeshBasicMaterial({ map, alphaMap: roundedMask, color: 0xffffff, transparent: true, depthTest: false, depthWrite: false });
          addWave(material);
          materials.push(material);
          if (isVideo) sharedMaterials.set(base, material);
        }
        const mesh = new THREE.Mesh(geometry, material);
        const a = slotAngle * slot + (ring % 2) * (slotAngle / 2);
        mesh.position.set(Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS);
        mesh.lookAt(0, 0, 0);
        mesh.renderOrder = 10;
        mesh.userData.phase = ring * 1.7 + a * 3;
        mesh.userData.still = !isVideo;
        group.add(mesh);
      }
      scene.add(group);
      rings.push(group);
    }

    const twist = rings.map((_, i) => (i % 2 === 0 ? 1 : -1) * (0.25 + (i / ringCount) * 0.35));
    let lastCopy = "";
    let lastFade = "";
    let lastOverlayVis = "";
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const hover = new THREE.Vector2(9, 9);
    const canvasEl = renderer.domElement;

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      const rect = canvasEl.getBoundingClientRect();
      hover.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5) * budget.scale());
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      press.uAspect.value = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const smoothstep = (v: number, a: number, b: number) => {
      const t = range(v, a, b);
      return t * t * (3 - 2 * t);
    };
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const progressFromScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? clamp01(-rect.top / total) : 0;
    };

    // Start damped progress at current scroll position (handles reloads mid-page cleanly)
    let smoothP = progressFromScroll();

    let raf = 0;
    let last = performance.now();
    const syncVideos = () => videos.forEach((v) => (visible && !document.hidden ? v.play().catch(() => {}) : v.pause()));
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncVideos();
    });
    io.observe(section);
    document.addEventListener("visibilitychange", syncVideos);

    let lost = false;
    let lastDrawn = -1;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      const targetP = progressFromScroll();

      // Damped scrub/lerp (~0.8s settle time: tau ≈ 0.19s -> ~98.4% settled in 0.8s), symmetric forward & back
      if (prefersReducedMotion) {
        smoothP = targetP;
      } else {
        const diff = targetP - smoothP;
        if (Math.abs(diff) < 0.00015) {
          smoothP = targetP;
        } else {
          const damp = 1 - Math.exp(-dt * 5.2);
          smoothP += diff * damp;
        }
      }

      // Advance or smoothly settle the initial load intro (zero per-frame React state updates)
      const intro = introRef.current;
      if (intro.active && targetP > 0.002) {
        skipIntro();
      }
      if (intro.active) {
        const elapsed = now - intro.startTime;
        if (elapsed < intro.snapAtMs) {
          const t = elapsed / 1000;
          const easeOut = 1 - Math.pow(1 - elapsed / intro.snapAtMs, 3);
          intro.g1Rot = t * 45 * (1 - easeOut * 0.4);
          intro.g2Rot = -t * 95 * (1 - easeOut * 0.4);
          intro.g3Rot = t * 120 * (1 - easeOut * 0.4);
          intro.wordmarkOpacity = clamp01(elapsed / (intro.snapAtMs * 0.7));
          intro.wordmarkScale = 0.94 + 0.06 * easeOut;
          intro.flareOpacity = 0;
          intro.flareScale = 0.8;
        } else if (elapsed < intro.durationMs) {
          intro.g1Rot *= 1 - Math.min(1, dt * 10);
          intro.g2Rot *= 1 - Math.min(1, dt * 10);
          intro.g3Rot *= 1 - Math.min(1, dt * 10);
          intro.wordmarkOpacity = 1;
          intro.wordmarkScale = 1;
          const fp = (elapsed - intro.snapAtMs) / (intro.durationMs - intro.snapAtMs);
          if (fp < 0.4) {
            intro.flareOpacity = fp / 0.4;
            intro.flareScale = 0.8 + (fp / 0.4) * 0.6;
          } else {
            intro.flareOpacity = Math.max(0, 1 - (fp - 0.4) / 0.6);
            intro.flareScale = 1.4 + (fp - 0.4) * 0.8;
          }
        } else {
          skipIntro();
        }
      } else {
        // Smoothly damp any leftover load-intro offsets to neutral when user interrupts with scroll
        const settle = 1 - Math.exp(-dt * 10);
        intro.g1Rot = Math.abs(intro.g1Rot) < 0.05 ? 0 : intro.g1Rot * (1 - settle);
        intro.g2Rot = Math.abs(intro.g2Rot) < 0.05 ? 0 : intro.g2Rot * (1 - settle);
        intro.g3Rot = Math.abs(intro.g3Rot) < 0.05 ? 0 : intro.g3Rot * (1 - settle);
        intro.wordmarkOpacity = Math.abs(1 - intro.wordmarkOpacity) < 0.005 ? 1 : intro.wordmarkOpacity + (1 - intro.wordmarkOpacity) * settle;
        intro.wordmarkScale = Math.abs(1 - intro.wordmarkScale) < 0.002 ? 1 : intro.wordmarkScale + (1 - intro.wordmarkScale) * settle;
        intro.flareOpacity = intro.flareOpacity < 0.005 ? 0 : intro.flareOpacity * (1 - settle);
      }

      // 2. PINNED 150% VIEWPORT HEIGHT LOGO -> VIDEO TUNNEL CROSSFADE
      const scrollDist = Math.max(1, section.offsetHeight - window.innerHeight);
      const logoEndP = Math.min(0.68, (window.innerHeight * 1.5) / scrollDist);
      const logoP = clamp01(smoothP / logoEndP);
      const z = easeInOutCubic(logoP);

      // Wordmark "DaanVisuals" fades FIRST (transform & opacity only, no blur)
      const wordmarkAlpha = (1 - smoothstep(logoP, 0.04, 0.3)) * intro.wordmarkOpacity;
      const wordmarkScale = (1 + z * 0.42) * intro.wordmarkScale;

      // Backdrop crossfades early so the live tunnel is visible while the logo is still zooming (never a black gap)
      const backdropAlpha = 1 - smoothstep(logoP, 0.0, 0.56);

      // Strictly 3 ring groups — continuous ease-in-out zoom + subtle rotation + staggered fade AFTER wordmark
      const g1Scale = 1 + z * 1.9;
      const g1Rot = z * 14 + intro.g1Rot;
      const g1Alpha = 1 - smoothstep(logoP, 0.22, 0.72);

      const g2Scale = 1 + z * 3.1;
      const g2Rot = -z * 20 + intro.g2Rot;
      const g2Alpha = 1 - smoothstep(logoP, 0.3, 0.84);

      const g3Scale = 1 + z * 4.6;
      const g3Rot = z * 12 + intro.g3Rot;
      const g3Alpha = 1 - smoothstep(logoP, 0.38, 0.96);

      // Toggle visibility without unmounting so scroll-back never hitches
      const overlayVis = logoP < 0.999 ? "visible" : "hidden";
      if (overlayRef.current && overlayVis !== lastOverlayVis) {
        lastOverlayVis = overlayVis;
        overlayRef.current.style.visibility = overlayVis;
      }

      if (overlayVis === "visible") {
        if (backdropRef.current) {
          backdropRef.current.style.opacity = backdropAlpha.toFixed(4);
        }
        if (group1Ref.current) {
          group1Ref.current.style.transform = `translate3d(0, 0, 0) scale(${g1Scale.toFixed(4)}) rotate(${g1Rot.toFixed(3)}deg)`;
          group1Ref.current.style.opacity = g1Alpha.toFixed(4);
        }
        if (group2Ref.current) {
          group2Ref.current.style.transform = `translate3d(0, 0, 0) scale(${g2Scale.toFixed(4)}) rotate(${g2Rot.toFixed(3)}deg)`;
          group2Ref.current.style.opacity = g2Alpha.toFixed(4);
        }
        if (group3Ref.current) {
          group3Ref.current.style.transform = `translate3d(0, 0, 0) scale(${g3Scale.toFixed(4)}) rotate(${g3Rot.toFixed(3)}deg)`;
          group3Ref.current.style.opacity = g3Alpha.toFixed(4);
        }
        if (wordmarkRef.current) {
          wordmarkRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${wordmarkScale.toFixed(4)})`;
          wordmarkRef.current.style.opacity = wordmarkAlpha.toFixed(4);
        }
        if (flareRef.current) {
          const flareOut = intro.flareOpacity * (1 - smoothstep(logoP, 0.0, 0.12));
          flareRef.current.style.transform = `translate3d(0, 0, 0) scale(${intro.flareScale.toFixed(4)})`;
          flareRef.current.style.opacity = flareOut.toFixed(4);
        }
        if (promptRef.current) {
          const promptAlpha = 1 - smoothstep(logoP, 0.0, 0.14);
          promptRef.current.style.transform = `translate3d(-50%, ${(z * 16).toFixed(2)}px, 0)`;
          promptRef.current.style.opacity = promptAlpha.toFixed(4);
        }
      }

      // Hero text & buttons emerge gracefully as the outer ring finishes clearing the viewport
      const heroTextProgress = smoothstep(smoothP, logoEndP * 0.72, Math.min(0.92, logoEndP + 0.24));
      const copyScale = (0.94 + 0.06 * heroTextProgress).toFixed(4);
      const copyAlpha = heroTextProgress.toFixed(4);
      const copyVis = heroTextProgress > 0.01 ? "visible" : "hidden";

      if (copyRef.current && copyScale + copyAlpha + copyVis !== lastCopy) {
        lastCopy = copyScale + copyAlpha + copyVis;
        copyRef.current.style.transform = `translate3d(0, 0, 0) scale(${copyScale})`;
        copyRef.current.style.opacity = copyAlpha;
        copyRef.current.style.visibility = copyVis;
      }

      for (let i = 0; i < rings.length; i++) rings[i].rotation.y = smoothP * twist[i];

      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 3));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 3));

      const camY = THREE.MathUtils.lerp(topY + 3.2, floorY + 2.9, smoothP);
      camera.position.set(pointer.x * 0.35, camY, pointer.y * 0.35);
      const roll = smoothP * 1.5;
      camera.up.set(Math.sin(roll), 0, -Math.cos(roll));
      camera.lookAt(pointer.x * 0.9, camY - 10, pointer.y * 0.9);

      for (const ring of rings) {
        for (const child of ring.children) {
          const mesh = child as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
          if (!mesh.userData.still) continue;
          mesh.material.map!.offset.y = 0.28 * (0.5 + 0.5 * Math.sin(mesh.userData.phase + smoothP * 14));
        }
      }

      const onCanvas = Math.abs(hover.x) <= 1 && Math.abs(hover.y) <= 1;
      filmWaves.update(now, hover.x * press.uAspect.value, hover.y, onCanvas);

      if (!lost) renderer.render(scene, camera);

      const fadeValue = (0.55 * smoothstep(smoothP, 0.86, 1)).toFixed(4);
      if (fadeRef.current && fadeValue !== lastFade) {
        lastFade = fadeValue;
        fadeRef.current.style.opacity = fadeValue;
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncVideos);
      materials.forEach((m) => {
        if (m.map && !uniqueTextures.has(m.map)) m.map.dispose();
        m.dispose();
      });
      uniqueTextures.forEach((t) => t.dispose());
      videos.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      geometry.dispose();
      roundedMask.dispose();
      shaft.geometry.dispose();
      shaft.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [screens, skipIntro]);

  return (
    <section
      ref={sectionRef}
      className={cn("relative bg-background text-foreground", className)}
      style={{ height: `${Math.max(2.5, length + 0.5) * 100}svh` }}
      aria-label={ariaLabel || title}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* Three.js 3D Video Tunnel Canvas */}
        <div ref={canvasHostRef} className="absolute inset-0 z-0" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--primary-cta)_18%,transparent)_0%,color-mix(in_srgb,var(--background)_65%,transparent)_48%,var(--background)_100%)]" />
        <div ref={fadeRef} className="pointer-events-none absolute inset-0 z-15 bg-background opacity-0" />

        {/* --- LENS APERTURE INTRO OVERLAY (Permanently mounted for stutter-free forward & reverse scrub) --- */}
        <div
          ref={overlayRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center"
        >
          {/* Separate crossfading backdrop so the live video tunnel glows through while the logo zooms */}
          <div
            ref={backdropRef}
            className="pointer-events-none absolute inset-0 bg-background"
            style={{ willChange: "opacity" }}
          />

          {/* Center Lens Aperture Logo (3 GPU-composited ring groups + wordmark) */}
          <div className="relative z-10 flex items-center justify-center">
            <DaanVisualsLensLogo
              size={isMobileDevice ? "clamp(260px, 75vw, 360px)" : "clamp(340px, 42vw, 560px)"}
              isMobile={isMobileDevice}
              scrollRefs={logoScrollRefs}
            />
          </div>

          {/* Scroll Indicator Prompt */}
          {!introFinished && (
            <div
              ref={promptRef}
              className="absolute bottom-8 left-1/2 z-10 flex flex-col items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-widest animate-pulse"
              style={{ transform: "translate3d(-50%, 0, 0)", willChange: "transform, opacity" }}
            >
              <span>Scroll of tik om af te spelen</span>
              <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          )}
        </div>

        {/* --- HERO COPY & BUTTONS (Fades in smoothly through/after the lens) --- */}
        <div
          ref={copyRef}
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-5 text-center opacity-0"
          style={{ willChange: "transform, opacity", visibility: "hidden" }}
        >
          <div className="mx-auto flex max-w-[90vw] flex-col items-center">
            {eyebrow && (
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-current"
                delay={0.1}
                inViewMargin="0px"
                className="mb-3 w-fit max-w-full"
              >
                <p className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-primary-cta">
                  {eyebrow}
                </p>
              </ColorBlockReveal>
            )}

            {title && (
              <h1
                className={cn(
                  "text-balance text-[length:min(calc(var(--text-display)*1.25),13vw)] font-[800] uppercase leading-[0.86] tracking-[-0.02em] text-foreground [filter:drop-shadow(0_12px_45px_color-mix(in_srgb,var(--background)_90%,transparent))]",
                  titleClassName
                )}
              >
                {title}
              </h1>
            )}

            {serifTitle && (
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-current"
                delay={0.3}
                inViewMargin="0px"
                className="mt-2 w-fit max-w-full pb-1"
              >
                <p className="font-serif text-[length:var(--text-h3)] font-normal italic leading-[1.1] text-foreground/85">
                  {serifTitle}
                </p>
              </ColorBlockReveal>
            )}

            {marquee && marquee.length > 0 && (
              <p className="mt-3 text-[length:var(--text-small)] text-muted-foreground uppercase tracking-wider font-mono">
                {marquee.join(" · ")}
              </p>
            )}

            {(primaryButton || secondaryButton) && (
              <div className="pointer-events-auto mt-6 flex flex-wrap items-center justify-center gap-3">
                {primaryButton && (
                  <a href={primaryButton.href} className="btn-primary">
                    {primaryButton.text}
                  </a>
                )}
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary">
                    {secondaryButton.text}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScreenWellHero;
