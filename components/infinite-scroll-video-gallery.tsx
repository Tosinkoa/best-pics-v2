"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { VideoGallery } from "@/components/video-gallery";
import { Loader2 } from "lucide-react";
import type { PixabayVideo, PixabayVideoResponse } from "@/lib/pixabay";

interface InfiniteScrollVideoGalleryProps {
  initialVideos: PixabayVideo[];
  initialTotalHits: number;
  initialQuery: string;
  initialPage: number;
}

export function InfiniteScrollVideoGallery({
  initialVideos,
  initialTotalHits,
  initialQuery,
  initialPage,
}: InfiniteScrollVideoGalleryProps) {
  const [videos, setVideos] = useState<PixabayVideo[]>(initialVideos);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(initialPage);
  const [hasMore, setHasMore] = useState(
    initialVideos.length === 20 && initialVideos.length < initialTotalHits
  );
  const observerTarget = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    const nextPage = page + 1;

    try {
      const queryParam = initialQuery.trim() ? `q=${encodeURIComponent(initialQuery)}&` : "";
      const response = await fetch(`/api/videos?${queryParam}page=${nextPage}&per_page=20`);

      if (!response.ok) {
        throw new Error("Failed to fetch videos");
      }

      const data: PixabayVideoResponse = await response.json();
      setVideos((prev) => {
        const newVideos = [...prev, ...data.hits];
        setHasMore(data.hits.length === 20 && newVideos.length < data.totalHits);
        return newVideos;
      });
      setPage(nextPage);
    } catch (error) {
      console.error("Error loading more videos:", error);
    } finally {
      setIsLoading(false);
    }
  }, [hasMore, isLoading, page, initialQuery]);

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
      <VideoGallery videos={videos} isLoading={isLoading && videos.length > 0} />
      {hasMore && (
        <div ref={observerTarget} className="mt-6 sm:mt-8 flex justify-center py-4">
          {isLoading && (
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Loading more videos...</span>
            </div>
          )}
        </div>
      )}
    </>
  );
}
