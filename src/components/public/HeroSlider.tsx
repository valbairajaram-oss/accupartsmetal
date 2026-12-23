'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    src: '/assets/img/slider/1. Brass Precision components.webp',
    alt: 'Brass Precision Components',
  },
  {
    src: '/assets/img/slider/2. Brass Nuts.webp',
    alt: 'Brass Nuts',
  },
  {
    src: '/assets/img/slider/3. Brass Electrical Parts.webp',
    alt: 'Brass Electrical Parts',
  },
  {
    src: '/assets/img/slider/4. Brass Inserts.webp',
    alt: 'Brass Inserts',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden bg-white border border-slate-700/60 shadow-2xl">
      {/* Aspect ratio container matching wide banner so nothing is cut */}
      <div className="relative w-full aspect-[16/9] bg-white">
        {slides.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width={1200}
            height={675}
            fetchPriority={idx === 0 ? 'high' : 'auto'}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ${
              idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          />
        ))}
      </div>

      {/* Prev / Next Controls */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-slate-900/70 hover:bg-brand-brass text-white flex items-center justify-center transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-slate-900/70 hover:bg-brand-brass text-white flex items-center justify-center transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots with accessible 32px+ touch targets */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 bg-slate-900/70 px-2 py-0.5 rounded-full">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Slide ${idx + 1}`}
            className="p-2 flex items-center justify-center"
          >
            <span
              className={`block h-2 rounded-full transition-all ${
                idx === current ? 'w-6 bg-emerald-400' : 'w-2 bg-white/70'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
