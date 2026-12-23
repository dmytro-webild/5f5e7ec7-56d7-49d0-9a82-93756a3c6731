"use client";

import { useEffect, useState, useRef } from "react";
import DaanVisualsLensLogo from "./DaanVisualsLensLogo";

export default function DaanVisualsCornerLogo() {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hoverAngle, setHoverAngle] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalH > 0 ? currentY / totalH : 0;
      setScrollY(currentY);
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Continuous spin acceleration on hover
  useEffect(() => {
    if (!isHovered) return;
    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setHoverAngle((prev) => (prev + dt * 120) % 360);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isHovered]);

  const ringAngles = {
    r1: scrollY * 0.08 + hoverAngle * 0.5,
    r2: -scrollY * 0.14 - hoverAngle * 0.8,
    r3: scrollY * 0.22 + hoverAngle * 1.2,
    r4: -scrollY * 0.32 - hoverAngle * 1.6,
    r5: scrollY * 0.06 + hoverAngle * 0.4,
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex items-center justify-center cursor-pointer group"
      aria-label="Terug naar boven"
      title="Terug naar boven"
    >
      <div className="w-[40px] h-[40px] md:w-[56px] md:h-[56px]">
        <DaanVisualsLensLogo
          size="100%"
          showText={false}
          ringAngles={ringAngles}
          showProgressRing={true}
          scrollProgress={scrollProgress}
          showRecDot={isHovered}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        />
      </div>
    </div>
  );
}
