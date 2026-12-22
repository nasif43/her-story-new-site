import React, { useState, useEffect, useCallback, useMemo } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';

export interface CarouselSlide {
  src: string;
  credit?: string;
  alt?: string;
  caption?: string;
}

export type CarouselImage = string | CarouselSlide;

interface CarouselProps {
  images: CarouselImage[];
  defaultCredit?: string;
}

export const PhotoCarousel: React.FC<CarouselProps> = ({
  images,
  defaultCredit = 'Shadab Shahrokh Hai / HerStory Foundation'
}) => {
  const slides: CarouselSlide[] = useMemo(
    () =>
      images.map((item, idx) =>
        typeof item === 'string'
          ? { src: item, credit: defaultCredit, alt: `Gallery photograph ${idx + 1}` }
          : {
              ...item,
              alt: item.alt || `Gallery photograph ${idx + 1}${item.credit ? ` (${item.credit})` : ''}`
            }
      ),
    [images, defaultCredit]
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'center', dragFree: true },
    [Autoplay({ delay: 3200, stopOnInteraction: true })]
  );

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const showPrevExpanded = useCallback(() => {
    setExpandedIndex((prev) => (prev === null ? null : (prev - 1 + slides.length) % slides.length));
  }, [slides.length]);

  const showNextExpanded = useCallback(() => {
    setExpandedIndex((prev) => (prev === null ? null : (prev + 1) % slides.length));
  }, [slides.length]);

  useEffect(() => {
    if (expandedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpandedIndex(null);
      if (e.key === 'ArrowLeft') showPrevExpanded();
      if (e.key === 'ArrowRight') showNextExpanded();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expandedIndex, showPrevExpanded, showNextExpanded]);

  const activeSlide = expandedIndex !== null ? slides[expandedIndex] : null;

  return (
    <div className="relative group">
      {/* Viewport */}
      <div className="overflow-hidden py-4" ref={emblaRef}>
        <div className="flex touch-pan-y flex-row ml-[-1rem]">
          {slides.map((slide, index) => (
            <div
              key={slide.src}
              className="min-w-0 flex-[0_0_85%] md:flex-[0_0_45%] lg:flex-[0_0_35%] pl-4"
            >
              <button
                type="button"
                className="relative block w-full h-64 md:h-80 overflow-hidden rounded-2xl cursor-pointer shadow-lg border border-white/10 group/card focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00dbe9]"
                onClick={() => setExpandedIndex(index)}
                aria-label={
                  slide.credit
                    ? `Enlarge photo ${index + 1} — Photo Credit: ${slide.credit}`
                    : `Enlarge photo ${index + 1}`
                }
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading="lazy"
                  className="absolute block top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 object-cover group-hover/card:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
                <div className={`absolute bottom-3 left-3 right-3 flex items-center gap-2 pointer-events-none ${slide.credit ? 'justify-between' : 'justify-end'}`}>
                  {slide.credit && (
                    <span className="text-[11px] font-space text-white/90 tracking-wide truncate bg-black/45 backdrop-blur-xs px-2.5 py-1 rounded-full border border-white/15">
                      PC: {slide.credit}
                    </span>
                  )}
                  <span className="w-7 h-7 rounded-full bg-black/55 backdrop-blur-xs border border-white/20 flex items-center justify-center text-white/85 opacity-80 group-hover/card:opacity-100 transition-opacity shrink-0">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <button
        type="button"
        onClick={scrollPrev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/85 text-white p-3 rounded-full backdrop-blur-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity disabled:opacity-30 border border-white/20 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/85 text-white p-3 rounded-full backdrop-blur-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity disabled:opacity-30 border border-white/20 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Expanded Lightbox Modal */}
      {activeSlide && expandedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 p-4 sm:p-6 animate-in fade-in"
          onClick={() => setExpandedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged gallery photograph"
        >
          <div className="absolute top-5 right-5 flex items-center gap-3 z-10">
            <span className="text-xs font-space tabular-nums text-white/75 bg-white/10 px-3 py-1.5 rounded-full border border-white/15">
              {expandedIndex + 1} / {slides.length}
            </span>
            <button
              type="button"
              onClick={() => setExpandedIndex(null)}
              aria-label="Close enlarged photo"
              className="text-white p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrevExpanded();
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 text-white p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNextExpanded();
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 text-white p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="flex flex-col items-center max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeSlide.src}
              className="max-w-full max-h-[78vh] object-contain rounded-xl shadow-2xl"
              alt={activeSlide.alt}
            />
            {(activeSlide.caption || activeSlide.credit) && (
              <div className="mt-4 max-w-2xl text-center space-y-1.5">
                {activeSlide.caption && (
                  <p className="text-sm sm:text-base text-white/95 font-inter leading-relaxed">
                    {activeSlide.caption}
                  </p>
                )}
                {activeSlide.credit && (
                  <div className="text-white/85 font-space text-xs sm:text-sm tracking-wider uppercase bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full border border-white/15 inline-block">
                    Photo Credit: {activeSlide.credit}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
