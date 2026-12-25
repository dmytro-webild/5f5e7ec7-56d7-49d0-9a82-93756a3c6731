"use client";

import type { ComponentProps } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import HighlightMarkerReveal from "@/components/library/osmo/text/HighlightMarkerReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type JetexTitleProps = {
  heavy?: string;
  serif?: string;
  serifFirst?: boolean;
  as?: "h1" | "h2" | "h3" | "p";
  align?: "left" | "center";
  delay?: number;
  markerColor?: string;
  className?: string;
  inViewMargin?: ComponentProps<typeof ColorBlockReveal>["inViewMargin"];
};

const JetexTitle = ({
  heavy,
  serif,
  serifFirst = false,
  as = "h2",
  align = "left",
  delay = 0,
  markerColor = "var(--primary)",
  className,
}: JetexTitleProps) => {
  const Tag = as === "p" ? "div" : as;
  const lines = [
    heavy ? { text: heavy, serif: false } : null,
    serif ? { text: serif, serif: true } : null,
  ].filter(Boolean) as { text: string; serif: boolean }[];
  if (serifFirst) lines.reverse();
  if (!lines.length) return null;
  return (
    <Tag
      className={cn(
        "flex flex-col text-[length:var(--text-h1)] leading-[0.9] [overflow-wrap:anywhere]",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {lines.map((line, i) => (
        <HighlightMarkerReveal
          key={`${line.serif ? "serif" : "heavy"}-${line.text}`}
          as="span"
          splitKey={line.text}
          align={align}
          color={markerColor}
          delay={delay + i * 0.12}
          start="top 92%"
          stagger={100}
          drawIn
          className={cn(
            "block w-fit max-w-full pb-[0.06em]",
            line.serif && "font-serif font-normal uppercase tracking-[-0.01em] [font-stretch:100%]",
          )}
        >
          {line.serif ? <span className="opacity-75">{line.text}</span> : line.text}
        </HighlightMarkerReveal>
      ))}
    </Tag>
  );
};

export default JetexTitle;
