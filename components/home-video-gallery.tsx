"use client";

import Image from "next/image";
import { useState } from "react";
import { Video } from "lucide-react";
import type { PixabayVideo } from "@/lib/pixabay";
import { VideoPreviewModal } from "@/components/video-preview-modal";

interface HomeVideoGalleryProps {
  videos: PixabayVideo[];
}

export function HomeVideoGallery({ videos }: HomeVideoGalleryProps) {
  const [selectedVideo, setSelectedVideo] = useState<PixabayVideo | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleVideoClick = (video: PixabayVideo) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => {
          const thumbnail =
            video.videos.medium?.thumbnail || video.videos.small?.thumbnail;
          return (
            <div
              key={video.id}
              onClick={() => handleVideoClick(video)}
              className="group relative aspect-square md:aspect-video overflow-hidden rounded-lg border bg-muted shadow-sm transition-all hover:shadow-xl cursor-pointer"
            >
              {thumbnail && (
                <Image
                  src={thumbnail}
                  alt={video.tags}
                  fill
                  sizes="(max-width: 475px) 50vw, (max-width: 768px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 transition-all group-hover:bg-black/50">
                <div className="flex h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-white/90 transition-transform group-hover:scale-110">
                  <Video className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-primary" fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-3 sm:p-4">
                <p className="text-xs sm:text-sm font-medium text-white line-clamp-1">{video.tags}</p>
                <p className="text-xs text-white/80">
                  {video.duration}s • {video.user}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <VideoPreviewModal
        video={selectedVideo}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </>
  );
}

