"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { Heart, Download, Eye } from "lucide-react";
import type { PixabayImage } from "@/lib/pixabay";
import { ImagePreviewModal } from "@/components/ImagePreviewModal";
import { formatNumber } from "@/lib/utils";

interface ImageGalleryProps {
  images: PixabayImage[];
  isLoading?: boolean;
}

export function ImageGallery({ images, isLoading }: ImageGalleryProps) {
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [selectedImage, setSelectedImage] = useState<PixabayImage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleImageLoad = (id: number) => {
    setLoadedImages((prev) => new Set(prev).add(id));
  };

  const handleImageClick = (image: PixabayImage) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  if (isLoading && images.length === 0) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <Card key={i} className="overflow-hidden">
            <CardContent className="p-0">
              <Skeleton className="aspect-square w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-lg text-muted-foreground">
          No images found. Try a different search term.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {images.map((image, index) => (
          <Card
            key={`${image.id} - ${index}`}
            className="group p-0 cursor-pointer overflow-hidden transition-shadow hover:shadow-lg"
            onClick={() => handleImageClick(image)}
          >
            <CardContent className="relative p-0">
              <div className="relative aspect-square w-full overflow-hidden bg-muted">
                {!loadedImages.has(image.id) && <Skeleton className="absolute inset-0" />}
                <Image
                  src={image.webformatURL}
                  alt={image.tags}
                  fill
                  className={`object-cover transition-opacity duration-300 ${
                    loadedImages.has(image.id) ? "opacity-100" : "opacity-0"
                  }`}
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  onLoad={() => handleImageLoad(image.id)}
                  priority={index === 0}
                  loading={index === 0 ? "eager" : "lazy"}
                />
                <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/0" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-0 bg-linear-to-t from-black/60 to-transparent p-1.5 sm:p-3">
                  <p className="truncate text-xs md:text-sm text-white/90 capitalize">
                    {image.tags.split(",")[0].trim()}
                  </p>
                  <div className="flex mt-1.5 sm:mt-2 items-center justify-between text-xs text-white">
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span>{formatNumber(image.views)}</span>
                    </div>
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span>{formatNumber(image.likes)}</span>
                    </div>
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span>{formatNumber(image.downloads)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {isLoading && images.length > 0 && (
          <>
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={`loading-${i}`} className="overflow-hidden">
                <CardContent className="p-0">
                  <Skeleton className="aspect-square w-full" />
                </CardContent>
              </Card>
            ))}
          </>
        )}
      </div>
      <ImagePreviewModal
        image={selectedImage}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </>
  );
}
