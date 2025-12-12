"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface HeroBackgroundProps {
  images: string[];
}

export function HeroBackground({ images }: HeroBackgroundProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  if (!images.length) return null;

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Overlays for readability and theme integration */}
      <div className="absolute bg-linear-to-b from-black/5 dark:from-black/20 to-black/80 inset-0 z-10" />
      {images.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt="Hero background"
            fill
            priority={index === 0}
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ))}
    </div>
  );
}
