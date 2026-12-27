import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const AUTO_ADVANCE_MS = 9500;
const SWIPE_THRESHOLD = 40;

const QUOTE_FIGURE_CLASS = "col-start-1 row-start-1 flex flex-col items-center gap-[clamp(0.875rem,1.8vw,1.25rem)]";
const QUOTE_BLOCK_CLASS = "text-balance font-serif text-[clamp(1.125rem,0.95rem+0.7vw,1.5rem)] leading-[1.35] tracking-[0] [overflow-wrap:anywhere]";
const QUOTE_NAME_CLASS = "text-[length:var(--text-small)] font-extrabold uppercase [font-stretch:80%]";
const QUOTE_ROLE_CLASS = "text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-60";

type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  imageSrc: string;
  imageAlt?: string;
  imagePosition?: string;
};

type TestimonialFanStackProps = {
  monogram?: string;
  heavyTitle?: string;
  serifTitle?: string;
  items?: Testimonial[];
  ariaLabel?: string;
  className?: string;
};

type FanCardProps = {
  item: Testimonial;
  offset: number;
  open: MotionValue<number>;
  widen: MotionValue<number>;
  turn: number;
  onSelect: () => void;
};

const FanCard = ({ item, offset, open, widen, turn, onSelect }: FanCardProps) => {
  const kit = useKitMotion();
  const reduce = useReducedMotion();
  const active = offset === 0;
  const slot = useMotionValue(offset);
  const rotate = useTransform(() => slot.get() * 8 * open.get() * widen.get());
  const x = useTransform(() => `${slot.get() * 14 * open.get() * widen.get()}%`);
  const y = useTransform(() => {
    const distance = Math.abs(slot.get());
    return -distance * 25 + (distance * 20 + distance * 25) * open.get();
  });
  const imageStyle = item.imagePosition ? { objectPosition: item.imagePosition } : undefined;

  useEffect(() => {
    if (reduce) {
      slot.set(offset);
      return;
    }
    const controls = animate(slot, offset, { duration: kit.base, ease: kit.ease });
    return () => controls.stop();
  }, [offset, reduce, slot, kit.base, kit.ease]);

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-label={`Bekijk ervaring van ${item.name}`}
      aria-pressed={active}
      animate={{ scale: active ? 1.08 : 1 }}
      transition={{ duration: kit.base, ease: kit.ease }}
      style={{ rotate, x, y, zIndex: active ? 30 : 20 - Math.round(Math.abs(offset) * 2), transformOrigin: "50% 160%" }}
      className={cn(
        "absolute left-1/2 top-[2.25rem] -ml-[calc(var(--fan-w)/2)] block aspect-[5/7] w-[var(--fan-w)] cursor-pointer appearance-none overflow-hidden rounded-[var(--radius-image)] border-0 bg-transparent p-0 text-secondary-foreground shadow-[0_1.5rem_3rem_-1.5rem_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-foreground lg:top-[3.25rem]",
        Math.abs(offset) > 2 && "hidden lg:block",
      )}
    >
      <Media
        src={item.imageSrc}
        alt={item.imageAlt ?? item.name}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={imageStyle}
        className="h-full w-full object-cover"
      />
      {active && turn > 0 && (
        <ColorBlockReveal
          key={turn}
          src={item.imageSrc}
          alt=""
          direction="right"
          colorClassName="bg-current"
          inViewMargin="0px"
          draggable={false}
          contentStyle={imageStyle}
          className="absolute inset-0"
        />
      )}
    </motion.button>
  );
};

const TestimonialFanStack = ({ monogram, heavyTitle = "Trusted", serifTitle = "By many", items = [], ariaLabel, className }: TestimonialFanStackProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "150%");
  const fanRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; id: number } | null>(null);
  const swipedRef = useRef(false);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const list = items.slice(0, 9);
  const count = list.length;
  const [active, setActive] = useState(0);
  const [turn, setTurn] = useState(0);
  const inView = useInView(fanRef, { once: true, margin: "0px 0px -30% 0px" });
  const fanReady = useImageReady(fanRef, inView);
  const onScreen = useInView(fanRef);
  const open = useSpring(reduce ? 1 : 0, { stiffness: 200, damping: 22 });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const scrollWiden = useTransform(scrollYProgress, [0.35, 0.75], [1, 1.15], { clamp: true });
  const still = useTransform(scrollYProgress, () => 1);
  const widen = reduce ? still : scrollWiden;

  useEffect(() => {
    if ((inView && fanReady) || reduce) open.set(1);
  }, [inView, fanReady, reduce, open]);

  useEffect(() => {
    if (reduce || !onScreen || count < 2) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive((value) => (value + 1) % count);
      setTurn((value) => value + 1);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [reduce, onScreen, count, active]);

  const handleSelect = (index: number) => {
    if (swipedRef.current) {
      swipedRef.current = false;
      return;
    }
    if (index === active) return;
    setActive(index);
    setTurn((value) => value + 1);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (count < 2) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragStartRef.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start || start.id !== event.pointerId) return;
    dragStartRef.current = null;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      swipedRef.current = true;
      window.setTimeout(() => {
        swipedRef.current = false;
      }, 0);
      const step = dx < 0 ? 1 : -1;
      setActive((value) => (value + step + count) % count);
      setTurn((value) => value + 1);
    }
  };

  const handlePointerCancel = () => {
    dragStartRef.current = null;
  };

  const current = list[active] ?? list[0];
  if (!current) return null;

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? [heavyTitle, serifTitle].filter(Boolean).join(" ")}
      className={cn("relative overflow-x-clip bg-secondary py-[var(--section-space)] text-secondary-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        <div className="flex flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] text-center">
          {monogram && <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-60">{monogram}</p>}
          <JetexTitle heavy={heavyTitle} serif={serifTitle} align="center" markerColor="var(--foreground)" />
        </div>
        <div
          ref={fanRef}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          className="relative mt-[clamp(1rem,2vw,1.5rem)] h-[calc(var(--fan-w)*1.4+6.25rem)] w-full touch-pan-y select-none [--fan-w:clamp(7.5rem,30vw,10rem)] lg:h-[calc(var(--fan-w)*1.4+9.25rem)] lg:[--fan-w:clamp(10rem,18vw,16.5rem)]"
        >
          {list.map((item, index) => {
            const relative = (((index - active) % count) + count) % count;
            return (
              <FanCard
                key={`${item.name}-${item.imageSrc}`}
                item={item}
                offset={relative > count / 2 ? relative - count : relative}
                open={open}
                widen={widen}
                turn={turn}
                onSelect={() => handleSelect(index)}
              />
            );
          })}
        </div>
        <div aria-live="polite" className="mt-[clamp(1.25rem,2.5vw,2rem)] grid w-full max-w-[36rem] items-start text-center">
          {list.map((item) => (
            <figure
              key={`sizer-${item.name}-${item.imageSrc}`}
              aria-hidden="true"
              className={cn(QUOTE_FIGURE_CLASS, "pointer-events-none invisible select-none")}
            >
              <blockquote className={QUOTE_BLOCK_CLASS}>
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className="flex flex-col items-center gap-1">
                <p className={QUOTE_NAME_CLASS}>{item.name}</p>
                {item.role && <p className={QUOTE_ROLE_CLASS}>{item.role}</p>}
              </figcaption>
            </figure>
          ))}
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={`${current.name}-${active}`}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: kit.fast, ease: kit.ease }}
              className={QUOTE_FIGURE_CLASS}
            >
              <blockquote className={QUOTE_BLOCK_CLASS}>
                <p>{current.quote}</p>
              </blockquote>
              <figcaption className="flex flex-col items-center gap-1">
                <p className={QUOTE_NAME_CLASS}>{current.name}</p>
                {current.role && <p className={QUOTE_ROLE_CLASS}>{current.role}</p>}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default TestimonialFanStack;
