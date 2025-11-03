"use client";

import Image from "next/image";
import { useState } from "react";
import type { PixabayImage } from "@/lib/pixabay";
import { ImagePreviewModal } from "@/components/image-preview-modal";

interface HomeImageGalleryProps {
  images: PixabayImage[];
}

export function HomeImageGallery({ images }: HomeImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<PixabayImage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleImageClick = (image: PixabayImage) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {images.map((image) => (
          <div
            key={image.id}
            onClick={() => handleImageClick(image)}
            className="group relative aspect-square overflow-hidden rounded-lg border bg-muted shadow-sm transition-all hover:shadow-xl cursor-pointer"
          >
            <Image
              src={image.webformatURL}
              alt={image.tags}
              fill
              sizes="(max-width: 475px) 50vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="absolute bottom-0 left-0 right-0 translate-y-full p-2 sm:p-3 transition-transform group-hover:translate-y-0">
              <p className="text-xs font-medium text-white line-clamp-2">{image.tags}</p>
            </div>
          </div>
        ))}
      </div>

      <ImagePreviewModal
        image={selectedImage}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </>
  );
}

