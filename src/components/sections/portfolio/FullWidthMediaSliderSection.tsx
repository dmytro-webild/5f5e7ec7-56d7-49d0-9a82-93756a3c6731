import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX, Film, Image as ImageIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { isVideoSrc } from "@/components/kit/mediaSrc";
import { VIDEOS, videoUrl } from "@/data/videos";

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
    link: videoUrl(VIDEOS.sliderPickItUp),
    poster: VIDEOS.sliderPickItUp.poster,
    titel: "Promo - Pick It up",
  },
  {
    type: "afbeelding",
    link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980427369-lkdipjf6.png",
    titel: "On Location Shoot & Production - Kinder Garden",
  },
  {
    type: "afbeelding",
    link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
    titel: "Monochrome Studio Portrait",
  },
  {
    type: "video",
    link: videoUrl(VIDEOS.sliderFpvOverbeek),
    poster: VIDEOS.sliderFpvOverbeek.poster,
    titel: "FPV - overbeek makelaars ",
  },
  {
    type: "afbeelding",
    link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
    titel: "Cinematic Neon Visuals",
  },
  {
    type: "video",
    link: videoUrl(VIDEOS.sliderAuditiesGrease),
    poster: VIDEOS.sliderAuditiesGrease.poster,
    titel: "Audities Grease - Clipjesfabriek",
  },
];

const FALLBACK_IMAGES = [
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389410-nops230m.jpg",
  "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
  "https://visualsofdaan.nl/media/artiest/russo-hello.jpg",
];

const isVideoItem = (item?: FullWidthMediaItem) => {
  if (!item) return false;
  if (item.type === "video") return true;
  return isVideoSrc(item.link);
};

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
  const [imgErrorState, setImgErrorState] = useState<{ [key: string]: boolean }>({});
  const [videoErrorState, setVideoErrorState] = useState<{ [key: string]: boolean }>({});
  const [readyVideos, setReadyVideos] = useState<{ [key: string]: boolean }>({});
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(() =>
    typeof document === "undefined" ? true : document.visibilityState === "visible"
  );

  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});

  // Verberg lege plekken op de live website door ongeldige of lege items eruit te filteren
  const activeItems = useMemo(() => {
    const rawItems = items && items.length > 0 ? items : DEFAULT_FULL_WIDTH_MEDIA_ITEMS;
    const filtered = rawItems.filter(
      (item) => item && typeof item.link === "string" && item.link.trim().length > 0
    );
    return filtered.length > 0 ? filtered : DEFAULT_FULL_WIDTH_MEDIA_ITEMS;
  }, [items]);

  const totalItems = activeItems.length;

  const goToSlide = useCallback((index: number) => {
    if (totalItems === 0) return;
    setCurrentIndex((((index % totalItems) + totalItems) % totalItems));
  }, [totalItems]);

  const nextSlide = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  // Laad alleen de zichtbare en de volgende video (of media) zodat de pagina snel blijft
  const isVisibleOrNext = useCallback((index: number) => {
    if (totalItems <= 1) return true;
    const nextIndex = (currentIndex + 1) % totalItems;
    return index === currentIndex || index === nextIndex;
  }, [currentIndex, totalItems]);

  // Houd bij of de slider in beeld is of bijna in beeld komt
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsNearViewport(true);
      setIsInViewport(true);
      return;
    }

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
        }
      },
      { rootMargin: "400px 0px" }
    );

    const playObserver = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    preloadObserver.observe(node);
    playObserver.observe(node);

    return () => {
      preloadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    if (currentIndex >= totalItems && totalItems > 0) {
      setCurrentIndex(0);
    }
  }, [totalItems, currentIndex]);

  useEffect(() => {
    const currentItem = activeItems[currentIndex];
    const isPlayableVideo = isVideoItem(currentItem) && !videoErrorState[currentItem.link];
    const resetTimers: number[] = [];

    Object.entries(videoRefs.current).forEach(([key, videoEl]) => {
      const idx = Number(key);
      if (videoEl && idx !== currentIndex) {
        videoEl.pause();
        const timer = window.setTimeout(() => {
          if (videoRefs.current[idx] === videoEl && videoEl.paused) {
            try {
              videoEl.currentTime = 0;
            } catch {
              // ignore
            }
          }
        }, 550);
        resetTimers.push(timer);
      }
    });

    if (!isInViewport || !isPageVisible) {
      const currentVideo = videoRefs.current[currentIndex];
      if (currentVideo) {
        currentVideo.pause();
      }
      return () => {
        resetTimers.forEach((timer) => window.clearTimeout(timer));
      };
    }

    if (isPlayableVideo) {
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
      return () => {
        resetTimers.forEach((timer) => window.clearTimeout(timer));
      };
    }

    const timer = window.setTimeout(() => {
      nextSlide();
    }, 5000);

    return () => {
      resetTimers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(timer);
    };
  }, [currentIndex, activeItems, isMuted, isNearViewport, isInViewport, isPageVisible, nextSlide, videoErrorState]);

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
  const currentSlideReady =
    !isVideoItem(currentItem) ||
    !!readyVideos[currentItem.link] ||
    !!videoErrorState[currentItem.link];

  return (
    <section
      ref={sectionRef}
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
            className="w-full h-full flex transition-transform duration-500 ease-out will-change-transform"
            style={{ transform: `translate3d(-${currentIndex * 100}%, 0, 0)` }}
          >
            {activeItems.map((item, idx) => {
              const isVideo = isVideoItem(item);
              const isVisible = idx === currentIndex;
              const shouldLoadVideo = isNearViewport && isVisibleOrNext(idx) && !videoErrorState[item.link];
              const fallbackPoster = FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
              const posterSrc = item.poster || fallbackPoster;
              const itemKey = `${item.type}-${item.link}-${idx}`;

              return (
                <div
                  key={itemKey}
                  className="w-full h-full flex-shrink-0 relative overflow-hidden bg-black"
                  aria-hidden={!isVisible}
                >
                  {isVideo ? (
                    shouldLoadVideo ? (
                      <video
                        key={item.link}
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        src={item.link}
                        poster={posterSrc}
                        muted={isMuted}
                        playsInline
                        loop={totalItems === 1}
                        preload={isVisible || currentSlideReady ? "auto" : "metadata"}
                        onCanPlay={() => {
                          setReadyVideos((prev) =>
                            prev[item.link] ? prev : { ...prev, [item.link]: true }
                          );
                        }}
                        onError={() => {
                          setVideoErrorState((prev) => ({ ...prev, [item.link]: true }));
                        }}
                        onEnded={totalItems > 1 ? nextSlide : undefined}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={posterSrc}
                        alt={item.titel || `Slide ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    )
                  ) : (
                    <img
                      src={imgErrorState[item.link] ? fallbackPoster : item.link}
                      alt={item.titel || `Slide ${idx + 1}`}
                      onError={() => {
                        setImgErrorState((prev) => ({ ...prev, [item.link]: true }));
                      }}
                      loading={isVisible ? "eager" : "lazy"}
                      className="w-full h-full object-cover"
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
          {isVideoItem(currentItem) && !videoErrorState[currentItem.link] && (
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
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8 max-w-full px-4">
          {activeItems.map((item, idx) => (
            <button
              key={`${item.link}-${idx}`}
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

