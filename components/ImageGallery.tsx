"use client";

import { useState } from "react";

export default function ImageGallery({ images, title }: { images: string[]; title: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // If no images exist, show a placeholder
  if (!images || images.length === 0) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-[14px] border border-line bg-sand text-mute">
        No images uploaded yet
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {/* MAIN BIG IMAGE */}
        <div 
          onClick={() => setIsFullscreen(true)}
          className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-[14px] border border-line bg-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[activeIndex]}
            alt={`${title} - main`}
            className="h-full w-full object-contain transition-transform hover:scale-105"
          />
          <div className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
            Click to expand 🔍
          </div>
        </div>

        {/* THUMBNAILS */}
        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2 snap-x">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`relative aspect-[4/3] w-24 shrink-0 snap-start overflow-hidden rounded-lg border-2 transition-all sm:w-32 ${
                  i === activeIndex ? "border-gold shadow-md" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt={`${title} - thumb ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {isFullscreen && (
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 sm:p-12"
          onClick={() => setIsFullscreen(false)}
        >
          <button className="absolute right-6 top-6 text-4xl text-white hover:text-gold-light">
            &times;
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[activeIndex]}
            alt={`${title} - full`}
            className="max-h-full max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}