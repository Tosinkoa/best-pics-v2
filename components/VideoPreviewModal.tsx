"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Heart, Download, Eye, User } from "lucide-react";
import type { PixabayVideo } from "@/lib/pixabay";
import { formatNumber } from "@/lib/utils";

interface VideoPreviewModalProps {
  video: PixabayVideo | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VideoPreviewModal({ video, open, onOpenChange }: VideoPreviewModalProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  if (!video) return null;

  // Get the first tag from comma-separated tags
  const firstTag = video.tags.split(",")[0]?.trim() || video.tags;

  // Use large video URL for better quality
  const videoURL =
    video.videos.large?.url || video.videos.medium?.url || video.videos.small?.url;

  const handleDownload = async () => {
    if (isDownloading || !videoURL) return;

    setIsDownloading(true);
    try {
      // Fetch the video as a blob
      const response = await fetch(videoURL);
      const blob = await response.blob();

      // Create a blob URL and download it
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `pixabay-${video.id}.mp4`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up the blob URL
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Error downloading video:", error);
      // Fallback to opening in new tab if download fails
      window.open(videoURL, "_blank");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-4xl max-h-[90vh] overflow-hidden p-0">
          <div className="relative aspect-video w-full bg-black">
            <video
              src={videoURL}
              controls
              className="h-full w-full object-contain"
              preload="metadata"
            >
              Your browser does not support the video tag.
            </video>
          </div>
          <DialogHeader className="px-6 pb-4">
            <DialogTitle className="capitalize text-base sm:text-lg">{firstTag}</DialogTitle>
            <DialogDescription className="flex items-center gap-2 pt-2 text-xs sm:text-sm">
              <User className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>By {video.user}</span>
            </DialogDescription>
          </DialogHeader>
          <div className="px-6 pb-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center gap-1 sm:gap-2">
                <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>{formatNumber(video.views)} views</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>{formatNumber(video.likes)} likes</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>{formatNumber(video.downloads)} downloads</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Duration: {Math.floor(video.duration)}s</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleDownload}
                disabled={isDownloading || !videoURL}
                className="flex-1"
              >
                <Download className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                {isDownloading ? "Downloading..." : "Download"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
