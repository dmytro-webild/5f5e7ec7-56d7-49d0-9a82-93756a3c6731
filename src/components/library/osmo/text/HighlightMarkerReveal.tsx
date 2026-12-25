"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(ScrollTrigger, SplitText);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type MarkerDirection = "left" | "right" | "up" | "down";
type MarkerTag = "h1" | "h2" | "h3" | "p" | "div" | "span";

interface HighlightMarkerRevealProps {
  title?: string;
  children?: ReactNode;
  splitKey?: string;
  as?: MarkerTag;
  align?: "left" | "center";
  direction?: MarkerDirection;
  color?: string;
  start?: string;
  stagger?: number;
  delay?: number;
  fromEnd?: boolean;
  drawIn?: boolean;
  ariaLabel?: string;
  className?: string;
}

const directionMap = {
  right: { prop: "scaleX", origin: "right center", drawOrigin: "left center" },
  left: { prop: "scaleX", origin: "left center", drawOrigin: "right center" },
  up: { prop: "scaleY", origin: "center top", drawOrigin: "center bottom" },
  down: { prop: "scaleY", origin: "center bottom", drawOrigin: "center top" },
} as const;

const HighlightMarkerReveal = ({
  title,
  children,
  splitKey,
  as = "h2",
  align = "center",
  direction = "right",
  color = "var(--color-primary)",
  start = "top 90%",
  stagger = 100,
  delay = 0,
  fromEnd = false,
  drawIn = false,
  ariaLabel,
  className,
}: HighlightMarkerRevealProps) => {
  const elRef = useRef<HTMLElement | null>(null);
  const setRef = (node: HTMLElement | null) => {
    elRef.current = node;
  };
  const content = children ?? title ?? "";
  const depKey = splitKey ?? (typeof title === "string" ? title : "");

  useGSAP(
    () => {
      const el = elRef.current;
      if (!el) return;
      const dir = directionMap[direction];
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let tl: gsap.core.Timeline | null = null;
        let st: ScrollTrigger | null = null;
        let played = false;
        const linesClass =
          align === "center"
            ? "relative block w-fit max-w-full mx-auto overflow-hidden mt-[-0.055em] mb-[-0.205em] pb-[0.15em]"
            : "relative block w-fit max-w-full overflow-hidden mt-[-0.055em] mb-[-0.205em] pb-[0.15em]";

        const split = SplitText.create(el, {
          type: "lines",
          linesClass,
          autoSplit: true,
          onSplit(self) {
            tl?.kill();
            st?.kill();
            el.querySelectorAll("[data-marker-bar]").forEach((bar) => bar.remove());
            if (played) return;

            const lines = self.lines;
            const timeline = gsap.timeline({ paused: true, delay });
            lines.forEach((line, i) => {
              const bar = document.createElement("div");
              bar.setAttribute("data-marker-bar", "");
              bar.setAttribute("aria-hidden", "true");
              bar.className = "pointer-events-none absolute inset-x-0 inset-y-[-0.055em] z-[1]";
              Object.assign(bar.style, {
                backgroundColor: color,
                transformOrigin: dir.origin,
                opacity: "1",
              });
              line.appendChild(bar);
              const index = fromEnd ? lines.length - 1 - i : i;
              const at = index * (stagger / 1000);
              if (drawIn) {
                gsap.set(line, { color: "transparent" });
                gsap.set(bar, { [dir.prop]: 0, transformOrigin: dir.drawOrigin });
                timeline.to(bar, { [dir.prop]: 1, duration: 0.48, ease: "expo.out" }, at);
                timeline.set(line, { clearProps: "color" }, at + 0.48);
                timeline.set(bar, { transformOrigin: dir.origin }, at + 0.48);
              }
              timeline.to(bar, { [dir.prop]: 0, duration: 0.56, ease: "power3.inOut" }, drawIn ? at + 0.49 : at);
            });
            tl = timeline;

            const triggerPlay = () => {
              if (played) return;
              played = true;
              timeline.play();
            };

            st = ScrollTrigger.create({
              trigger: el,
              start,
              once: true,
              onEnter: triggerPlay,
              onEnterBack: triggerPlay,
            });

            if (st.progress > 0 || el.getBoundingClientRect().top < window.innerHeight * 0.92) {
              triggerPlay();
            }
          },
        });

        return () => {
          tl?.kill();
          st?.kill();
          split.revert();
          el.querySelectorAll("[data-marker-bar]").forEach((bar) => bar.remove());
        };
      });
      return () => mm.revert();
    },
    { scope: elRef, dependencies: [depKey, align, direction, color, start, stagger, delay, fromEnd, drawIn] },
  );

  const Tag = as;

  return (
    <Tag
      ref={setRef}
      aria-label={ariaLabel}
      className={cn(
        "m-0",
        !className && "text-center text-[11vw] font-black uppercase leading-[0.9] tracking-[-0.03em] text-foreground md:text-[6vw]",
        className,
      )}
    >
      {content}
    </Tag>
  );
};

export default HighlightMarkerReveal;
