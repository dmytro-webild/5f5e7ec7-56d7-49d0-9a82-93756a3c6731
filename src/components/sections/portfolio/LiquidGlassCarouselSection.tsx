import { useEffect, useId, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { ChevronLeft, ChevronRight } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface LiquidGlassItem {
  image: string;
  fallbackImage?: string;
  title: string;
  subtitle?: string;
  alt?: string;
  href?: string;
  focalX?: number;
  focalY?: number;
  trimBars?: boolean;
  gamma?: number;
  brightness?: number;
}

export interface LiquidGlassCarouselSectionProps {
  title?: string;
  serifTitle?: string;
  description?: string;
  eyebrow?: string;
  items?: LiquidGlassItem[];
  wheel?: "horizontal" | "all" | "off";
  lensColor?: string;
  defaultGamma?: number;
  defaultBrightness?: number;
  ariaLabel?: string;
  className?: string;
}

const DEFAULT_ITEMS: LiquidGlassItem[] = [
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798221576432-64eqfpzl.jpg",
    title: "Event Registratie",
    subtitle: "Multi-Camera & Presentatie",
    alt: "Twee cameramannen met professionele camera's op statieven tijdens een evenement",
    href: "#contact-form-portrait",
    focalX: 0.5,
    focalY: 0.35,
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798221576434-5dlp2zcd.jpg",
    title: "Drone Operations",
    subtitle: "Luchtopnames & Buitenlocatie",
    alt: "Twee mannen buiten met een drone-afstandsbediening",
    href: "#contact-form-portrait",
    focalX: 0.5,
    focalY: 0.25,
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798221576435-xsmcrn0w.png",
    title: "Club & Festival",
    subtitle: "Podiumverlichting & Live Sfeer",
    alt: "DJ achter een Pioneer-mengpaneel onder rode podiumverlichting",
    href: "#contact-form-portrait",
    focalX: 0.58,
    focalY: 0.35,
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798221576436-6b1xoq3w.png",
    title: "Live Productie",
    subtitle: "Camerakraan & Stadionevenement",
    alt: "Camerakraan en cameraman tijdens een grootschalig stadionevenement",
    href: "#contact-form-portrait",
    focalX: 0.6,
    focalY: 0.5,
    trimBars: true,
    gamma: 1.6,
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798221576437-k2lnpm5p.jpg",
    title: "On Location Shoot",
    subtitle: "Behind The Scenes & Productie",
    alt: "On location productie van DaanVisuals",
    href: "#contact-form-portrait",
    focalX: 0.5,
    focalY: 0.3,
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
    title: "Monochrome Studio",
    subtitle: "Portret & Creative Directie",
    alt: "Zwart-wit studioportret van Daan met hoed",
    href: "#contact-form-portrait",
    focalX: 0.56,
    focalY: 0.38,
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
    title: "Neon Lighting",
    subtitle: "Sfeerimpressie & Belichting",
    alt: "Portret van een vrouw in rood en blauw neonlicht",
    href: "#contact-form-portrait",
    focalX: 0.5,
    focalY: 0.3,
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882254504-ewgjkxgp.jpg",
    title: "Neon Portret",
    subtitle: "Kleurcontrast & Belichting",
    alt: "Portret van Daan in rood en blauw neonlicht",
    href: "#contact-form-portrait",
    focalX: 0.55,
    focalY: 0.32,
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980427369-lkdipjf6.png",
    title: "Kinder Garden",
    subtitle: "On Location Productie",
    alt: "Productiebeeld Kinder Garden door DaanVisuals",
    href: "#contact-form-portrait",
    focalX: 0.5,
    focalY: 0.35,
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
    title: "Behind The Scenes",
    subtitle: "Opname op Buitenlocatie",
    alt: "Opname op buitenlocatie naast open werkbus",
    href: "#contact-form-portrait",
    focalX: 0.58,
    focalY: 0.28,
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882196801-v2d2mscr.png",
    title: "Cinematic Showcase",
    subtitle: "Video & Visual Productie",
    alt: "Cinematic showcase beeld van DaanVisuals",
    href: "#contact-form-portrait",
    focalX: 0.5,
    focalY: 0.35,
  },
  {
    image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798487248111-r058yxn6.png",
    title: "Jo&Co",
    subtitle: "Horeca & Teamfotografie",
    alt: "Groepsfoto van het team van Jo&Co in feestelijke sfeer bij een bakstenen muur",
    href: "#contact-form-portrait",
    focalX: 0.5,
    focalY: 0.3,
    gamma: 1.6,
  },
];

const panelVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const panelFragmentShader = `
  precision highp float;
  uniform sampler2D uMap;
  uniform float uHasMap;
  uniform float uGamma;
  uniform float uGain;
  varying vec2 vUv;
  void main() {
    if (uHasMap < 0.5) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      return;
    }
    vec4 tex = texture2D(uMap, vUv);
    vec3 safeCol = max(tex.rgb, vec3(0.00001));
    vec3 lifted = pow(safeCol, vec3(1.0 / max(uGamma, 0.1))) * uGain;
    vec3 outRgb = mix(vec3(0.0), clamp(lifted, 0.0, 1.0), step(vec3(0.0001), tex.rgb));
    gl_FragColor = vec4(outRgb, 1.0);
  }
`;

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
  uniform vec3  uBgColor;
  const int MAX_SAMPLES = 16;
  vec4 sceneRgba(vec2 at) { return texture2D(uTex, vec2((at.x - 0.5) * uInner + 0.5, at.y)); }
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
    vec3 colRgb = vec3(0.0);
    vec3 colA = vec3(0.0);
    vec3 caW = vec3(0.0);
    for (int i = 0; i < MAX_SAMPLES; i++) {
      if (i >= N) break;
      float t = float(i) / float(N - 1);
      vec2 sUV = baseUV + dispDir * (t - 0.5);
      vec4 s = sceneRgba(sUV);
      vec3 w = vec3(
        exp(-pow((t - 0.00) / 0.38, 2.0)),
        exp(-pow((t - 0.50) / 0.38, 2.0)),
        exp(-pow((t - 1.00) / 0.38, 2.0))
      );
      colRgb += s.rgb * w;
      colA += s.a * w;
      caW += w;
    }
    colRgb /= max(caW, vec3(0.001));
    colA /= max(caW, vec3(0.001));
    vec3 col = colRgb + uBgColor * (1.0 - colA);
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
    vec4 base = sceneRgba(vUv);
    vec3 outc = base.rgb + uBgColor * (1.0 - base.a);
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

const toSrgbVec3 = (css: string, fallback: string) => {
  if (typeof document === "undefined") return new THREE.Vector3(9 / 255, 8 / 255, 9 / 255);
  const c = document.createElement("canvas");
  c.width = 1;
  c.height = 1;
  const ctx = c.getContext("2d");
  if (!ctx) return new THREE.Vector3(9 / 255, 8 / 255, 9 / 255);
  ctx.fillStyle = fallback;
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return new THREE.Vector3(r / 255, g / 255, b / 255);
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
  options: { focalX?: number; focalY?: number; trimBars?: boolean; bgColor?: string }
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
    ctx.fillStyle = options.bgColor || "#090809";
    ctx.fillRect(0, 0, outW, outH);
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
  defaultGamma = 1.45,
  defaultBrightness = 1.0,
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
  const [displayPos, setDisplayPos] = useState(0);
  const [readyCount, setReadyCount] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const reactId = useId();
  const filterPrefix = reactId.replace(/[^a-zA-Z0-9_-]/g, "");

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
      renderer.setClearColor(0x000000, 0);
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -100, 100);
      camera.position.z = 10;
      const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
      const useMipmaps = renderer.capabilities.isWebGL2;
      const resolvedBg = backgroundOf(wrapper);

      const sources: { tex: THREE.Texture | null; aspect: number; ready: boolean }[] = items.map(() => ({
        tex: null,
        aspect: 1.33,
        ready: false,
      }));
      let readyIndices: number[] = [];
      let disposed = false;

      const measurePanel = () => {
        let widest = 1;
        for (let i = 0; i < readyIndices.length; i++) {
          widest = Math.max(widest, sources[readyIndices[i]].aspect);
        }
        panelH = Math.min(H * panelHeight, (W * panelWidthMax) / widest);
      };
      measurePanel();

      const slotWidthBySrc = (srcIdx: number) => sources[srcIdx].aspect * panelH + panelGap;
      let offsets: number[] = [];
      let totalWidth = 0;
      const recomputeTotal = () => {
        readyIndices = [];
        for (let i = 0; i < total; i++) {
          if (sources[i].ready && sources[i].tex) readyIndices.push(i);
        }
        measurePanel();
        offsets = [];
        let acc = 0;
        for (let pos = 0; pos < readyIndices.length; pos++) {
          offsets.push(acc);
          acc += slotWidthBySrc(readyIndices[pos]);
        }
        totalWidth = acc;
      };
      recomputeTotal();

      const posMod = (pos: number) => {
        const count = readyIndices.length;
        if (!count) return 0;
        return ((pos % count) + count) % count;
      };
      const slotCenter = (pos: number) => {
        const srcIdx = readyIndices[pos];
        return offsets[pos] + slotWidthBySrc(srcIdx) / 2 - panelGap / 2;
      };
      const centerForPos = (pos: number) => {
        const count = readyIndices.length;
        if (!count || !totalWidth) return 0;
        const loop = Math.floor(pos / count);
        const p = posMod(pos);
        return slotCenter(p) + loop * totalWidth;
      };
      const nearestPos = (value: number) => {
        const count = readyIndices.length;
        if (!count || !totalWidth) return 0;
        let best = 0;
        let bestDist = Infinity;
        for (let pos = 0; pos < count; pos++) {
          const center = slotCenter(pos);
          const k = Math.round((value - center) / totalWidth);
          const dist = Math.abs(center + k * totalWidth - value);
          if (dist < bestDist) {
            bestDist = dist;
            best = pos + k * count;
          }
        }
        return best;
      };

      let scroll = 0;
      let target = 0;
      let userInteracted = false;
      let dragging = false;
      let velocity = 0;
      let prevScroll = 0;
      let scrollEnergy = 0;
      let lastInput = performance.now();
      let snapped = false;
      let lastActiveSrc = -1;
      let lastDisplayPos = -1;
      let lastReadyCount = -1;

      const buildTextureFromImage = (img: HTMLImageElement, item: LiquidGlassItem) => {
        const dprLocal = Math.min(window.devicePixelRatio || 1, 2);
        const cap = Math.max(512, Math.round(panelH * dprLocal * textureDetail));
        try {
          const { canvas, aspect } = cropAndFitImage(img, cap, {
            focalX: item.focalX,
            focalY: item.focalY,
            trimBars: item.trimBars,
            bgColor: resolvedBg,
          });
          const tex = new THREE.CanvasTexture(canvas);
          tex.minFilter = useMipmaps ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = useMipmaps;
          tex.anisotropy = maxAnisotropy;
          tex.colorSpace = THREE.NoColorSpace;
          tex.needsUpdate = true;
          return { tex, aspect };
        } catch {
          const tex = new THREE.Texture(img);
          tex.minFilter = useMipmaps ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = useMipmaps;
          tex.anisotropy = maxAnisotropy;
          tex.colorSpace = THREE.NoColorSpace;
          tex.needsUpdate = true;
          const aspect = Math.min(1.4, Math.max(0.75, img.naturalWidth / img.naturalHeight));
          return { tex, aspect };
        }
      };

      items.forEach((item, i) => {
        const primaryUrl = item.image;
        const fallbackUrl = item.fallbackImage || "";

        const loadWithUrl = (url: string, isFallback: boolean) => {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.decoding = "async";
          img.onload = () => {
            if (disposed || !img.naturalWidth || !img.naturalHeight) return;
            const prevCount = readyIndices.length;
            const prevPos = prevCount ? posMod(nearestPos(target)) : 0;
            const prevSrcIdx = prevCount ? readyIndices[prevPos] : -1;
            const prevDelta = scroll - target;

            const { tex, aspect } = buildTextureFromImage(img, item);
            sources[i].aspect = aspect;
            sources[i].tex = tex;
            sources[i].ready = true;
            recomputeTotal();

            if (!userInteracted) {
              scroll = centerForPos(0);
              target = scroll;
              prevScroll = scroll;
            } else if (!dragging) {
              const nextPos = prevSrcIdx >= 0 ? readyIndices.indexOf(prevSrcIdx) : 0;
              target = centerForPos(nextPos >= 0 ? nextPos : 0);
              scroll = target + prevDelta;
              prevScroll = scroll;
            }
          };
          img.onerror = () => {
            if (disposed) return;
            if (!isFallback && fallbackUrl && fallbackUrl !== primaryUrl) {
              loadWithUrl(fallbackUrl, true);
            }
          };
          img.src = url;
        };

        loadWithUrl(primaryUrl, false);
      });

      const panelGeometry = new THREE.PlaneGeometry(1, 1);
      const pool: { mesh: THREE.Mesh; mat: THREE.ShaderMaterial }[] = [];
      const acquirePanel = (slotIdx: number) => {
        while (pool.length <= slotIdx) {
          const mat = new THREE.ShaderMaterial({
            vertexShader: panelVertexShader,
            fragmentShader: panelFragmentShader,
            uniforms: {
              uMap: { value: null },
              uHasMap: { value: 0 },
              uGamma: { value: defaultGamma },
              uGain: { value: defaultBrightness },
            },
            transparent: false,
            depthTest: false,
            depthWrite: false,
          });
          const mesh = new THREE.Mesh(panelGeometry, mat);
          mesh.visible = false;
          mesh.frustumCulled = false;
          scene.add(mesh);
          pool.push({ mesh, mat });
        }
        return pool[slotIdx];
      };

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
        uWhiteGlow: { value: 0 },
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
        uBlueColor: { value: toSrgbVec3(ringColor, "#ff1e27") },
        uRimLine: { value: 1 },
        uRimLinePos: { value: 0.488 },
        uRimLineWidth: { value: 0.003 },
        uVignette: { value: 0 },
        uVignetteSize: { value: 0.3 },
        uSamples: { value: 16 },
        uBgColor: { value: toSrgbVec3(resolvedBg, "#090809") },
      };
      const lensMat = new THREE.ShaderMaterial({ uniforms: lensUniforms, vertexShader, fragmentShader });
      const lensQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), lensMat);
      lensScene.add(lensQuad);

      const applyLook = () => {
        renderer.setClearColor(0x000000, 0);
        lensUniforms.uBgColor.value.copy(toSrgbVec3(backgroundOf(wrapper), "#090809"));
        const currentPos = readyIndices.length ? posMod(nearestPos(scroll)) : 0;
        recomputeTotal();
        scroll = centerForPos(currentPos);
        target = scroll;
        prevScroll = scroll;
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
      };
      let panelRects: PanelRect[] = [];
      let centeredPanel: { srcIndex: number; poolIdx: number } | null = null;
      const layout = () => {
        panelRects = [];
        centeredPanel = null;
        let centeredDist = Infinity;
        const count = readyIndices.length;

        if (!count || !totalWidth) {
          for (let i = 0; i < pool.length; i++) pool[i].mesh.visible = false;
          return;
        }

        const half = W * (0.5 + sideRoom);
        const shrink = 1 - 0.25 * scrollEnergy;
        const h = panelH * shrink;
        let used = 0;

        for (let pos = 0; pos < count; pos++) {
          const srcIndex = readyIndices[pos];
          const src = sources[srcIndex];
          if (!src.tex) continue;
          const slotW = slotWidthBySrc(srcIndex);
          const w = src.aspect * panelH * shrink;
          const rawX = slotCenter(pos) - scroll;
          const kMin = Math.floor((-half - slotW - rawX) / totalWidth);
          const kMax = Math.ceil((half + slotW - rawX) / totalWidth);

          for (let k = kMin; k <= kMax; k++) {
            const centerX = rawX + k * totalWidth;
            if (Math.abs(centerX) > half + slotW) continue;
            const p = acquirePanel(used);
            const srcItem = items[srcIndex];
            if (p.mat.uniforms.uMap.value !== src.tex) {
              p.mat.uniforms.uMap.value = src.tex;
            }
            p.mat.uniforms.uHasMap.value = 1;
            p.mat.uniforms.uGamma.value = srcItem?.gamma ?? defaultGamma;
            p.mat.uniforms.uGain.value = srcItem?.brightness ?? defaultBrightness;
            p.mesh.visible = true;
            p.mesh.position.set(centerX, 0, 0);
            p.mesh.scale.set(w, h, 1);

            const sx = centerX + W / 2;
            const sy = H / 2;
            panelRects.push({
              left: sx - w / 2,
              right: sx + w / 2,
              top: sy - h / 2,
              bottom: sy + h / 2,
              poolIdx: used,
              srcIndex,
              centerX,
            });
            if (Math.abs(centerX) < centeredDist) {
              centeredDist = Math.abs(centerX);
              centeredPanel = { srcIndex, poolIdx: used };
            }
            used++;
          }
        }

        for (let i = used; i < pool.length; i++) {
          pool[i].mesh.visible = false;
        }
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
        if (wheel === "off" || !readyIndices.length) return;
        const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
        if (wheel === "horizontal" && !sideways) return;
        e.preventDefault();
        userInteracted = true;
        target += (sideways ? e.deltaX : e.deltaY) * wheelSpeed;
        lastInput = performance.now();
        snapped = false;
      };
      const onPointerDown = (e: PointerEvent) => {
        suppressClick = false;
        if (dragging || !readyIndices.length) return;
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
          target -= dx * sens;
          dragVel = dragVel * 0.6 + -dx * sens * 0.4;
          dragMoveT = performance.now();
          lastInput = dragMoveT;
          snapped = false;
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
        velocity = performance.now() - dragMoveT > flickIdle ? 0 : dragVel;
        dragVel = 0;
        lastInput = performance.now();
        snapped = false;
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
        if (!readyIndices.length) return;
        const hit = rectOf(e.clientX, e.clientY);
        if (!hit) return;
        if (centeredPanel && hit.poolIdx === centeredPanel.poolIdx) {
          followLink(hit.srcIndex, e);
          return;
        }
        userInteracted = true;
        velocity = 0;
        target = centerForPos(nearestPos(scroll + hit.centerX));
        snapped = true;
        setHover(false);
      };

      goRef.current = (step) => {
        if (!readyIndices.length) return;
        userInteracted = true;
        velocity = 0;
        target = centerForPos(nearestPos(target) + step);
        snapped = true;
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
        if (readyIndices.length) {
          if (!dragging) {
            target += velocity;
            velocity *= friction;
            if (Math.abs(velocity) < 0.05) velocity = 0;
            if (!snapped && performance.now() - lastInput > snapIdle) {
              target = centerForPos(nearestPos(scroll));
              snapped = true;
            }
          }
          const follow = dragging && dragPointerType !== "mouse" ? touchEase : snapped ? snapEase : ease;
          scroll += (target - scroll) * follow;

          const p = posMod(nearestPos(scroll));
          const srcIdx = readyIndices[p];
          if (srcIdx !== lastActiveSrc || p !== lastDisplayPos || readyIndices.length !== lastReadyCount) {
            lastActiveSrc = srcIdx;
            lastDisplayPos = p;
            lastReadyCount = readyIndices.length;
            setActive(srcIdx);
            setDisplayPos(p);
            setReadyCount(readyIndices.length);
          }
        }
        const rawSpeed = scroll - prevScroll;
        prevScroll = scroll;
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
        setCanvasOn(false);
      };
    };

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => setup());
    return () => mm.revert();
  }, [items, wheel, lensColor, defaultGamma, defaultBrightness]);

  const fallbackItems = items.filter((item) => !failedUrls[item.image]);
  const { fallbackFilterDefs, getFallbackFilterId } = useMemo(() => {
    const map = new Map<string, { id: string; gamma: number; gain: number }>();
    const defs: { id: string; gamma: number; gain: number }[] = [];
    for (const item of items) {
      const gamma = Math.max(item.gamma ?? defaultGamma, 0.1);
      const gain = item.brightness ?? defaultBrightness;
      if (Math.abs(gamma - 1) < 0.001 && Math.abs(gain - 1) < 0.001) continue;
      const key = `${gamma.toFixed(4)}_${gain.toFixed(4)}`;
      if (!map.has(key)) {
        const def = { id: `lgc-gamma-${filterPrefix}-${defs.length}`, gamma, gain };
        map.set(key, def);
        defs.push(def);
      }
    }
    return {
      fallbackFilterDefs: defs,
      getFallbackFilterId: (item: LiquidGlassItem) => {
        const gamma = Math.max(item.gamma ?? defaultGamma, 0.1);
        const gain = item.brightness ?? defaultBrightness;
        if (Math.abs(gamma - 1) < 0.001 && Math.abs(gain - 1) < 0.001) return undefined;
        return map.get(`${gamma.toFixed(4)}_${gain.toFixed(4)}`)?.id;
      },
    };
  }, [items, defaultGamma, defaultBrightness, filterPrefix]);
  const hasReady = readyCount > 0;
  const totalCount = canvasOn ? readyCount : fallbackItems.length;
  const safeDisplayPos = totalCount > 0 ? Math.min(displayPos, totalCount - 1) : 0;
  const current = canvasOn
    ? hasReady
      ? (items[active] ?? items[0] ?? null)
      : null
    : (fallbackItems[safeDisplayPos] ?? items[active] ?? fallbackItems[0] ?? null);

  useEffect(() => {
    const el = captionRef.current;
    if (!el || !canvasOn || !hasReady) return;
    const tween = gsap.fromTo(el, { yPercent: 20, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.35, ease: "power2.out" });
    return () => {
      tween.kill();
    };
  }, [active, canvasOn, hasReady]);

  const handleStep = (step: number) => {
    if (canvasOn) {
      goRef.current(step);
      return;
    }
    const len = fallbackItems.length;
    if (!len) return;
    const nextPos = (((safeDisplayPos + step) % len) + len) % len;
    const nextItem = fallbackItems[nextPos];
    const origIndex = items.indexOf(nextItem);
    setDisplayPos(nextPos);
    if (origIndex >= 0) setActive(origIndex);
    const node = itemRefs.current[origIndex >= 0 ? origIndex : nextPos];
    node?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  return (
    <section
      ref={wrapperRef}
      aria-label={ariaLabel}
      className={cn("relative flex min-h-[85svh] flex-col justify-between overflow-clip bg-background py-[var(--section-space)] text-foreground", className)}
    >
      {!canvasOn && fallbackFilterDefs.length > 0 && (
        <svg aria-hidden="true" width="0" height="0" className="pointer-events-none fixed size-0 overflow-hidden">
          <defs>
            {fallbackFilterDefs.map((def) => {
              const exponent = 1 / def.gamma;
              return (
                <filter key={def.id} id={def.id} colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
                  <feComponentTransfer>
                    <feFuncR type="gamma" amplitude={def.gain} exponent={exponent} offset={0} />
                    <feFuncG type="gamma" amplitude={def.gain} exponent={exponent} offset={0} />
                    <feFuncB type="gamma" amplitude={def.gain} exponent={exponent} offset={0} />
                  </feComponentTransfer>
                </filter>
              );
            })}
          </defs>
        </svg>
      )}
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
            canvasOn ? "sr-only" : "pb-20"
          )}
        >
          {fallbackItems.map((item, i) => {
            const origIndex = items.indexOf(item);
            const filterId = getFallbackFilterId(item);
            const body = (
              <div className="group relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt ?? item.title}
                  crossOrigin="anonymous"
                  draggable={false}
                  onError={() => {
                    setFailedUrls((prev) => (prev[item.image] ? prev : { ...prev, [item.image]: true }));
                  }}
                  style={{
                    objectPosition: `${Math.round((item.focalX ?? 0.5) * 100)}% ${Math.round((item.focalY ?? 0.35) * 100)}%`,
                    filter: filterId ? `url(#${filterId})` : undefined,
                  }}
                  className="block h-[35svh] w-auto object-cover"
                />
                <div className="mt-3">
                  <p className="font-serif text-lg leading-tight uppercase text-foreground">{item.title}</p>
                  {item.subtitle && <p className="font-mono text-xs opacity-60 uppercase">{item.subtitle}</p>}
                </div>
              </div>
            );
            return item.href ? (
              <a
                key={item.image}
                href={item.href}
                ref={(node) => {
                  itemRefs.current[origIndex >= 0 ? origIndex : i] = node;
                }}
                className="flex-none snap-center"
              >
                {body}
              </a>
            ) : (
              <div
                key={item.image}
                ref={(node) => {
                  itemRefs.current[origIndex >= 0 ? origIndex : i] = node;
                }}
                className="flex-none snap-center"
              >
                {body}
              </div>
            );
          })}
        </div>

        {canvasOn && current && (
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
        )}

        {current && totalCount > 0 && (
          <div className="absolute bottom-[6%] left-1/2 z-10 flex -translate-x-1/2 items-center gap-4">
            <button
              type="button"
              aria-label="Vorige project"
              onClick={() => handleStep(-1)}
              className="btn-secondary size-12 !p-0 !min-h-0 rounded-full flex items-center justify-center hover:text-primary transition-colors"
            >
              <ChevronLeft className="size-5" />
            </button>
            <p className="min-w-[4em] text-center font-mono text-xs tracking-widest tabular-nums text-foreground/80">
              {`${String(safeDisplayPos + 1).padStart(2, "0")} / ${String(totalCount).padStart(2, "0")}`}
            </p>
            <button
              type="button"
              aria-label="Volgende project"
              onClick={() => handleStep(1)}
              className="btn-primary size-12 !p-0 !min-h-0 rounded-full flex items-center justify-center transition-colors"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
