"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowRight, ChevronDown } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type VideoTunnelMedia = {
  video?: string;
  poster?: string;
  title?: string;
};

export type VideoTunnelHeroProps = {
  logoUrl?: string;
  headline?: string;
  buttonText?: string;
  buttonHref?: string;
  media?: VideoTunnelMedia[];
  length?: number;
  className?: string;
};

const DEFAULT_LOGO_URL = "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797982180438-mbwca4og.png";

const DEFAULT_MEDIA: VideoTunnelMedia[] = [
  {
    video: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980174829-ozi3rc61.mp4",
    poster: "https://visualsofdaan.nl/media/artiest/yellowclaw.jpg",
    title: "Yellow Claw Live"
  },
  {
    video: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980800337-6z5cch1z.mp4",
    poster: "https://visualsofdaan.nl/media/artiest/lies.jpg",
    title: "Lies Studio"
  },
  {
    video: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980971791-l3uaoo14.mp4",
    poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
    title: "Cinematic Festival"
  },
  {
    video: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980671409-w95rxeg3.mp4",
    poster: "https://visualsofdaan.nl/media/artiest/russo-hello.jpg",
    title: "Russo Performance"
  },
  {
    video: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980848104-88et9gdd.mp4",
    poster: "https://visualsofdaan.nl/media/artiest/marcfloor-tivoli.jpg",
    title: "Marc Floor Tivoli"
  },
  {
    video: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980315182-wpndhos9.mp4",
    poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
    title: "Aftermovie Atmosphere"
  },
  {
    video: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980733626-f2vsc3z2.mp4",
    poster: "https://visualsofdaan.nl/media/artiest/nordin-dior.jpg",
    title: "Nordin Dior Show"
  },
  {
    video: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980174829-ozi3rc61.mp4",
    poster: "https://visualsofdaan.nl/media/artiest/smeltkroes-hoogeveen.jpg",
    title: "Smeltkroes Concert"
  }
];

const RADIUS = 4.8;
const FILL = 0.82;
const RING_GAP = 0.38;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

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
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(4, 4, w - 8, h - 8, 20);
  } else {
    ctx.rect(4, 4, w - 8, h - 8);
  }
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

export default function VideoTunnelHero({
  logoUrl = DEFAULT_LOGO_URL,
  headline = "Beelden die blijven hangen",
  buttonText = "Bekijk mijn werk",
  buttonHref = "#portfolio",
  media = DEFAULT_MEDIA,
  length = 4.5,
  className
}: VideoTunnelHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const logoWrapperRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const endContentRef = useRef<HTMLDivElement>(null);
  const endVideoRef = useRef<HTMLVideoElement>(null);
  const endOverlayRef = useRef<HTMLDivElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const host = canvasHostRef.current;
    const section = sectionRef.current;
    if (!host || !section) return;

    const isMobile = window.innerWidth < 768;
    const perRing = isMobile ? 8 : 12;
    const ringCount = isMobile ? 10 : 15;

    const slotAngle = (Math.PI * 2) / perRing;
    const panelW = RADIUS * slotAngle * FILL;
    const panelH = panelW / 1.6;
    const ringStep = panelH * (1 + RING_GAP);
    const topY = 0;
    const floorY = topY - ringCount * ringStep - 0.5;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const darkBgColor = new THREE.Color(0x060608);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(darkBgColor, 1);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060608, 0.045);
    const camera = new THREE.PerspectiveCamera(60, host.clientWidth / host.clientHeight, 0.05, 100);

    // Inner shaft wall to catch subtle light reflections
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(RADIUS + 0.1, RADIUS + 0.1, topY - floorY + 6, 48, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x060608, side: THREE.BackSide, depthTest: false })
    );
    shaft.position.y = (topY + floorY) / 2;
    scene.add(shaft);

    // Prepare textures from media items
    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");
    const videos: HTMLVideoElement[] = [];

    const baseTextures = media.map((item) => {
      let t: THREE.Texture;
      if (item.video) {
        const v = document.createElement("video");
        v.src = item.video;
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.preload = "auto";
        v.crossOrigin = "anonymous";
        v.addEventListener("loadedmetadata", () => {
          if (v.duration && isFinite(v.duration)) {
            v.currentTime = Math.random() * Math.min(4, v.duration);
          }
        });
        videos.push(v);
        t = new THREE.VideoTexture(v);
      } else if (item.poster) {
        t = textureLoader.load(item.poster);
      } else {
        t = new THREE.Texture();
      }
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    });

    const geometry = makeCurvedScreen(panelW, panelH);
    const roundedMask = makeRoundedMask();
    const materials: THREE.MeshBasicMaterial[] = [];
    const rings: THREE.Group[] = [];

    let seed = 42;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

    for (let ring = 0; ring < ringCount; ring++) {
      const group = new THREE.Group();
      group.position.y = topY - ring * ringStep - panelH / 2;

      for (let slot = 0; slot < perRing; slot++) {
        const mediaIdx = Math.floor(rand() * baseTextures.length);
        const tex = baseTextures[mediaIdx] || baseTextures[0];
        const isVideo = tex instanceof THREE.VideoTexture;

        const material = new THREE.MeshBasicMaterial({
          map: tex,
          alphaMap: roundedMask,
          color: 0xffffff,
          transparent: true,
          depthTest: true
        });
        materials.push(material);

        const mesh = new THREE.Mesh(geometry, material);
        const angle = slotAngle * slot + (ring % 2) * (slotAngle / 2);
        mesh.position.set(Math.cos(angle) * RADIUS, 0, Math.sin(angle) * RADIUS);
        mesh.lookAt(0, 0, 0);
        mesh.userData = { ring, slot, isVideo };
        group.add(mesh);
      }
      scene.add(group);
      rings.push(group);
    }

    // Twist factors for each ring
    const twist = rings.map((_, i) => (i % 2 === 0 ? 1.2 : -1.2) * (0.3 + (i / ringCount) * 0.4));

    let pointerX = 0;
    let pointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetPointerX = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const handleResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    handleResize();
    const ro = new ResizeObserver(handleResize);
    ro.observe(host);

    const getScrollProgress = () => {
      const rect = section.getBoundingClientRect();
      const totalScroll = rect.height - window.innerHeight;
      if (totalScroll <= 0) return 0;
      return clamp01(-rect.top / totalScroll);
    };

    let currentProgress = 0;
    let targetProgress = 0;
    let rafId = 0;
    let isVisible = true;

    const syncVideoPlayback = () => {
      videos.forEach((v) => {
        if (isVisible && !document.hidden) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    };

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      syncVideoPlayback();
    });
    io.observe(section);
    document.addEventListener("visibilitychange", syncVideoPlayback);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      targetProgress = getScrollProgress();
      // Smooth lerping for silky progress changes
      currentProgress += (targetProgress - currentProgress) * 0.1;

      // Pointer smoothing
      pointerX += (targetPointerX - pointerX) * 0.05;
      pointerY += (targetPointerY - pointerY) * 0.05;

      // 1. Logo Scaling & Position (0% to 25%)
      // 0% -> centered large logo
      // 25% -> scaled down to top-left nav logo position
      if (logoWrapperRef.current) {
        const logoT = clamp01(currentProgress / 0.22);
        // Ease cubic
        const logoEase = 0.5 - 0.5 * Math.cos(logoT * Math.PI);

        const scale = 1 - logoEase * 0.62; // scales down from 1 to 0.38
        const viewportW = window.innerWidth;
        const viewportH = window.innerHeight;

        // Target coordinates: top left nav logo spot (e.g. padding ~1rem / gutter)
        const targetX = -(viewportW / 2 - (isMobile ? 56 : 80));
        const targetY = -(viewportH / 2 - 40);

        const currentX = logoEase * targetX;
        const currentY = logoEase * targetY;

        logoWrapperRef.current.style.transform = `translate(calc(-50% + ${currentX}px), calc(-50% + ${currentY}px)) scale(${scale})`;

        // Fade navbar logo in seamlessly as hero logo docks in top-left position
        const navLogoAnchor = document.querySelector<HTMLElement>("a[data-nav-chrome]");
        if (navLogoAnchor) {
          const navOpacity = clamp01((currentProgress - 0.18) / 0.06);
          navLogoAnchor.style.opacity = navOpacity.toFixed(3);
        }
      }

      // 2. Scroll Indicator fade (0% to 15%)
      if (scrollIndicatorRef.current) {
        const indOpacity = clamp01(1 - currentProgress / 0.12);
        scrollIndicatorRef.current.style.opacity = indOpacity.toFixed(3);
        scrollIndicatorRef.current.style.pointerEvents = indOpacity < 0.05 ? "none" : "auto";
      }

      // 3. Tunnel Canvas Fade-in (0% -> 25%)
      const tunnelOpacity = clamp01((currentProgress - 0.02) / 0.20);
      host.style.opacity = tunnelOpacity.toFixed(3);

      // 4. Camera & Ring travel (25% -> 80%)
      const tunnelT = clamp01((currentProgress - 0.22) / 0.58);
      // Smooth ease for camera travel
      const camY = THREE.MathUtils.lerp(topY + 3.2, floorY + 2.8, tunnelT);
      camera.position.set(pointerX * 0.35, camY, pointerY * 0.35);

      const roll = tunnelT * 1.8;
      camera.up.set(Math.sin(roll), 0, -Math.cos(roll));
      camera.lookAt(pointerX * 0.8, camY - 10, pointerY * 0.8);

      // Twist and rotate rings based on scroll progress
      for (let i = 0; i < rings.length; i++) {
        rings[i].rotation.y = tunnelT * twist[i];
      }

      // 5. End Video Expansion & Text Fade-in (80% -> 100%)
      const endT = clamp01((currentProgress - 0.80) / 0.18);

      if (endOverlayRef.current) {
        endOverlayRef.current.style.opacity = endT.toFixed(3);
      }

      if (endContentRef.current) {
        const contentEase = Math.min(1, Math.max(0, (currentProgress - 0.82) / 0.15));
        endContentRef.current.style.opacity = contentEase.toFixed(3);
        endContentRef.current.style.transform = `translateY(${(1 - contentEase) * 24}px)`;
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncVideoPlayback);
      const navLogoAnchor = document.querySelector<HTMLElement>("a[data-nav-chrome]");
      if (navLogoAnchor) {
        navLogoAnchor.style.opacity = "";
      }
      materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      baseTextures.forEach((t) => t.dispose());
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
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, [media, reducedMotion]);

  if (reducedMotion) {
    return (
      <section className={cn("relative min-h-svh bg-[#060608] text-foreground px-6 py-20 flex flex-col items-center justify-center", className)}>
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <img src={logoUrl} alt="DaanVisuals Logo" className="h-20 w-auto mx-auto object-contain" />
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">{headline}</h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">Cinematische video's en verhalen die bijblijven.</p>
          <div>
            <a href={buttonHref} className="btn-primary inline-flex items-center gap-2">
              {buttonText} <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-12">
            {media.map((item, idx) => (
              <div key={idx} className="relative aspect-video rounded-xl overflow-hidden bg-white/5 border border-white/10 group">
                {item.video ? (
                  <video src={item.video} poster={item.poster} autoPlay muted loop playsInline className="w-full h-full object-cover" />
                ) : (
                  <img src={item.poster} alt={item.title || "Videografie"} className="w-full h-full object-cover" />
                )}
                {item.title && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium text-white">{item.title}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const featuredVideo = media[0]?.video || DEFAULT_MEDIA[0].video;
  const featuredPoster = media[0]?.poster || DEFAULT_MEDIA[0].poster;

  return (
    <section
      ref={sectionRef}
      className={cn("relative bg-[#060608] text-foreground select-none", className)}
      style={{ height: `${Math.max(3, length) * 100}svh` }}
      aria-label="DaanVisuals video tunnel intro"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-[#060608]">
        {/* 3D Canvas Host */}
        <div ref={canvasHostRef} className="absolute inset-0 transition-opacity duration-300" style={{ opacity: 0 }} />

        {/* Ambient Cyan & Violet Glows */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.06)_0%,rgba(168,85,247,0.04)_40%,transparent_70%)]" />

        {/* End Video Fullscreen Zoom Layer */}
        <div ref={endOverlayRef} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out z-10 overflow-hidden">
          {featuredVideo ? (
            <video
              ref={endVideoRef}
              src={featuredVideo}
              poster={featuredPoster}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover filter brightness-[0.45] contrast-[1.08] scale-105 transition-colors duration-1000"
            />
          ) : (
            <img src={featuredPoster} alt="DaanVisuals work" className="w-full h-full object-cover filter brightness-[0.45]" />
          )}
          {/* Subtle electric cyan & violet vignette overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-[#060608]/80" />
          <div className="absolute inset-0 bg-radial-vignette opacity-75" />
        </div>

        {/* Center-to-Nav Scaling Logo */}
        <div
          ref={logoWrapperRef}
          className="absolute left-1/2 top-1/2 z-40 pointer-events-none transform -translate-x-1/2 -translate-y-1/2 transition-colors duration-75 ease-out will-change-transform"
        >
          <img
            src={logoUrl}
            alt="DaanVisuals Logo"
            decoding="async"
            className="h-16 sm:h-20 md:h-24 lg:h-28 w-auto max-w-[85vw] object-contain drop-shadow-[0_0_35px_rgba(0,240,255,0.25)]"
          />
        </div>

        {/* Scroll Indicator (Phase 1) */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-white/70 transition-opacity duration-300 pointer-events-none"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#00f0ff] drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 text-white/80 animate-bounce" />
        </div>

        {/* End Screen Content (Phase 4: Headline & Button) */}
        <div
          ref={endContentRef}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center pointer-events-none opacity-0 transition-colors duration-500 ease-out"
        >
          <div className="max-w-3xl mx-auto space-y-6 pointer-events-auto">
            {/* Electric cyan pill tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00f0ff]/30 bg-[#00f0ff]/10 backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#00f0ff]">DaanVisuals</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.08] [filter:drop-shadow(0_10px_30px_rgba(0,0,0,0.8))]">
              {headline}
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl text-white/85 max-w-xl mx-auto">
              Cinematische video's &amp; verhalen met visuele impact.
            </p>

            <div className="pt-4">
              <a
                href={buttonHref}
                className="relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-medium text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 hover:scale-105 active:scale-95 group"
              >
                <span>{buttonText}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
