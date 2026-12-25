import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import HighlightMarkerReveal from "@/components/library/osmo/text/HighlightMarkerReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutTwoVoiceStatementProps = {
  monogram?: string;
  label?: string;
  text?: string;
  serifWords?: string[];
  markerColor?: string;
  ariaLabel?: string;
  className?: string;
};

const clean = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const AboutTwoVoiceStatement = ({
  monogram = "AV",
  label = "Founder's promise",
  text = "Every traveller who flies with us is a guest, not a passenger.",
  serifWords = ["guest", "passenger"],
  markerColor = "var(--primary)",
  ariaLabel,
  className,
}: AboutTwoVoiceStatementProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const marks = serifWords.map(clean);
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <section aria-label={ariaLabel ?? label ?? "About"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {monogram && (
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease }}
            className="mb-[clamp(1rem,2vw,1.5rem)] font-serif text-[length:var(--text-h3)] italic leading-none opacity-80"
          >
            {monogram}
          </motion.p>
        )}
        {label && (
          <p className="mb-[clamp(1.5rem,3vw,2.5rem)] text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">
            {label}
          </p>
        )}
        {words.length > 0 && (
          <HighlightMarkerReveal
            as="h2"
            splitKey={text}
            ariaLabel={text}
            align="center"
            color={markerColor}
            drawIn
            stagger={110}
            start="top 90%"
            className="max-w-[18ch] text-center text-[length:var(--text-display)] leading-[0.92] [overflow-wrap:anywhere]"
          >
            {words.map((word, i) => {
              const serif = marks.includes(clean(word));
              const spacer = i < words.length - 1 ? " " : "";
              return (
                <Fragment key={`${i}-${word}`}>
                  {serif ? (
                    <span className="font-serif font-normal tracking-[-0.01em] opacity-85 [font-stretch:100%]">
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                  {spacer}
                </Fragment>
              );
            })}
          </HighlightMarkerReveal>
        )}
      </div>
    </section>
  );
};

export default AboutTwoVoiceStatement;
