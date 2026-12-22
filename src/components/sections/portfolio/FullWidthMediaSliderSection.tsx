import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX, Film, Image as ImageIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface FullWidthMediaItem {
  type: "video" | "afbeelding" | "image";
  link: string;
  poster?: string;
  titel: string;
}

export interface FullWidthMediaSliderSectionProps {
  eyebrow?: string;
  title?: string;
  serifTitle?: string;
  description?: string;
  items?: FullWidthMediaItem[];
  ariaLabel?: string;
  className?: string;
}

const DEFAULT_FULL_WIDTH_MEDIA_ITEMS: FullWidthMediaItem[] = [
  {
    type: "video",
    link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797964414356-kq0i1zup.mp4",
    poster: "https://visualsofdaan.nl/media/artiest/yellowclaw.jpg",
    titel: "Cinematic Highlights 2026",
  },
  {
    type: "afbeelding",
    link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
    titel: "On Location Shoot & Production",
  },
  {
    type: "afbeelding",
    link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
    titel: "Monochrome Studio Portrait",
  },
  {
    type: "video",
    link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797969453846-2pgklgvm.mp4",
    poster: "https://visualsofdaan.nl/media/artiest/lies.jpg",
    titel: "Aftermovie & Live Footage",
  },
  {
    type: "afbeelding",
    link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
    titel: "Cinematic Neon Visuals",
  },
];

const FALLBACK_VIDEOS = [
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797964414356-kq0i1zup.mp4",
  "https://videos.pexels.com/video-files/3917517/3917517-sd_960_506_25fps.mp4",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797969453846-2pgklgvm.mp4",
];

const FALLBACK_IMAGES = [
  "https://visualsofdaan.nl/media/artiest/yellowclaw.jpg",
  "https://img.b2bpic.net/free-photo/man-holding-red-smoke-grenade_410324-47.jpg",
  "https://visualsofdaan.nl/media/artiest/lies.jpg",
  "https://visualsofdaan.nl/media/artiest/russo-hello.jpg",
];

export default function FullWidthMediaSliderSection({
  eyebrow = "Media Showcase",
  title = "Full Width",
  serifTitle = "Media Slider",
  description = "Gecombineerde video- en fotocarousel over de volle breedte met automatische weergave in 16:9 verhouding.",
  items = DEFAULT_FULL_WIDTH_MEDIA_ITEMS,
  ariaLabel = "Full Width Media Slider",
  className = "",
}: FullWidthMediaSliderSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);
  const [imgErrorState, setImgErrorState] = useState<{ [key: number]: boolean }>({});

  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
  const activeItems = items && items.length > 0 ? items : DEFAULT_FULL_WIDTH_MEDIA_ITEMS;
  const totalItems = activeItems.length;

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex((((index % totalItems) + totalItems) % totalItems));
  }, [totalItems]);

  const nextSlide = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const isNearView = useCallback((index: number) => {
    if (totalItems <= 3) return true;
    const diff = Math.abs(index - currentIndex);
    return diff <= 1 || diff === totalItems - 1;
  }, [currentIndex, totalItems]);

  useEffect(() => {
    const currentItem = activeItems[currentIndex];
    const isVideo = currentItem?.type === "video";

    Object.entries(videoRefs.current).forEach(([key, videoEl]) => {
      const idx = Number(key);
      if (videoEl && idx !== currentIndex) {
        videoEl.pause();
        try {
          videoEl.currentTime = 0;
        } catch {
          // ignore
        }
      }
    });

    if (isVideo) {
      const currentVideo = videoRefs.current[currentIndex];
      if (currentVideo) {
        currentVideo.muted = isMuted;
        const playPromise = currentVideo.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            currentVideo.muted = true;
            currentVideo.play().catch(() => {});
          });
        }
      }
    } else {
      const timer = setTimeout(() => {
        nextSlide();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [currentIndex, activeItems, isMuted, nextSlide]);

  const toggleMute = () => {
    const newMuteState = !isMuted;
    setIsMuted(newMuteState);
    const activeVideo = videoRefs.current[currentIndex];
    if (activeVideo) {
      activeVideo.muted = newMuteState;
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchEndX(null);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const diff = touchStartX - touchEndX;
    const minSwipeDistance = 40;

    if (diff > minSwipeDistance) {
      nextSlide();
    } else if (diff < -minSwipeDistance) {
      prevSlide();
    }

    setTouchStartX(null);
    setTouchEndX(null);
  };

  const currentItem = activeItems[currentIndex];

  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative w-full py-[var(--section-space)] bg-background text-foreground overflow-hidden", className)}
    >
      {/* Header aligned with existing site sections */}
      {(eyebrow || title || serifTitle || description) && (
        <div className="relative mx-auto w-[var(--container)] mb-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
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

      {/* Main Carousel Stage */}
      <div className="w-[var(--container)] mx-auto">
        <div
          className="relative w-full aspect-[16/9] overflow-hidden rounded-[var(--radius-card)] bg-card border border-border/40 shadow-2xl group select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Track */}
          <div
            className="w-full h-full flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {activeItems.map((item, idx) => {
              const isVideo = item.type === "video";
              const nearView = isNearView(idx);
              const fallbackPoster = FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
              const fallbackVideo = FALLBACK_VIDEOS[idx % FALLBACK_VIDEOS.length];

              return (
                <div
                  key={idx}
                  className="w-full h-full flex-shrink-0 relative overflow-hidden bg-black"
                  aria-hidden={idx !== currentIndex}
                >
                  {nearView ? (
                    isVideo ? (
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        poster={item.poster || fallbackPoster}
                        muted={isMuted}
                        playsInline
                        preload="metadata"
                        onEnded={nextSlide}
                        className="w-full h-full object-cover"
                      >
                        <source src={item.link} type="video/mp4" />
                        <source src={fallbackVideo} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={imgErrorState[idx] ? fallbackPoster : item.link}
                        alt={item.titel || `Slide ${idx + 1}`}
                        onError={() => {
                          setImgErrorState((prev) => ({ ...prev, [idx]: true }));
                        }}
                        loading={idx === 0 ? "eager" : "lazy"}
                        className="w-full h-full object-cover"
                      />
                    )
                  ) : (
                    <img
                      src={item.poster || fallbackPoster}
                      alt={item.titel}
                      className="w-full h-full object-cover opacity-60"
                    />
                  )}

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent pointer-events-none" />

                  {/* Slide Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex items-end justify-between z-10">
                    <div className="max-w-xl text-left">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-mono uppercase tracking-[var(--label-tracking)] text-white mb-3">
                        {isVideo ? (
                          <>
                            <Film className="size-3.5 text-primary" />
                            <span>Video</span>
                          </>
                        ) : (
                          <>
                            <ImageIcon className="size-3.5 text-primary" />
                            <span>Afbeelding</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-serif text-[length:var(--text-h2)] leading-none uppercase text-white tracking-wide drop-shadow-md">
                        {item.titel}
                      </h3>
                    </div>

                    <div className="hidden sm:block text-right font-mono text-xs tracking-widest text-white/80 bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
                      <span className="text-primary font-bold">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="opacity-40 mx-1.5">/</span>
                      <span>{String(totalItems).padStart(2, "0")}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Nav Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Vorige slide"
            className="btn-secondary size-12 !p-0 !min-h-0 absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-full flex items-center justify-center bg-black/60 text-white hover:text-primary backdrop-blur-md border border-border/40 transition-all shadow-lg active:scale-95 hover:scale-105"
          >
            <ChevronLeft className="size-5" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Volgende slide"
            className="btn-primary size-12 !p-0 !min-h-0 absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-full flex items-center justify-center text-white backdrop-blur-md border border-border/40 transition-all shadow-lg active:scale-95 hover:scale-105"
          >
            <ChevronRight className="size-5" />
          </button>

          {/* Sound Toggle */}
          {currentItem?.type === "video" && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Geluid inschakelen" : "Geluid dempen"}
              className="btn-secondary !py-2 !px-3.5 absolute top-4 right-4 z-20 flex items-center gap-2 rounded-full text-xs font-mono uppercase tracking-[var(--label-tracking)] backdrop-blur-md bg-black/60 text-white hover:text-primary transition-all shadow-md active:scale-95"
            >
              {isMuted ? (
                <>
                  <VolumeX className="size-4 text-primary" />
                  <span className="hidden sm:inline">Geluid aan</span>
                </>
              ) : (
                <>
                  <Volume2 className="size-4 text-primary" />
                  <span className="hidden sm:inline">Geluid uit</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Carousel Dots */}
        <div className="flex items-center justify-center gap-2.5 mt-8">
          {activeItems.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Ga naar slide ${idx + 1}`}
              className={cn(
                "transition-all duration-300 cursor-pointer rounded-full",
                idx === currentIndex
                  ? "w-8 h-2.5 bg-primary shadow-[0_0_12px_var(--primary)]"
                  : "w-2.5 h-2.5 bg-foreground/20 hover:bg-foreground/50"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
