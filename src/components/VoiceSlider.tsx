"use client";

import { useState } from "react";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper/types";
import "swiper/css";

const arrowCls = "chip grid size-11 place-items-center rounded-full border-[1.5px] [--chip-bg:#fff] [--chip-bd:var(--color-line-2)] [--chip-fg:var(--color-ink)] [--chip-hover-bg:#f1f2f4] [--chip-on:var(--color-navy)]";

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`size-4 ${dir === "prev" ? "rotate-180" : ""}`}>
      <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function VoiceSlider({ slides, label }: { slides: React.ReactNode[]; label: string }) {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  const [index, setIndex] = useState(0);

  return (
    <div className="flex flex-col gap-3" role="region" aria-roledescription="carousel" aria-label={label}>
      <Swiper
        modules={[Autoplay, A11y]}
        slidesPerView={1}
        spaceBetween={24}
        loop
        speed={800}
        autoplay={{ delay: 10000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        autoHeight
        breakpoints={{ 768: { autoHeight: false } }}
        a11y={{ prevSlideMessage: "前のお客様の声", nextSlideMessage: "次のお客様の声", slideLabelMessage: "{{index}} / {{slidesLength}}" }}
        onSwiper={setSwiper}
        onSlideChange={s => setIndex(s.realIndex)}
        className="w-full [&_.swiper-slide]:h-auto! max-md:[&_.swiper-wrapper]:items-start!"
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i} className="flex! [&>*]:w-full">{s}</SwiperSlide>
        ))}
      </Swiper>
      <div className="flex items-center justify-center gap-4">
        <button type="button" onClick={() => swiper?.slidePrev()} aria-label="前のお客様の声" className={arrowCls}>
          <Arrow dir="prev" />
        </button>
        <span className="min-w-12 text-center font-en text-sm font-bold text-sub tabular-nums">
          {index + 1} / {slides.length}
        </span>
        <button type="button" onClick={() => swiper?.slideNext()} aria-label="次のお客様の声" className={arrowCls}>
          <Arrow dir="next" />
        </button>
      </div>
    </div>
  );
}
