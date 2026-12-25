import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HighlightMarkerReveal from "@/components/library/osmo/text/HighlightMarkerReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type StepItem = {
  number: string;
  title: string;
  description: string;
  subItems: string[];
};

type Phase = {
  name: string;
  steps: StepItem[];
};

const PHASES: Phase[] = [
  {
    name: "PRE-PRODUCTIE",
    steps: [
      {
        number: "01",
        title: "KENNISMAKEN",
        description:
          "We bespreken je doel, doelgroep en budget, en waar het beeld te zien moet zijn. Daarna ontvang je een heldere offerte.",
        subItems: ["Intake · Doel en doelgroep · Planning · Offerte"],
      },
      {
        number: "02",
        title: "CONCEPT",
        description:
          "We vertalen je verhaal naar een visueel plan: de sfeer, de kleuren, de muziekrichting en de opbouw van de video of fotoserie.",
        subItems: ["Moodboard · Script · Storyboard · Look en muziekstijl"],
      },
      {
        number: "03",
        title: "VOORBEREIDEN",
        description:
          "Alles is geregeld voor de draaidag: locatie, tijden, apparatuur en toestemmingen, ook voor de drone.",
        subItems: [
          "Locatiecheck · Shotlist · Draaiboek · Licht en geluidsplan · Vluchtcheck",
        ],
      },
    ],
  },
  {
    name: "PRODUCTIE",
    steps: [
      {
        number: "04",
        title: "OPNEMEN",
        description:
          "Cinematisch gefilmd en gefotografeerd, met aandacht voor licht, compositie, beweging en geluid.",
        subItems: [
          "Cinemacamera · Fotografie · FPV-drone · 360° · Belichting · Audio-opname",
        ],
      },
    ],
  },
  {
    name: "POSTPRODUCTIE",
    steps: [
      {
        number: "05",
        title: "MONTEREN",
        description:
          "We selecteren het sterkste materiaal en bouwen het verhaal op, met ritme dat past bij de muziek.",
        subItems: ["Selectie · Ruwe montage · Muziek · Tempo en storytelling"],
      },
      {
        number: "06",
        title: "AFWERKEN",
        description:
          "Hier krijgt het beeld zijn karakter. Kleur en geluid worden tot in detail afgestemd en foto's zorgvuldig geretoucheerd.",
        subItems: [
          "Beeld: kleurcorrectie · color grading · motion graphics · VFX",
          "Geluid: sound design · soundeffects · voice-over · audiomix",
          "Foto: selectie · kleurbewerking · retouche",
        ],
      },
      {
        number: "07",
        title: "OPLEVEREN",
        description:
          "Je bekijkt de eerste versie en geeft feedback. Na akkoord ontvang je alles in de juiste formaten voor website en socials.",
        subItems: ["Feedbackronde 3x  16:9 en 9:16 · Ondertiteling · Online galerij"],
      },
    ],
  },
];

type ProcessTwoVoiceStepsProps = {
  className?: string;
};

export default function ProcessTwoVoiceSteps({ className }: ProcessTwoVoiceStepsProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const draw = useTransform(scrollYProgress, [0.1, 0.85], reduce ? [1, 1] : [0, 1]);

  return (
    <section
      ref={ref}
      aria-label="Werkwijze"
      className={cn("relative bg-[#8C221F] text-white py-[var(--section-space)] overflow-hidden", className)}
    >
      {/* Subtiele golvende lijn op de achtergrond */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 600"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full stroke-[#E6BCBA] opacity-15"
      >
        <motion.path
          d="M-70 80 C 208 13, 313 320, 590 187 C 799 93, 938 467, 1111 320"
          strokeWidth={2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: draw }}
        />
      </svg>

      <div className="relative mx-auto w-[var(--container)]">
        {/* Title and Intro */}
        <div className="mb-14 lg:mb-20 max-w-3xl">
          <HighlightMarkerReveal
            as="h2"
            title="WERKWIJZE"
            align="left"
            color="var(--foreground)"
            drawIn
            start="top 92%"
            className="font-serif uppercase text-[length:var(--text-h1)] font-normal text-white tracking-tight leading-none mb-4"
          />
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="font-sans text-base sm:text-lg lg:text-xl text-white/85 leading-relaxed font-light"
          >
            Van eerste idee tot laatste export. Zeven stappen voor video en fotografie, zodat je altijd weet waar we staan en wat je kunt verwachten.
          </motion.p>
        </div>

        {/* Phases & Steps */}
        <div className="flex flex-col">
          {PHASES.map((phase) => (
            <div key={phase.name} className="flex flex-col">
              {/* Phase Header */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
                className="pt-10 pb-4 lg:pt-14 lg:pb-6"
              >
                <span className="font-sans text-xs sm:text-sm uppercase tracking-[0.25em] text-[#E6BCBA] font-semibold">
                  FASE: {phase.name}
                </span>
              </motion.div>

              {/* Steps in Phase */}
              <ol className="flex flex-col">
                {phase.steps.map((step) => (
                  <motion.li
                    key={step.number}
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6 }}
                    className="relative border-t border-white/20 py-7 lg:py-9 grid grid-cols-1 lg:grid-cols-12 gap-y-3 lg:gap-x-6 items-baseline"
                  >
                    {/* Number */}
                    <div className="lg:col-span-2 font-serif italic text-3xl sm:text-4xl lg:text-5xl text-[#E6BCBA] leading-none">
                      {step.number}
                    </div>

                    {/* Title */}
                    <h3 className="lg:col-span-4 font-serif uppercase text-2xl sm:text-3xl lg:text-4xl font-normal text-white tracking-normal leading-tight">
                      {step.title}
                    </h3>

                    {/* Description & Sub-items */}
                    <div className="lg:col-span-6 flex flex-col gap-2">
                      <p className="font-sans text-base lg:text-lg text-white/90 leading-relaxed font-light">
                        {step.description}
                      </p>
                      <div className="mt-1 flex flex-col gap-1 text-xs sm:text-sm text-[#E6BCBA]/90 font-sans leading-normal font-normal">
                        {step.subItems.map((sub, i) => (
                          <div key={i}>{sub}</div>
                        ))}
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          ))}
          {/* Bottom border line */}
          <div className="border-t border-white/20" />
        </div>
      </div>
    </section>
  );
}
