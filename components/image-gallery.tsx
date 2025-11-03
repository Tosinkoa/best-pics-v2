"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { Heart, Download, Eye } from "lucide-react";
import type { PixabayImage } from "@/lib/pixabay";
import { ImagePreviewModal } from "@/components/image-preview-modal";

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
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {images.map((image) => (
          <Card
            key={image.id}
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
                />
                <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/0" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-0 bg-linear-to-t from-black/60 to-transparent p-2 sm:p-3 transition-transform group-hover:translate-y-full">
                  <p className="truncate text-xs text-white/90">by {image.user}</p>
                  <div className="flex mt-1.5 sm:mt-2 items-center justify-between text-xs sm:text-sm text-white">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden xs:inline">{image.views.toLocaleString()}</span>
                      <span className="xs:hidden">{(image.views / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden xs:inline">{image.likes.toLocaleString()}</span>
                      <span className="xs:hidden">{(image.likes / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden xs:inline">{image.downloads.toLocaleString()}</span>
                      <span className="xs:hidden">{(image.downloads / 1000).toFixed(0)}k</span>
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
