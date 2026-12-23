"use client";

import { useId } from "react";

export interface DaanVisualsLensLogoProps {
  size?: number | string;
  ringAngles?: {
    r1?: number; // hub / sunburst
    r2?: number; // inner notches
    r3?: number; // mid aperture blades
    r4?: number; // outer grid blocks
    r5?: number; // outer focal tick rim
  };
  ringScales?: {
    r1?: number;
    r2?: number;
    r3?: number;
    r4?: number;
    r5?: number;
  };
  ringOpacities?: {
    r1?: number;
    r2?: number;
    r3?: number;
    r4?: number;
    r5?: number;
  };
  showText?: boolean;
  textBlur?: number;
  textOpacity?: number;
  flareOpacity?: number;
  flareScale?: number;
  apertureOpenRatio?: number; // 0 (closed) to 1 (fully expanded outwards)
  isMobile?: boolean;
  className?: string;
  showRecDot?: boolean;
  scrollProgress?: number; // 0..1 for corner scroll ring
  showProgressRing?: boolean;
  onClick?: () => void;
}

export default function DaanVisualsLensLogo({
  size = 400,
  ringAngles = {},
  ringScales = {},
  ringOpacities = {},
  showText = true,
  textBlur = 0,
  textOpacity = 1,
  flareOpacity = 0,
  flareScale = 1,
  apertureOpenRatio = 0,
  isMobile = false,
  className = "",
  showRecDot = false,
  scrollProgress = 0,
  showProgressRing = false,
  onClick,
}: DaanVisualsLensLogoProps) {
  const uid = useId().replace(/:/g, "_");
  const { r1 = 0, r2 = 0, r3 = 0, r4 = 0, r5 = 0 } = ringAngles;
  const { r1: s1 = 1, r2: s2 = 1, r3: s3 = 1, r4: s4 = 1, r5: s5 = 1 } = ringScales;
  const { r1: o1 = 1, r2: o2 = 1, r3: o3 = 1, r4: o4 = 1, r5: o5 = 1 } = ringOpacities;

  // Aperture expansion calculations for 3D fly-through zoom
  const open = Math.max(0, apertureOpenRatio);
  const scaleR5 = s5 * (1 + open * 14);
  const scaleR4 = s4 * (1 + open * 10);
  const scaleR3 = s3 * (1 + open * 6.5);
  const scaleR2 = s2 * (1 + open * 3.8);
  const scaleR1 = s1 * (1 + open * 1.8);

  const opacityR5 = Math.max(0, o5 * (1 - open * 1.8));
  const opacityR4 = Math.max(0, o4 * (1 - open * 1.6));
  const opacityR3 = Math.max(0, o3 * (1 - open * 1.4));
  const opacityR2 = Math.max(0, o2 * (1 - open * 1.2));
  const opacityR1 = Math.max(0, o1 * (1 - open * 2.0));

  // Outer ring progress calculation for scroll
  const radiusProgress = 194;
  const circumference = 2 * Math.PI * radiusProgress;
  const strokeDashoffset = circumference * (1 - Math.min(1, Math.max(0, scrollProgress)));

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${onClick ? "cursor-pointer" : ""} ${className}`}
      style={{ width: size, height: size }}
      onClick={onClick}
    >
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {/* Radial gradient background */}
          <radialGradient id={`hubGrad_${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4a0408" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#240204" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#0c0102" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#000000" stopOpacity="1" />
          </radialGradient>

          {/* Red flare glow filter */}
          <filter id={`flareGlow_${uid}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur1" />
            <feGaussianBlur stdDeviation="3" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Text blur filter */}
          {textBlur > 0 && (
            <filter id={`textBlurFilter_${uid}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation={textBlur} />
            </filter>
          )}

          {/* Flare beam gradient */}
          <linearGradient id={`flareBeam_${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff1e27" stopOpacity="0" />
            <stop offset="25%" stopColor="#ff1e27" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="75%" stopColor="#ff1e27" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ff1e27" stopOpacity="0" />
          </linearGradient>

          {/* Red highlight gradient for ring elements */}
          <linearGradient id={`redAccent_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff2a32" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#990b10" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* --- BACKGROUND HUB & SUNBURST (Ring 1) --- */}
        <g
          style={{
            transformOrigin: "200px 200px",
            transform: `rotate(${r1}deg) scale(${scaleR1})`,
            opacity: opacityR1,
            transition: "transform 0.05s linear",
          }}
        >
          {/* Dark red radial core */}
          <circle cx="200" cy="200" r="186" fill={`url(#hubGrad_${uid})`} />

          {/* Radial fine lines (Sunburst hub) */}
          <g opacity="0.35" stroke="#ff1e27" strokeWidth="0.75">
            {Array.from({ length: isMobile ? 36 : 72 }).map((_, i) => {
              const angle = (i * (360 / (isMobile ? 36 : 72))) * (Math.PI / 180);
              const x1 = 200 + Math.cos(angle) * 20;
              const y1 = 200 + Math.sin(angle) * 20;
              const x2 = 200 + Math.cos(angle) * 175;
              const y2 = 200 + Math.sin(angle) * 175;
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>
        </g>

        {/* --- INNER NOTCHES RING (Ring 2: r = 55..90) --- */}
        <g
          style={{
            transformOrigin: "200px 200px",
            transform: `rotate(${r2}deg) scale(${scaleR2})`,
            opacity: opacityR2,
            transition: "transform 0.05s linear",
          }}
        >
          <circle cx="200" cy="200" r="65" stroke="#ff1e27" strokeWidth="1" strokeDasharray="4 6" fill="none" opacity="0.6" />
          <circle cx="200" cy="200" r="82" stroke="#ff1e27" strokeWidth="1.5" strokeDasharray="12 18" fill="none" opacity="0.8" />
          
          {/* Inner block notches */}
          {Array.from({ length: 8 }).map((_, i) => {
            const rot = i * 45;
            return (
              <g key={i} transform={`rotate(${rot} 200 200)`}>
                <rect x="194" y="112" width="12" height="10" fill="#000000" stroke="#ff1e27" strokeWidth="1.2" rx="1" />
                <rect x="197" y="115" width="6" height="4" fill="#ff1e27" opacity="0.75" />
              </g>
            );
          })}
        </g>

        {/* --- MID APERTURE BLADES RING (Ring 3: r = 95..135) --- */}
        <g
          style={{
            transformOrigin: "200px 200px",
            transform: `rotate(${r3}deg) scale(${scaleR3})`,
            opacity: opacityR3,
            transition: "transform 0.05s linear",
          }}
        >
          <circle cx="200" cy="200" r="102" stroke="#ffffff" strokeWidth="1" opacity="0.25" fill="none" />
          <circle cx="200" cy="200" r="132" stroke="#ff1e27" strokeWidth="1.2" opacity="0.7" fill="none" />

          {/* Aperture blade blocks */}
          {Array.from({ length: isMobile ? 6 : 10 }).map((_, i) => {
            const rot = i * (360 / (isMobile ? 6 : 10));
            const isFilled = i % 2 === 0;
            return (
              <g key={i} transform={`rotate(${rot} 200 200)`}>
                <path
                  d="M 184 72 L 216 72 L 210 96 L 190 96 Z"
                  fill={isFilled ? `#0c0203` : `rgba(255, 30, 39, 0.25)`}
                  stroke="#ff1e27"
                  strokeWidth="1.5"
                />
                <rect x="193" y="77" width="14" height="12" fill={isFilled ? "#ff1e27" : "#ffffff"} opacity={isFilled ? 0.9 : 0.4} />
              </g>
            );
          })}
        </g>

        {/* --- OUTER GRID RING (Ring 4: r = 140..175) --- */}
        <g
          style={{
            transformOrigin: "200px 200px",
            transform: `rotate(${r4}deg) scale(${scaleR4})`,
            opacity: opacityR4,
            transition: "transform 0.05s linear",
          }}
        >
          <circle cx="200" cy="200" r="148" stroke="#ff1e27" strokeWidth="1" strokeDasharray="3 3" fill="none" opacity="0.5" />
          <circle cx="200" cy="200" r="176" stroke="#ff1e27" strokeWidth="1.5" fill="none" opacity="0.85" />

          {/* Outer segment block tiles */}
          {Array.from({ length: isMobile ? 8 : 14 }).map((_, i) => {
            const rot = i * (360 / (isMobile ? 8 : 14));
            const isRed = i % 3 === 0;
            const isWhite = i % 5 === 0;
            return (
              <g key={i} transform={`rotate(${rot} 200 200)`}>
                <path
                  d="M 178 30 L 222 30 L 218 50 L 182 50 Z"
                  fill={isRed ? "url(#redAccent_" + uid + ")" : isWhite ? "rgba(255,255,255,0.15)" : "#0a0a0c"}
                  stroke="#ff1e27"
                  strokeWidth="1.2"
                  opacity={isRed ? 0.9 : 0.75}
                />
                {isRed && <line x1="185" y1="40" x2="215" y2="40" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />}
              </g>
            );
          })}
        </g>

        {/* --- OUTER FOCAL RIM & TICKS (Ring 5: r = 180..192) --- */}
        <g
          style={{
            transformOrigin: "200px 200px",
            transform: `rotate(${r5}deg) scale(${scaleR5})`,
            opacity: opacityR5,
            transition: "transform 0.05s linear",
          }}
        >
          {/* Main outer boundary circle */}
          <circle cx="200" cy="200" r="188" stroke="#ff1e27" strokeWidth="2" fill="none" />
          
          {/* Focal tick marks around rim */}
          {Array.from({ length: isMobile ? 30 : 60 }).map((_, i) => {
            const rot = i * (360 / (isMobile ? 30 : 60));
            const isMajor = i % (isMobile ? 5 : 5) === 0;
            return (
              <line
                key={i}
                x1="200"
                y1={isMajor ? "6" : "10"}
                x2="200"
                y2="14"
                stroke="#ff1e27"
                strokeWidth={isMajor ? "2" : "1"}
                opacity={isMajor ? "1" : "0.55"}
                transform={`rotate(${rot} 200 200)`}
              />
            );
          })}
        </g>

        {/* --- SCROLL PROGRESS RING (For corner logo) --- */}
        {showProgressRing && (
          <circle
            cx="200"
            cy="200"
            r={radiusProgress}
            fill="none"
            stroke="#ff1e27"
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 200 200)"
            className="transition-[stroke-dashoffset] duration-150 ease-out"
          />
        )}

        {/* --- CENTER LOGO TYPOGRAPHY & LIGHT FLARE ("DaanVisuals") --- */}
        {showText && (
          <g
            style={{
              opacity: textOpacity,
              filter: textBlur > 0 ? `url(#textBlurFilter_${uid})` : undefined,
            }}
          >
            {/* Custom DaanVisuals typography */}
            <g transform="translate(200, 200)">
              {/* "DaanVisuals" styled SVG text */}
              <text
                x="0"
                y="8"
                textAnchor="middle"
                fill="#ffffff"
                style={{
                  fontFamily: "Inter, system-ui, -apple-system, sans-serif",
                  fontWeight: 900,
                  fontSize: "38px",
                  letterSpacing: "-0.03em",
                }}
              >
                DaanVisuals
              </text>
              {/* Stylized top line over "aa" to mirror the custom brand logotype */}
              <rect x="-42" y="-22" width="34" height="4" fill="#ffffff" rx="1" />
            </g>

            {/* Red light flare overlay when snapping into focus */}
            {flareOpacity > 0 && (
              <g
                style={{
                  transformOrigin: "200px 200px",
                  transform: `scale(${flareScale})`,
                  opacity: flareOpacity,
                  filter: `url(#flareGlow_${uid})`,
                }}
              >
                {/* Horizontal flare streak */}
                <rect x="20" y="196" width="360" height="8" fill={`url(#flareBeam_${uid})`} />
                {/* Center flare glow pulse */}
                <circle cx="200" cy="200" r="35" fill="#ff1e27" opacity="0.6" />
                <circle cx="200" cy="200" r="18" fill="#ffffff" opacity="0.9" />
              </g>
            )}
          </g>
        )}
      </svg>

      {/* --- BLINKING RED "REC" DOT (Corner hover indicator) --- */}
      {showRecDot && (
        <div className="absolute top-0 right-0 flex items-center gap-1 bg-black/80 text-[#ff1e27] border border-[#ff1e27]/60 rounded-full px-1.5 py-0.5 text-[9px] font-mono font-bold tracking-widest shadow-[0_0_10px_rgba(255,30,39,0.8)]">
          <span className="size-2 rounded-full bg-[#ff1e27] animate-ping inline-block" />
          <span>REC</span>
        </div>
      )}
    </div>
  );
}
