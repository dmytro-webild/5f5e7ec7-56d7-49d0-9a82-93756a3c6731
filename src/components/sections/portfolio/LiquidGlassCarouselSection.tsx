import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { ChevronLeft, ChevronRight } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface LiquidGlassGalleryImage {
  image: string;
  alt?: string;
  focalX?: number;
  focalY?: number;
  trimBars?: boolean;
}

export interface LiquidGlassItem {
  image: string;
  fallbackImage?: string;
  title: string;
  subtitle?: string;
  alt?: string;
  href?: string;
  videoSrc?: string;
  posterSrc?: string;
  gallery?: LiquidGlassGalleryImage[];
}

export interface LiquidGlassCarouselSectionProps {
  title?: string;
  serifTitle?: string;
  description?: string;
  eyebrow?: string;
  items?: LiquidGlassItem[];
  wheel?: "horizontal" | "all" | "off";
  lensColor?: string;
  ariaLabel?: string;
  className?: string;
}

const DEFAULT_ITEMS: LiquidGlassItem[] = [
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
    fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
    title: "On Location Shoot",
    subtitle: "Behind The Scenes & Productie",
    alt: "On Location shoot van Daan bij werkbus",
    href: "#contact-form-portrait",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980315182-wpndhos9.mp4#_wi=1",
    posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
    fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
    title: "Monochrome Studio",
    subtitle: "Portret & Creative Directie",
    alt: "Zwart-wit studio portret",
    href: "#contact-form-portrait",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980733626-f2vsc3z2.mp4#_wi=1",
    posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
    fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
    title: "Neon Lighting",
    subtitle: "Sfeerimpressie & Belichting",
    alt: "Neon belicht portret",
    href: "#contact-form-portrait",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980315182-wpndhos9.mp4#_wi=2",
    posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
    fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
    title: "Event Registratie",
    subtitle: "Multi-Camera & Presentatie",
    alt: "Twee videografen met professionele camera's tijdens een evenement op locatie",
    href: "#contact-form-portrait",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389411-kdkqdsus.mp4#_wi=1",
    posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389410-nops230m.jpg",
    fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389410-nops230m.jpg",
    title: "Drone Operations",
    subtitle: "Luchtopnames & Buitenlocatie",
    alt: "Daan bedient drone afstandsbediening op locatie",
    href: "#contact-form-portrait",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389411-kdkqdsus.mp4#_wi=2",
    posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389410-nops230m.jpg",
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
    fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
    title: "Cinematic Showcase",
    subtitle: "Video & Visual Productie",
    alt: "Cinematic video highlight van DaanVisuals",
    href: "#contact-form-portrait",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389411-kdkqdsus.mp4#_wi=3",
    posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
  },
];

const vertexShader = `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragmentShader = `
  #define PI 3.14159265
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform vec2  uCenter;
  uniform float uSizeX;
  uniform float uSizeY;
  uniform float uAspect;
  uniform float uZoom;
  uniform float uDispersion;
  uniform float uGlow;
  uniform float uWhiteGlow;
  uniform float uNovaSize;
  uniform float uBlueRing;
  uniform float uRingRadius;
  uniform float uRingWidth;
  uniform float uShimmer;
  uniform float uShimmerFreq;
  uniform float uShimmerSpeed;
  uniform float uShimmerDepth;
  uniform float uTime;
  uniform float uRimStart;
  uniform float uRimTangential;
  uniform float uRimFreq1;
  uniform float uRimFreq2;
  uniform vec3  uBlueColor;
  uniform float uRimLine;
  uniform float uRimLinePos;
  uniform float uRimLineWidth;
  uniform float uVignette;
  uniform float uVignetteSize;
  uniform float uRotation;
  uniform int   uSamples;
  uniform float uInner;
  const int MAX_SAMPLES = 16;
  vec3 scene(vec2 at) { return texture2D(uTex, vec2((at.x - 0.5) * uInner + 0.5, at.y)).rgb; }
  vec3 discLens(vec2 center, float aspectCorrect, out float outA) {
    vec2 p = (vUv - center);
    p.x *= aspectCorrect;
    float ca = cos(uRotation), sa = sin(uRotation);
    p = mat2(ca, -sa, sa, ca) * p;
    vec2 halfSize = vec2(uSizeX, uSizeY);
    float dist = length(p / halfSize);
    outA = 0.0;
    float maskND = dist;
    if (maskND > 1.0) return vec3(0.0);
    float shapeND = clamp(maskND, 0.0, 1.0);
    float nd = clamp(dist, 0.0, 1.0);
    vec2  offset = vUv - center;
    vec2  radialDir = normalize(offset + 1e-6);
    vec2  tangentDir = vec2(-radialDir.y, radialDir.x);
    float angle = atan(p.y, p.x);
    float pull = uZoom * 0.30 * (nd * nd);
    float rimStrength = smoothstep(uRimStart, 1.0, nd);
    float fluidWave = sin(angle * uRimFreq1) * 0.55 + sin(angle * uRimFreq2) * 0.25;
    float rScreen = (uSizeX + uSizeY) * 0.5;
    vec2  rimOff = tangentDir * fluidWave * rimStrength * rScreen * uRimTangential;
    vec2 baseUV = center + offset * (1.0 - pull) + rimOff;
    float rimMask = smoothstep(0.55, 1.0, nd);
    vec2  dispDir = offset * uDispersion * 0.004 * rimMask;
    int N = uSamples;
    if (N < 2) N = 2;
    if (N > MAX_SAMPLES) N = MAX_SAMPLES;
    vec3 col = vec3(0.0);
    vec3 caW = vec3(0.0);
    for (int i = 0; i < MAX_SAMPLES; i++) {
      if (i >= N) break;
      float t = float(i) / float(N - 1);
      vec2 sUV = baseUV + dispDir * (t - 0.5);
      vec3 s = scene(sUV);
      vec3 w = vec3(
        exp(-pow((t - 0.00) / 0.38, 2.0)),
        exp(-pow((t - 0.50) / 0.38, 2.0)),
        exp(-pow((t - 1.00) / 0.38, 2.0))
      );
      col += s * w;
      caW += w;
    }
    col /= max(caW, vec3(0.001));
    col *= mix(0.91, 1.0, smoothstep(0.0, 0.38, shapeND));
    float r2 = shapeND * shapeND * 0.25;
    float gs = max(uNovaSize * uGlow * 0.003, 0.004);
    float nova = exp(-r2 / gs) + exp(-r2 / (gs * 7.0)) * 0.18;
    nova *= uWhiteGlow * (uGlow / 17.0) * 1.15;
    col += vec3(nova);
    float dC = shapeND * 0.5;
    float tR = clamp(uRingRadius, 0.1, 0.49);
    float rW = max(uRingWidth, 0.003);
    float ring = exp(-pow((dC - tR) / rW, 2.0));
    ring *= uBlueRing * (uGlow / 17.0) * 1.8;
    if (uShimmer > 0.5) ring *= sin(angle * uShimmerFreq + uTime * uShimmerSpeed) * uShimmerDepth + (1.0 - uShimmerDepth);
    float ringAura = exp(-pow((dC - tR) / (rW * 6.0), 2.0)) * 0.28 * uBlueRing * (uGlow / 17.0);
    col += uBlueColor * (ring + ringAura);
    col += vec3(exp(-pow((dC - uRimLinePos) / max(uRimLineWidth, 0.0001), 2.0)) * uRimLine);
    outA = smoothstep(1.0, 0.93, maskND);
    return col;
  }
  void main(){
    vec3 base = scene(vUv);
    vec3 outc = base;
    float a = 0.0;
    vec3 c = discLens(uCenter, uAspect, a);
    outc = mix(outc, c, a);
    if (uVignette > 0.001) {
      vec2 vc = vUv - 0.5;
      vc.x *= uAspect;
      float d = length(vc) / max(uVignetteSize, 0.0001);
      float vig = 1.0 - uVignette * smoothstep(0.5, 1.0, d);
      outc *= clamp(vig, 0.0, 1.0);
    }
    gl_FragColor = vec4(outc, 1.0);
  }
`;

const toColor = (css: string, fallback: string) => {
  if (typeof document === "undefined") return new THREE.Color(fallback);
  const c = document.createElement("canvas");
  c.width = 1;
  c.height = 1;
  const ctx = c.getContext("2d");
  if (!ctx) return new THREE.Color(fallback);
  ctx.fillStyle = fallback;
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
};

const backgroundOf = (element: HTMLElement) => {
  let node: HTMLElement | null = element;
  while (node && node !== document.documentElement) {
    const color = getComputedStyle(node).backgroundColor;
    if (color && color !== "transparent" && color !== "rgba(0, 0, 0, 0)") return color;
    node = node.parentElement;
  }
  return "#090809";
};

const detectSideBarBounds = (image: HTMLImageElement, width: number, height: number): { left: number; right: number } => {
  try {
    const sampleW = Math.min(width, 600);
    const sampleH = Math.max(1, Math.round((height / width) * sampleW));
    const probe = document.createElement("canvas");
    probe.width = sampleW;
    probe.height = sampleH;
    const pctx = probe.getContext("2d", { willReadFrequently: true });
    if (!pctx) return { left: 0, right: width };
    pctx.drawImage(image, 0, 0, sampleW, sampleH);
    const data = pctx.getImageData(0, 0, sampleW, sampleH).data;
    const maxTrim = Math.floor(sampleW * 0.2);
    const rowStart = Math.floor(sampleH * 0.08);
    const rowEnd = Math.ceil(sampleH * 0.92);
    const rowStep = Math.max(1, Math.floor((rowEnd - rowStart) / 40));

    const isBlackColumn = (col: number) => {
      let sum = 0;
      let peak = 0;
      let count = 0;
      for (let y = rowStart; y < rowEnd; y += rowStep) {
        const idx = (y * sampleW + col) * 4;
        const m = Math.max(data[idx], data[idx + 1], data[idx + 2]);
        sum += m;
        if (m > peak) peak = m;
        count++;
      }
      return count > 0 && sum / count < 12 && peak < 28;
    };

    let leftSample = 0;
    while (leftSample < maxTrim && isBlackColumn(leftSample)) leftSample++;
    let rightSample = sampleW - 1;
    while (sampleW - 1 - rightSample < maxTrim && isBlackColumn(rightSample)) rightSample--;

    const scale = width / sampleW;
    const left = leftSample > 0 ? Math.min(Math.round((leftSample + 1) * scale), Math.floor(width * 0.2)) : 0;
    const right =
      rightSample < sampleW - 1
        ? Math.max(Math.round(rightSample * scale), Math.ceil(width * 0.8))
        : width;
    if (right - left < width * 0.5) return { left: 0, right: width };
    return { left, right };
  } catch {
    return { left: 0, right: width };
  }
};

const cropAndFitImage = (
  image: HTMLImageElement,
  cap: number,
  options: { focalX?: number; focalY?: number; trimBars?: boolean }
): { canvas: HTMLCanvasElement; aspect: number } => {
  const width = image.naturalWidth || image.width;
  const height = image.naturalHeight || image.height;
  const bounds = options.trimBars ? detectSideBarBounds(image, width, height) : { left: 0, right: width };
  const trimW = Math.max(1, bounds.right - bounds.left);
  const trimH = Math.max(1, height);
  const srcAspect = trimW / trimH;
  const targetAspect = Math.min(1.4, Math.max(0.75, srcAspect));

  const focalX = Math.max(0, Math.min(1, options.focalX ?? 0.5));
  const focalY = Math.max(0, Math.min(1, options.focalY ?? 0.35));

  let sx = bounds.left;
  let sy = 0;
  let sw = trimW;
  let sh = trimH;

  if (srcAspect > targetAspect) {
    sw = trimH * targetAspect;
    sx = bounds.left + Math.max(0, Math.min(trimW - sw, (trimW - sw) * focalX));
  } else if (srcAspect < targetAspect) {
    sh = trimW / targetAspect;
    sy = Math.max(0, Math.min(trimH - sh, (trimH - sh) * focalY));
  }

  const outH = Math.max(1, Math.min(Math.round(sh), Math.max(1, cap)));
  const outW = Math.max(1, Math.round(outH * targetAspect));
  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.drawImage(image, sx, sy, sw, sh, 0, 0, outW, outH);
  }
  return { canvas, aspect: targetAspect };
};

export default function LiquidGlassCarouselSection({
  title = "Recente",
  serifTitle = "Projecten",
  eyebrow = "CINEMATISCH PORTFOLIO",
  description = "Photos bend and split into color as they slide through a custom glass lens.",
  items = DEFAULT_ITEMS,
  wheel = "horizontal",
  lensColor = "#ff1e27",
  ariaLabel = "Portfolio Carousel",
  className,
}: LiquidGlassCarouselSectionProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const goRef = useRef<(step: number) => void>(() => {});
  const [canvasOn, setCanvasOn] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const mount = canvasRef.current;
    if (!wrapper || !mount || !items.length) return;

    const sideRoom = 0.25;
    const panelHeight = 0.38;
    const panelGap = 40;
    const lensWidth = 1;
    const lensHeight = 0.6;
    const lensRotation = 90;
    const lensWidthNarrow = 1;
    const lensHeightNarrow = 0.7;
    const lensRotationNarrow = 90;
    const textureDetail = 1.5;
    const panelWidthMax = 0.78;
    const narrowBreakpoint = 768;
    const repeats = 4;
    const ease = 0.09;
    const wheelSpeed = 1.4;
    const dragSpeed = 1.6;
    const touchSpeed = 1;
    const touchEase = 0.22;
    const friction = 0.865;
    const snapIdle = 120;
    const snapEase = 0.05;
    const shrinkMax = 60;
    const shrinkAttack = 0.25;
    const shrinkDecay = 0.06;
    const clickSlop = 6;
    const touchClickSlop = 12;
    const flickIdle = 90;

    const setup = () => {
      const total = items.length;
      let W = Math.max(1, mount.clientWidth);
      let H = Math.max(1, mount.clientHeight);
      let narrow = W < narrowBreakpoint;
      let panelH = 0;
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, canvas: mount });
      } catch {
        return undefined;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(W, H, false);
      renderer.setClearColor(toColor(backgroundOf(wrapper), "#0b0b0c"), 1);
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -100, 100);
      camera.position.z = 10;
      const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
      const sources: { tex: THREE.Texture | null; aspect: number }[] = items.map(() => ({ tex: null, aspect: 1.33 }));
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin("anonymous");
      let disposed = false;

      const measurePanel = () => {
        let widest = 1;
        for (let i = 0; i < sources.length; i++) widest = Math.max(widest, sources[i].aspect);
        panelH = Math.min(H * panelHeight, (W * panelWidthMax) / widest);
      };
      measurePanel();

      const fitToPanel = (image: HTMLImageElement) => {
        const cap = Math.round(panelH * Math.min(window.devicePixelRatio || 1, 2) * textureDetail);
        const height = image.naturalHeight || image.height;
        const width = image.naturalWidth || image.width;
        if (!height || height <= cap) return image;
        const scaled = document.createElement("canvas");
        scaled.width = Math.max(1, Math.round(width * (cap / height)));
        scaled.height = cap;
        scaled.getContext("2d")?.drawImage(image, 0, 0, scaled.width, scaled.height);
        return scaled;
      };

      const slotWidth = (index: number) => sources[index].aspect * panelH + panelGap;
      let offsets: number[] = [];
      let totalWidth = 0;
      const recomputeTotal = () => {
        offsets = [];
        let acc = 0;
        for (let i = 0; i < sources.length; i++) {
          offsets.push(acc);
          acc += slotWidth(i);
        }
        totalWidth = acc;
      };
      recomputeTotal();
      const slotCenter = (index: number) => offsets[index] + slotWidth(index) / 2 - panelGap / 2;
      const centerForIndex = (index: number) => {
        const loop = Math.floor(index / total);
        const s = ((index % total) + total) % total;
        return slotCenter(s) + loop * totalWidth;
      };
      const nearestIndex = (value: number) => {
        if (!totalWidth) return 0;
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < total; i++) {
          const center = slotCenter(i);
          const k = Math.round((value - center) / totalWidth);
          const dist = Math.abs(center + k * totalWidth - value);
          if (dist < bestDist) {
            bestDist = dist;
            best = i + k * total;
          }
        }
        return best;
      };
      const sourceIndex = (value: number) => ((nearestIndex(value) % total) + total) % total;

      let scroll = centerForIndex(0);
      let target = scroll;
      let userInteracted = false;
      let velocity = 0;
      let prevScroll = 0;
      let scrollEnergy = 0;
      let lastInput = performance.now();
      let snapped = false;
      let lastCenter = -1;

      items.forEach((item, i) => {
        if (item.gallery && item.gallery.length > 0) return;
        const primaryUrl = item.image;
        const fallbackUrl = item.fallbackImage || item.image;

        const loadWithUrl = (url: string, isFallback: boolean) => {
          loader.load(
            url,
            (tex) => {
              if (disposed) {
                tex.dispose();
                return;
              }
              const img = tex.image as HTMLImageElement;
              if (!img.naturalWidth || !img.naturalHeight) return;
              sources[i].aspect = img.naturalWidth / img.naturalHeight;
              measurePanel();
              tex.image = fitToPanel(img) as HTMLImageElement;
              tex.minFilter = THREE.LinearMipmapLinearFilter;
              tex.magFilter = THREE.LinearFilter;
              tex.generateMipmaps = true;
              tex.anisotropy = maxAnisotropy;
              tex.colorSpace = THREE.SRGBColorSpace;
              tex.needsUpdate = true;
              sources[i].tex = tex;
              recomputeTotal();
              if (!userInteracted) {
                scroll = centerForIndex(0);
                target = scroll;
              }
            },
            undefined,
            () => {
              if (!isFallback && fallbackUrl && fallbackUrl !== primaryUrl) {
                loadWithUrl(fallbackUrl, true);
              }
            }
          );
        };

        loadWithUrl(primaryUrl, false);
      });

      const panelGeometry = new THREE.PlaneGeometry(1, 1);
      const pool: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; srcIndex: number; bound: boolean }[] = [];
      for (let r = 0; r < repeats; r++) {
        for (let i = 0; i < total; i++) {
          const mat = new THREE.MeshBasicMaterial({ color: 0x1a1a1b, transparent: true });
          const mesh = new THREE.Mesh(panelGeometry, mat);
          mesh.visible = false;
          scene.add(mesh);
          pool.push({ mesh, mat, srcIndex: i, bound: false });
        }
      }

      // Per-slide unique galleries (no repeats/clones)
      type GallerySource = {
        tex: THREE.Texture | null;
        aspect: number;
        mesh: THREE.Mesh;
        mat: THREE.MeshBasicMaterial;
        bound: boolean;
      };
      type GalleryState = {
        slideIndex: number;
        items: LiquidGlassGalleryImage[];
        sources: GallerySource[];
        offsets: number[];
        effectiveGap: number;
        totalWidth: number;
        scroll: number;
        target: number;
        velocity: number;
        interacted: boolean;
        snapped: boolean;
        lastInput: number;
      };

      const galleries = new Map<number, GalleryState>();
      const recomputeGallery = (g: GalleryState) => {
        const count = g.sources.length;
        if (!count) return;
        let cardsW = 0;
        for (let i = 0; i < count; i++) cardsW += g.sources[i].aspect * panelH;
        const naturalTotal = cardsW + Math.max(0, count - 1) * panelGap;
        const targetSpan = W * 0.86;
        g.effectiveGap =
          count > 3 && naturalTotal < targetSpan
            ? Math.max(panelGap, (targetSpan - cardsW) / (count - 1))
            : panelGap;
        g.offsets = [];
        let acc = 0;
        for (let i = 0; i < count; i++) {
          g.offsets.push(acc);
          acc += g.sources[i].aspect * panelH + g.effectiveGap;
        }
        g.totalWidth = Math.max(0, acc - g.effectiveGap);
      };
      const gallerySlotCenter = (g: GalleryState, idx: number) =>
        (g.offsets[idx] ?? 0) + (g.sources[idx].aspect * panelH) / 2;
      const galleryCenterScroll = (g: GalleryState) => {
        const count = g.sources.length;
        if (!count) return 0;
        if (g.totalWidth <= W * 0.96) return g.totalWidth / 2;
        return gallerySlotCenter(g, Math.floor((count - 1) / 2));
      };
      const galleryBounds = (g: GalleryState): [number, number] => {
        const count = g.sources.length;
        if (!count) return [0, 0];
        if (g.totalWidth <= W * 0.96) {
          const mid = g.totalWidth / 2;
          return [mid, mid];
        }
        return [gallerySlotCenter(g, 0), gallerySlotCenter(g, count - 1)];
      };
      const galleryNearest = (g: GalleryState, value: number) => {
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < g.sources.length; i++) {
          const dist = Math.abs(gallerySlotCenter(g, i) - value);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        }
        return best;
      };

      items.forEach((item, slideIndex) => {
        if (!item.gallery || !item.gallery.length) return;
        const gItems = item.gallery;
        const gSources: GallerySource[] = gItems.map(() => {
          const mat = new THREE.MeshBasicMaterial({ color: 0x1a1a1b, transparent: true, opacity: 1 });
          const mesh = new THREE.Mesh(panelGeometry, mat);
          mesh.visible = false;
          scene.add(mesh);
          return { tex: null, aspect: 1.0, mesh, mat, bound: false };
        });
        const state: GalleryState = {
          slideIndex,
          items: gItems,
          sources: gSources,
          offsets: [],
          effectiveGap: panelGap,
          totalWidth: 0,
          scroll: 0,
          target: 0,
          velocity: 0,
          interacted: false,
          snapped: true,
          lastInput: performance.now(),
        };
        recomputeGallery(state);
        state.scroll = galleryCenterScroll(state);
        state.target = state.scroll;
        galleries.set(slideIndex, state);

        gItems.forEach((gItem, gi) => {
          loader.load(gItem.image, (tex) => {
            if (disposed) {
              tex.dispose();
              return;
            }
            const img = tex.image as HTMLImageElement;
            if (!img.naturalWidth || !img.naturalHeight) return;
            const dprLocal = Math.min(window.devicePixelRatio || 1, 2);
            const cap = Math.round(panelH * dprLocal * textureDetail);
            const { canvas, aspect } = cropAndFitImage(img, cap, {
              focalX: gItem.focalX,
              focalY: gItem.focalY,
              trimBars: gItem.trimBars,
            });
            gSources[gi].aspect = aspect;
            tex.image = canvas as unknown as HTMLImageElement;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.generateMipmaps = true;
            tex.anisotropy = maxAnisotropy;
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.needsUpdate = true;
            gSources[gi].tex = tex;
            recomputeGallery(state);
            if (!state.interacted) {
              state.scroll = galleryCenterScroll(state);
              state.target = state.scroll;
            } else {
              const [minB, maxB] = galleryBounds(state);
              state.target = Math.max(minB, Math.min(maxB, state.target));
              state.scroll = Math.max(minB, Math.min(maxB, state.scroll));
            }
          });
        });
      });

      let activeSlide = 0;
      let inGallery = galleries.has(0);
      let galleryBlend = inGallery ? 1 : 0;
      const activeGallery = () => (inGallery ? galleries.get(activeSlide) ?? null : null);

      const dpr = renderer.getPixelRatio() || 1;
      const bufferW = () => Math.max(1, Math.round(W * dpr));
      const bufferH = () => Math.max(1, Math.round(H * dpr));
      const wideW = () => bufferW() + 2 * Math.ceil(bufferW() * sideRoom);
      const rt = new THREE.WebGLRenderTarget(wideW(), bufferH());
      const widenCamera = () => {
        const reach = (W / 2) * (wideW() / bufferW());
        camera.left = -reach;
        camera.right = reach;
        camera.top = H / 2;
        camera.bottom = -H / 2;
        camera.updateProjectionMatrix();
      };
      widenCamera();
      const lensScene = new THREE.Scene();
      const lensCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const ringColor = lensColor || "#ff1e27";
      const lensUniforms = {
        uTex: { value: rt.texture },
        uInner: { value: bufferW() / wideW() },
        uCenter: { value: new THREE.Vector2(0.5, 0.5) },
        uSizeX: { value: (narrow ? lensWidthNarrow : lensWidth) * (W / H) },
        uSizeY: { value: (narrow ? lensHeightNarrow : lensHeight) * (W / H) },
        uRotation: { value: ((narrow ? lensRotationNarrow : lensRotation) * Math.PI) / 180 },
        uAspect: { value: W / H },
        uZoom: { value: 0.4 },
        uDispersion: { value: 11 },
        uGlow: { value: 4 },
        uWhiteGlow: { value: 0.1 },
        uNovaSize: { value: 12 },
        uBlueRing: { value: 1 },
        uRingRadius: { value: 0.49 },
        uRingWidth: { value: 0.01 },
        uShimmer: { value: 1 },
        uShimmerFreq: { value: 12 },
        uShimmerSpeed: { value: 3.5 },
        uShimmerDepth: { value: 0.12 },
        uTime: { value: 0 },
        uRimStart: { value: 0.578 },
        uRimTangential: { value: 0.3 },
        uRimFreq1: { value: 2 },
        uRimFreq2: { value: 1 },
        uBlueColor: { value: toColor(ringColor, "#ff1e27") },
        uRimLine: { value: 1 },
        uRimLinePos: { value: 0.488 },
        uRimLineWidth: { value: 0.003 },
        uVignette: { value: 0 },
        uVignetteSize: { value: 0.3 },
        uSamples: { value: 16 },
      };
      const lensMat = new THREE.ShaderMaterial({ uniforms: lensUniforms, vertexShader, fragmentShader });
      const lensQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), lensMat);
      lensScene.add(lensQuad);

      const applyLook = () => {
        renderer.setClearColor(toColor(backgroundOf(wrapper), "#0b0b0c"), 1);
        const current = sourceIndex(scroll);
        measurePanel();
        recomputeTotal();
        scroll = centerForIndex(current);
        target = scroll;
        galleries.forEach((g) => {
          recomputeGallery(g);
          if (!g.interacted) {
            g.scroll = galleryCenterScroll(g);
            g.target = g.scroll;
          } else {
            const [minB, maxB] = galleryBounds(g);
            g.target = Math.max(minB, Math.min(maxB, g.target));
            g.scroll = Math.max(minB, Math.min(maxB, g.scroll));
          }
        });
        lensUniforms.uAspect.value = W / H;
        lensUniforms.uSizeX.value = (narrow ? lensWidthNarrow : lensWidth) * (W / H);
        lensUniforms.uSizeY.value = (narrow ? lensHeightNarrow : lensHeight) * (W / H);
        lensUniforms.uRotation.value = ((narrow ? lensRotationNarrow : lensRotation) * Math.PI) / 180;
      };

      type PanelRect = {
        left: number;
        right: number;
        top: number;
        bottom: number;
        poolIdx: number;
        srcIndex: number;
        centerX: number;
        isGallery?: boolean;
        galleryIdx?: number;
      };
      let panelRects: PanelRect[] = [];
      let centeredPanel: { srcIndex: number; poolIdx: number; isGallery?: boolean; galleryIdx?: number } | null = null;
      const layout = () => {
        panelRects = [];
        centeredPanel = null;
        let centeredDist = Infinity;
        const half = W * (0.5 + sideRoom);
        const carouselOpacity = Math.max(0, Math.min(1, 1 - galleryBlend));
        const gOpacity = Math.max(0, Math.min(1, galleryBlend));
        const currentGallery = activeGallery();

        pool.forEach((p, poolIdx) => {
          if (carouselOpacity <= 0.005) {
            p.mesh.visible = false;
            return;
          }
          const rep = Math.floor(poolIdx / total);
          const i = p.srcIndex;
          const src = sources[i];
          let x = slotCenter(i) - scroll;
          x = ((x % totalWidth) + totalWidth) % totalWidth;
          x += (rep - Math.floor(repeats / 2)) * totalWidth;
          if (x > half + totalWidth) x -= totalWidth * repeats;
          const centerX = x;
          if (Math.abs(centerX) > half + slotWidth(i)) {
            p.mesh.visible = false;
            return;
          }
          const shrink = 1 - 0.25 * scrollEnergy;
          const h = panelH * shrink;
          const w = src.aspect * panelH * shrink;
          if (src.tex && !p.bound) {
            p.mat.map = src.tex;
            p.mat.color.set(0xffffff);
            p.mat.needsUpdate = true;
            p.bound = true;
          }
          p.mat.opacity = carouselOpacity;
          p.mesh.visible = true;
          p.mesh.position.set(centerX, 0, 0);
          p.mesh.scale.set(w, h, 1);
          if (!currentGallery) {
            const sx = centerX + W / 2;
            const sy = H / 2;
            panelRects.push({
              left: sx - w / 2,
              right: sx + w / 2,
              top: sy - h / 2,
              bottom: sy + h / 2,
              poolIdx,
              srcIndex: i,
              centerX,
            });
            if (Math.abs(centerX) < centeredDist) {
              centeredDist = Math.abs(centerX);
              centeredPanel = { srcIndex: i, poolIdx };
            }
          }
        });

        galleries.forEach((g) => {
          const isThisActive = g.slideIndex === activeSlide;
          if (!isThisActive || gOpacity <= 0.005) {
            g.sources.forEach((s) => {
              s.mesh.visible = false;
            });
            return;
          }
          const shrink = 1 - 0.25 * scrollEnergy;
          g.sources.forEach((s, gi) => {
            const centerX = gallerySlotCenter(g, gi) - g.scroll;
            const h = panelH * shrink;
            const w = s.aspect * panelH * shrink;
            if (s.tex && !s.bound) {
              s.mat.map = s.tex;
              s.mat.color.set(0xffffff);
              s.mat.needsUpdate = true;
              s.bound = true;
            }
            s.mat.opacity = gOpacity;
            s.mesh.visible = Math.abs(centerX) <= half + w;
            s.mesh.position.set(centerX, 0, 0);
            s.mesh.scale.set(w, h, 1);
            if (s.mesh.visible) {
              const sx = centerX + W / 2;
              const sy = H / 2;
              panelRects.push({
                left: sx - w / 2,
                right: sx + w / 2,
                top: sy - h / 2,
                bottom: sy + h / 2,
                poolIdx: gi,
                srcIndex: g.slideIndex,
                centerX,
                isGallery: true,
                galleryIdx: gi,
              });
              if (Math.abs(centerX) < centeredDist) {
                centeredDist = Math.abs(centerX);
                centeredPanel = { srcIndex: g.slideIndex, poolIdx: gi, isGallery: true, galleryIdx: gi };
              }
            }
          });
        });
      };

      const el = mount;
      el.style.touchAction = wheel === "all" ? "none" : "pan-y";
      const rectOf = (px: number, py: number) => {
        const bounds = el.getBoundingClientRect();
        const x = px - bounds.left;
        const y = py - bounds.top;
        for (let i = 0; i < panelRects.length; i++) {
          const r = panelRects[i];
          if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return r;
        }
        return null;
      };

      let dragging = false;
      let dragPointerId: number | null = null;
      let dragLastX = 0;
      let dragDist = 0;
      let dragVel = 0;
      let dragMoveT = 0;
      let suppressClick = false;
      let dragPointerType = "mouse";
      let lastPointerX = NaN;
      let lastPointerY = NaN;
      let pointerInside = false;
      let lastPointerType = "mouse";
      const setHover = (on: boolean) => {
        el.style.cursor = dragging ? "grabbing" : on ? "grab" : "";
      };
      const refreshHover = () => {
        if (!pointerInside || lastPointerType !== "mouse") return;
        if (!Number.isFinite(lastPointerX)) return;
        setHover(rectOf(lastPointerX, lastPointerY) !== null);
      };
      const onWheel = (e: WheelEvent) => {
        if (wheel === "off") return;
        const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
        if (wheel === "horizontal" && !sideways) return;
        e.preventDefault();
        const g = activeGallery();
        if (g) {
          const [minB, maxB] = galleryBounds(g);
          g.interacted = true;
          g.target = Math.max(minB, Math.min(maxB, g.target + (sideways ? e.deltaX : e.deltaY) * wheelSpeed));
          g.lastInput = performance.now();
          g.snapped = false;
          return;
        }
        userInteracted = true;
        target += (sideways ? e.deltaX : e.deltaY) * wheelSpeed;
        lastInput = performance.now();
        snapped = false;
      };
      const onPointerDown = (e: PointerEvent) => {
        suppressClick = false;
        if (dragging) return;
        if (e.button !== 0 && e.pointerType === "mouse") return;
        dragging = true;
        dragPointerId = e.pointerId;
        dragPointerType = e.pointerType || "mouse";
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          dragPointerId = e.pointerId;
        }
        dragLastX = e.clientX;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        dragDist = 0;
        dragVel = 0;
        dragMoveT = performance.now();
        setHover(false);
        const g = activeGallery();
        if (g) {
          g.velocity = 0;
          g.interacted = true;
          g.snapped = false;
          g.lastInput = dragMoveT;
          return;
        }
        velocity = 0;
        userInteracted = true;
        snapped = false;
        lastInput = dragMoveT;
      };
      const onPointerMove = (e: PointerEvent) => {
        if (dragging && e.pointerId === dragPointerId) {
          const sens = dragPointerType === "mouse" ? dragSpeed : touchSpeed;
          const dx = e.clientX - dragLastX;
          dragLastX = e.clientX;
          dragDist += Math.abs(dx);
          const g = activeGallery();
          if (g) {
            const [minB, maxB] = galleryBounds(g);
            g.target = Math.max(minB, Math.min(maxB, g.target - dx * sens));
            dragVel = dragVel * 0.6 + -dx * sens * 0.4;
            dragMoveT = performance.now();
            g.lastInput = dragMoveT;
            g.snapped = false;
          } else {
            target -= dx * sens;
            dragVel = dragVel * 0.6 + -dx * sens * 0.4;
            dragMoveT = performance.now();
            lastInput = dragMoveT;
            snapped = false;
          }
        }
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        lastPointerType = e.pointerType || "mouse";
        pointerInside = true;
        if (e.pointerType !== "mouse") return;
        setHover(rectOf(e.clientX, e.clientY) !== null);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (!dragging) return;
        if (dragPointerId !== null && e.pointerId !== dragPointerId) return;
        dragging = false;
        if (dragPointerId !== null) {
          if (el.hasPointerCapture(dragPointerId)) el.releasePointerCapture(dragPointerId);
          dragPointerId = null;
        }
        const g = activeGallery();
        if (g) {
          g.velocity = performance.now() - dragMoveT > flickIdle ? 0 : dragVel;
          g.lastInput = performance.now();
          g.snapped = false;
        } else {
          velocity = performance.now() - dragMoveT > flickIdle ? 0 : dragVel;
          lastInput = performance.now();
          snapped = false;
        }
        dragVel = 0;
        suppressClick = dragDist > (dragPointerType === "mouse" ? clickSlop : touchClickSlop);
        if (dragPointerType === "mouse") setHover(rectOf(lastPointerX, lastPointerY) !== null);
        else setHover(false);
      };
      const onEnter = (e: PointerEvent) => {
        pointerInside = true;
        lastPointerType = e.pointerType || "mouse";
      };
      const onLeave = () => {
        pointerInside = false;
        setHover(false);
      };
      const followLink = (srcIndex: number, e: MouseEvent) => {
        const node = itemRefs.current[srcIndex];
        if (!(node instanceof HTMLAnchorElement) || !node.href) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || node.target === "_blank") {
          window.open(node.href, node.target || "_blank", "noopener");
          return;
        }
        node.click();
      };
      const onClick = (e: MouseEvent) => {
        if (suppressClick) {
          suppressClick = false;
          return;
        }
        const hit = rectOf(e.clientX, e.clientY);
        if (!hit) return;
        const g = activeGallery();
        if (g && hit.isGallery && hit.galleryIdx !== undefined) {
          if (centeredPanel && centeredPanel.isGallery && hit.galleryIdx === centeredPanel.galleryIdx) {
            followLink(hit.srcIndex, e);
            return;
          }
          g.interacted = true;
          g.velocity = 0;
          g.target = gallerySlotCenter(g, hit.galleryIdx);
          g.snapped = true;
          setHover(false);
          return;
        }
        if (centeredPanel && !centeredPanel.isGallery && hit.poolIdx === centeredPanel.poolIdx) {
          followLink(hit.srcIndex, e);
          return;
        }
        userInteracted = true;
        velocity = 0;
        target = centerForIndex(nearestIndex(scroll + hit.centerX));
        snapped = true;
        setHover(false);
      };

      let prevGalleryScroll = activeGallery()?.scroll ?? 0;
      goRef.current = (step) => {
        const nextSlide = ((activeSlide + step) % total + total) % total;
        const nextHasGallery = galleries.has(nextSlide);
        const currentHasGallery = inGallery;
        activeSlide = nextSlide;
        lastCenter = nextSlide;
        setActive(nextSlide);
        velocity = 0;
        userInteracted = true;
        if (nextHasGallery) {
          const g = galleries.get(nextSlide)!;
          const center = galleryCenterScroll(g);
          const entryOffset = step * Math.min(180, W * 0.14);
          g.velocity = 0;
          g.interacted = false;
          g.scroll = center + entryOffset;
          g.target = center;
          g.snapped = true;
          prevGalleryScroll = g.scroll;
          inGallery = true;
        } else {
          target = centerForIndex(nextSlide);
          if (currentHasGallery) {
            scroll = target;
            prevScroll = scroll;
          }
          snapped = true;
          inGallery = false;
        }
      };

      el.addEventListener("wheel", onWheel, { passive: false });
      el.addEventListener("pointerdown", onPointerDown);
      el.addEventListener("pointermove", onPointerMove);
      el.addEventListener("pointerup", onPointerUp);
      el.addEventListener("pointercancel", onPointerUp);
      el.addEventListener("pointerenter", onEnter);
      el.addEventListener("pointerleave", onLeave);
      el.addEventListener("click", onClick);

      let raf = 0;
      let visible = true;
      const tick = () => {
        const g = activeGallery();
        const targetBlend = g ? 1 : 0;
        galleryBlend += (targetBlend - galleryBlend) * 0.14;
        if (Math.abs(targetBlend - galleryBlend) < 0.002) galleryBlend = targetBlend;

        let rawSpeed = 0;
        if (g) {
          if (!dragging) {
            const [minB, maxB] = galleryBounds(g);
            g.target += g.velocity;
            if (g.target < minB) {
              g.target = minB;
              g.velocity = 0;
            } else if (g.target > maxB) {
              g.target = maxB;
              g.velocity = 0;
            }
            g.velocity *= friction;
            if (Math.abs(g.velocity) < 0.05) g.velocity = 0;
            if (!g.snapped && performance.now() - g.lastInput > snapIdle) {
              if (g.totalWidth <= W * 0.96) {
                g.target = g.totalWidth / 2;
              } else {
                g.target = gallerySlotCenter(g, galleryNearest(g, g.scroll));
              }
              g.snapped = true;
            }
          }
          const follow = dragging && dragPointerType !== "mouse" ? touchEase : g.snapped ? snapEase : ease;
          g.scroll += (g.target - g.scroll) * follow;
          rawSpeed = g.scroll - prevGalleryScroll;
          prevGalleryScroll = g.scroll;
        } else {
          if (!dragging) {
            target += velocity;
            velocity *= friction;
            if (Math.abs(velocity) < 0.05) velocity = 0;
            if (!snapped && performance.now() - lastInput > snapIdle) {
              target = centerForIndex(nearestIndex(scroll));
              snapped = true;
            }
          }
          const follow = dragging && dragPointerType !== "mouse" ? touchEase : snapped ? snapEase : ease;
          scroll += (target - scroll) * follow;
          const ci = sourceIndex(scroll);
          if (ci !== lastCenter) {
            lastCenter = ci;
            activeSlide = ci;
            setActive(ci);
          }
          rawSpeed = scroll - prevScroll;
          prevScroll = scroll;
          if (
            galleries.has(ci) &&
            !dragging &&
            Math.abs(velocity) < 0.05 &&
            snapped &&
            Math.abs(target - scroll) < 1.5
          ) {
            const settledGallery = galleries.get(ci)!;
            settledGallery.interacted = false;
            settledGallery.scroll = galleryCenterScroll(settledGallery);
            settledGallery.target = settledGallery.scroll;
            prevGalleryScroll = settledGallery.scroll;
            inGallery = true;
          }
        }

        const norm = Math.min(1, Math.abs(rawSpeed) / Math.max(1, shrinkMax));
        const k = norm > scrollEnergy ? shrinkAttack : shrinkDecay;
        scrollEnergy += (norm - scrollEnergy) * k;
        layout();
        refreshHover();
        lensUniforms.uTime.value = performance.now() * 0.001;
        renderer.setRenderTarget(rt);
        renderer.render(scene, camera);
        renderer.setRenderTarget(null);
        renderer.render(lensScene, lensCam);
        raf = visible ? requestAnimationFrame(tick) : 0;
      };

      const viewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) tick();
      });
      viewObserver.observe(mount);

      const onResize = () => {
        const nextW = mount.clientWidth;
        const nextH = mount.clientHeight;
        if (!nextW || !nextH) return;
        W = nextW;
        H = nextH;
        renderer.setSize(W, H, false);
        widenCamera();
        rt.setSize(wideW(), bufferH());
        lensUniforms.uInner.value = bufferW() / wideW();
        narrow = W < narrowBreakpoint;
        applyLook();
      };
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(mount);
      setCanvasOn(true);
      tick();

      return () => {
        disposed = true;
        cancelAnimationFrame(raf);
        resizeObserver.disconnect();
        viewObserver.disconnect();
        el.removeEventListener("wheel", onWheel);
        el.removeEventListener("pointerdown", onPointerDown);
        el.removeEventListener("pointermove", onPointerMove);
        el.removeEventListener("pointerup", onPointerUp);
        el.removeEventListener("pointercancel", onPointerUp);
        el.removeEventListener("pointerenter", onEnter);
        el.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("click", onClick);
        el.style.cursor = "";
        renderer.dispose();
        rt.dispose();
        lensQuad.geometry.dispose();
        lensMat.dispose();
        panelGeometry.dispose();
        pool.forEach((p) => p.mat.dispose());
        sources.forEach((s) => s.tex?.dispose());
        galleries.forEach((g) => {
          g.sources.forEach((s) => {
            s.mat.dispose();
            s.tex?.dispose();
          });
        });
        setCanvasOn(false);
      };
    };

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => setup());
    return () => mm.revert();
  }, [items, wheel, lensColor]);

  useEffect(() => {
    const el = captionRef.current;
    if (!el || !canvasOn) return;
    const tween = gsap.fromTo(el, { yPercent: 20, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.35, ease: "power2.out" });
    return () => {
      tween.kill();
    };
  }, [active, canvasOn]);

  const current = items[active] ?? items[0];

  return (
    <section
      ref={wrapperRef}
      aria-label={ariaLabel}
      className={cn("relative flex min-h-[85svh] flex-col justify-between overflow-clip bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="relative z-10 mx-auto w-[var(--container)]">
        {(eyebrow || title || serifTitle || description) && (
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              {eyebrow && (
                <p className="mb-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary">
                  {eyebrow}
                </p>
              )}
              <JetexTitle heavy={title} serif={serifTitle} />
            </div>
            {description && (
              <p className="max-w-[24em] text-pretty text-[length:var(--text-body)] leading-[1.45] opacity-75 [overflow-wrap:anywhere]">
                {description}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="relative flex-1 min-h-[50svh] w-full flex items-center justify-center">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cn("absolute inset-0 block size-full select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]", !canvasOn && "invisible")}
        />
        <div
          className={cn(
            "absolute inset-0 flex snap-x snap-mandatory items-center justify-start gap-6 overflow-x-auto px-8",
            canvasOn && "sr-only"
          )}
        >
          {items.map((item, i) => {
            const body = (
              <div className="group relative overflow-hidden rounded-[var(--radius-card)] bg-card p-4 transition-transform hover:scale-[1.02]">
                {item.gallery && item.gallery.length > 0 ? (
                  <div className="flex items-center gap-4">
                    {item.gallery.map((gItem) => (
                      <img
                        key={gItem.image}
                        src={gItem.image}
                        alt={gItem.alt ?? item.title}
                        crossOrigin="anonymous"
                        draggable={false}
                        style={{
                          objectPosition: `${Math.round((gItem.focalX ?? 0.5) * 100)}% ${Math.round((gItem.focalY ?? 0.35) * 100)}%`,
                        }}
                        className="block h-[35svh] w-auto max-w-[46svh] rounded-[var(--radius-image)] object-cover"
                      />
                    ))}
                  </div>
                ) : (
                  <img
                    src={item.image}
                    alt={item.alt ?? item.title}
                    crossOrigin="anonymous"
                    draggable={false}
                    className="block h-[35svh] w-auto rounded-[var(--radius-image)] object-cover"
                  />
                )}
                <div className="mt-3">
                  <p className="font-serif text-lg leading-tight uppercase">{item.title}</p>
                  {item.subtitle && <p className="font-mono text-xs opacity-60 uppercase">{item.subtitle}</p>}
                </div>
              </div>
            );
            return item.href ? (
              <a
                key={i}
                href={item.href}
                ref={(node) => {
                  itemRefs.current[i] = node;
                }}
                className="flex-none snap-center"
              >
                {body}
              </a>
            ) : (
              <div
                key={i}
                ref={(node) => {
                  itemRefs.current[i] = node;
                }}
                className="flex-none snap-center"
              >
                {body}
              </div>
            );
          })}
        </div>

        {canvasOn && current && (
          <>
            <div
              ref={captionRef}
              aria-live="polite"
              className="pointer-events-none absolute left-1/2 top-[8%] -translate-x-1/2 px-4 text-center z-10"
            >
              <p className="font-serif text-[length:var(--text-h2)] leading-none uppercase tracking-wide text-foreground drop-shadow-md">
                {current.title}
              </p>
              {current.subtitle && (
                <p className="mt-1 font-mono text-xs tracking-wider opacity-80 uppercase text-primary">
                  {current.subtitle}
                </p>
              )}
            </div>

            <div className="absolute bottom-[6%] left-1/2 z-10 flex -translate-x-1/2 items-center gap-4">
              <button
                type="button"
                aria-label="Vorige project"
                onClick={() => goRef.current(-1)}
                className="btn-secondary size-12 !p-0 !min-h-0 rounded-full flex items-center justify-center hover:text-primary transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <p className="min-w-[4em] text-center font-mono text-xs tracking-widest tabular-nums text-foreground/80">
                {`${String(active + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`}
              </p>
              <button
                type="button"
                aria-label="Volgende project"
                onClick={() => goRef.current(1)}
                className="btn-primary size-12 !p-0 !min-h-0 rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
