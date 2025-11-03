"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { ImageGallery } from "@/components/image-gallery";
import { Loader2 } from "lucide-react";
import type { PixabayImage, PixabayResponse } from "@/lib/pixabay";

interface InfiniteScrollGalleryProps {
  initialImages: PixabayImage[];
  initialTotalHits: number;
  initialQuery: string;
  initialPage: number;
}

export function InfiniteScrollGallery({
  initialImages,
  initialTotalHits,
  initialQuery,
  initialPage,
}: InfiniteScrollGalleryProps) {
  const [images, setImages] = useState<PixabayImage[]>(initialImages);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(initialPage);
  const [hasMore, setHasMore] = useState(
    initialImages.length === 20 && initialImages.length < initialTotalHits
  );
  const observerTarget = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    const nextPage = page + 1;

    try {
      const queryParam = initialQuery.trim() ? `q=${encodeURIComponent(initialQuery)}&` : "";
      const response = await fetch(`/api/images?${queryParam}page=${nextPage}&per_page=20`);

      if (!response.ok) {
        throw new Error("Failed to fetch images");
      }

      const data: PixabayResponse = await response.json();
      setImages((prev) => {
        const newImages = [...prev, ...data.hits];
        setHasMore(data.hits.length === 20 && newImages.length < initialTotalHits);
        return newImages;
      });
      setPage(nextPage);
    } catch (error) {
      console.error("Error loading more images:", error);
    } finally {
      setIsLoading(false);
    }
  }, [hasMore, isLoading, page, initialQuery, initialTotalHits]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, isLoading, loadMore]);

  return (
    <>
      <ImageGallery images={images} isLoading={isLoading && images.length > 0} />
      {hasMore && (
        <div ref={observerTarget} className="mt-6 sm:mt-8 flex justify-center py-4">
          {isLoading && (
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Loading more images...</span>
            </div>
          )}
        </div>
      )}
    </>
  );
}
