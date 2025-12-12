"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useRef } from "react";
import { Heart, Download, Eye, Play } from "lucide-react";
import type { PixabayVideo } from "@/lib/pixabay";
import { VideoPreviewModal } from "@/components/VideoPreviewModal";
import { formatNumber } from "@/lib/utils";

interface VideoGalleryProps {
  videos: PixabayVideo[];
  isLoading?: boolean;
}

export function VideoGallery({ videos, isLoading }: VideoGalleryProps) {
  const [loadedVideos, setLoadedVideos] = useState<Set<number>>(new Set());
  const [selectedVideo, setSelectedVideo] = useState<PixabayVideo | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hoveredVideoId, setHoveredVideoId] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const videoRefs = useRef<Map<number, HTMLVideoElement>>(new Map());

  const handleVideoLoad = (id: number) => {
    setLoadedVideos((prev) => new Set(prev).add(id));
  };

  const handleVideoClick = (video: PixabayVideo) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
  };

  const handleMouseEnter = (video: PixabayVideo) => {
    setHoveredVideoId(video.id);
    setProgress(0);
    const videoElement = videoRefs.current.get(video.id);
    if (videoElement) {
      videoElement.play().catch(() => {
        // Ignore play errors (e.g., autoplay restrictions)
      });
    }
  };

  const handleMouseLeave = (videoId: number) => {
    setHoveredVideoId(null);
    setProgress(0);
    const videoElement = videoRefs.current.get(videoId);
    if (videoElement) {
      videoElement.pause();
      videoElement.currentTime = 0; // Reset to beginning
    }
  };

  if (isLoading && videos.length === 0) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <Card key={i} className="overflow-hidden">
            <CardContent className="p-0">
              <Skeleton className="aspect-square md:aspect-video w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-lg text-muted-foreground">
          No videos found. Try a different search term.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-2 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, index) => {
          // Pixabay videos API provides thumbnails directly in videos object
          const getThumbnailURL = () => {
            // Use thumbnail from videos object (prefer medium, fallback to small/large)
            return (
              video.videos.medium?.thumbnail ||
              video.videos.small?.thumbnail ||
              video.videos.large?.thumbnail ||
              video.videos.tiny?.thumbnail ||
              ""
            );
          };

          const thumbnailURL = getThumbnailURL();

          // Use small video for hover preview (smaller file size, faster loading)
          const previewVideoURL = video.videos.small?.url || video.videos.medium?.url;
          const isHovered = hoveredVideoId === video.id;

          return (
            <Card
              key={`${video.id} - ${index}`}
              className="group p-0 cursor-pointer overflow-hidden transition-shadow hover:shadow-lg"
              onClick={() => handleVideoClick(video)}
              onMouseEnter={() => handleMouseEnter(video)}
              onMouseLeave={() => handleMouseLeave(video.id)}
            >
              <CardContent className="relative p-0">
                <div className="relative aspect-4/2 w-full overflow-hidden bg-muted">
                  {!loadedVideos.has(video.id) && <Skeleton className="absolute inset-0" />}

                  {/* Thumbnail Image - Using regular img for better compatibility with external domains */}
                  {thumbnailURL ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumbnailURL}
                      alt={video.tags}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                        isHovered
                          ? "opacity-0"
                          : loadedVideos.has(video.id)
                          ? "opacity-100"
                          : "opacity-0"
                      }`}
                      onLoad={() => handleVideoLoad(video.id)}
                      onError={(e) => {
                        console.error("Failed to load thumbnail:", thumbnailURL);
                        // Try alternative thumbnail sizes from videos object
                        const alternatives = [
                          video.videos.small?.thumbnail,
                          video.videos.large?.thumbnail,
                          video.videos.tiny?.thumbnail,
                        ].filter(Boolean);
                        const currentSrc = e.currentTarget.src;
                        const nextAlt = alternatives.find((alt) => alt && alt !== currentSrc);
                        if (nextAlt) {
                          e.currentTarget.src = nextAlt;
                        } else {
                          console.error("All thumbnail URLs failed for video:", video.id);
                        }
                      }}
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted text-muted-foreground p-2">
                      <span className="text-xs text-center">No thumbnail</span>
                      {process.env.NODE_ENV === "development" && (
                        <span className="text-xs mt-1 break-all text-red-500">
                          ID: {video.id}, Thumbnail: {thumbnailURL || "missing"}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Hover Video Preview */}
                  {previewVideoURL && (
                    <video
                      ref={(el) => {
                        if (el) {
                          videoRefs.current.set(video.id, el);
                        } else {
                          videoRefs.current.delete(video.id);
                        }
                      }}
                      src={previewVideoURL}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                        isHovered ? "opacity-100" : "opacity-0"
                      }`}
                      muted
                      loop
                      playsInline
                      preload="none"
                      onTimeUpdate={(e) => {
                        if (isHovered) {
                          const vid = e.currentTarget;
                          if (vid.duration) {
                            setProgress((vid.currentTime / vid.duration) * 100);
                          }
                        }
                      }}
                    />
                  )}

                  {/* Play button overlay - hide on hover */}
                  <div
                    className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-300 ${
                      isHovered ? "opacity-0 scale-90" : "opacity-100 scale-100"
                    }`}
                  >
                    <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
                      <Play
                        className="ml-1 h-5 w-5 sm:h-6 sm:w-6 text-white"
                        fill="currentColor"
                      />
                    </div>
                  </div>

                  {/* Details overlay - Hide on hover */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 translate-y-0 bg-linear-to-t from-black/80 via-black/40 to-transparent p-2 sm:p-3 z-10 transition-opacity duration-300 ${
                      isHovered ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <p className="truncate text-xs text-white/90 capitalize">
                      {video.tags.split(",")[0].trim()}
                    </p>
                    <div className="mt-1.5 sm:mt-2 flex items-center justify-between text-xs sm:text-sm text-white">
                      <div className="flex items-center gap-1 sm:gap-2">
                        <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{formatNumber(video.views)}</span>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-2">
                        <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{formatNumber(video.likes)}</span>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-2">
                        <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{formatNumber(video.downloads)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Progressive Border (Progress Bar) */}
                  {isHovered && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-500/30 z-20">
                      <div
                        className="h-full bg-white transition-all ease-linear"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
        {isLoading && videos.length > 0 && (
          <>
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={`loading-${i}`} className="p-0 overflow-hidden">
                <CardContent className="p-0">
                  <Skeleton className="aspect-4/3 w-full" />
                </CardContent>
              </Card>
            ))}
          </>
        )}
      </div>
      <VideoPreviewModal
        video={selectedVideo}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </>
  );
}
