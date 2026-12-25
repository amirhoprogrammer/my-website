"use client";

import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { Slider } from "@/utils/types";

type HeroProps = {
  slides: Slider[];
};

export default function Hero({ slides }: HeroProps) {
  const autoplay = useRef(
    Autoplay({
      delay: 7000,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: slides.length > 1,
      align: "start",
      direction: "ltr",
    },
    [autoplay.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  if (slides.length === 0) return null;

  return (
    <section
      id="home"
      className="hero-grid-bg relative w-full overflow-hidden border-b border-border bg-background"
      dir="ltr"
    >
      {/* Ambient radial glow orbs (JS Mastery style) */}
      {/* z-[1] = z-1 , w-[42rem] = w-2xl  */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 z-1 h-80 w-2xl -translate-x-1/2 rounded-full bg-[#00f0ff]/15 blur-3xl"
      />
      {/* z-[1] = z-1  */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 z-1 h-72 w-72 rounded-full bg-[#a855f7]/15 blur-3xl"
      />

      {/* Embla viewport */}
      <div ref={emblaRef} className="relative z-10 overflow-hidden">
        {/* Embla container */}
        <div className="flex touch-pan-y">
          {/* h-[28rem] = h-112, h-[31rem] = h-124, h-[36rem] = h-144, h-[44rem] =  h-176,*/}
          {slides.map((slide, index) => (
            <div key={index} className="min-w-0 shrink-0 grow-0 basis-full">
              <div className="relative h-112 w-full overflow-hidden sm:h-124 md:h-144 xl:h-176">
                {/* Background image */}
                <Image
                  src={slide.imageUrl}
                  alt={slide.title}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  className="object-cover object-center opacity-45 mix-blend-luminosity"
                />

                {/* Dark gradient overlay */}
                {/* bg-gradient-to-r = bg-linear-to-r */}
                <div className="absolute inset-0 bg-linear-to-r from-[#04060d]/95 via-[#04060d]/75 to-[#04060d]/35" />

                {/* Slide content */}
                <div className="w90 relative z-10 flex h-full items-center">
                  <div className="flex max-w-2xl flex-col items-start gap-5">
                    <span className="glass-card inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#00f0ff]">
                      <Sparkles className="size-3.5" />
                      Frontend &amp; Mobile Engineering
                    </span>

                    <h1 className="text-gradient text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                      {slide.title}
                    </h1>

                    <p className="max-w-xl text-base leading-7 text-slate-300 md:text-lg">
                      {slide.description}
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      {slide.buttonName && slide.link && (
                        <Link
                          href={slide.link}
                          className="bg-brand-gradient glow-cyan inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-[#04060d] transition hover:opacity-95"
                        >
                          {slide.buttonName}
                        </Link>
                      )}
                      <Link
                        href="#projects"
                        className="glass-card inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-medium text-foreground transition hover:border-[#00f0ff]/40"
                      >
                        Explore Work
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 right-[5%] z-20 flex items-center gap-3">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous slide"
            className="glass-card flex size-11 cursor-pointer items-center justify-center rounded-xl text-white transition hover:border-[#00f0ff]/60 hover:text-[#00f0ff]"
          >
            <ArrowLeft size={20} />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next slide"
            className="glass-card flex size-11 cursor-pointer items-center justify-center rounded-xl text-white transition hover:border-[#a855f7]/60 hover:text-[#00f0ff]"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      )}

      {/* Slide indicator */}
      {slides.length > 1 && (
        <div className="absolute bottom-10 left-[5%] z-20 flex items-center gap-2">
          {slides.map((_, index) => (
            <button
              type="button"
              key={index}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={selectedIndex === index ? "true" : undefined}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                selectedIndex === index
                  ? "w-8 bg-brand-gradient"
                  : "w-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
