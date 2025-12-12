"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Heart, Download, Eye, ExternalLink, User } from "lucide-react";
import type { PixabayImage } from "@/lib/pixabay";
import { formatNumber } from "@/lib/utils";

interface ImagePreviewModalProps {
  image: PixabayImage | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ImagePreviewModal({ image, open, onOpenChange }: ImagePreviewModalProps) {
  const [showOriginal, setShowOriginal] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  if (!image) return null;

  // Get the first tag from comma-separated tags
  const firstTag = image.tags.split(",")[0]?.trim() || image.tags;

  const handleDownload = async () => {
    if (isDownloading) return;

    setIsDownloading(true);
    try {
      // Fetch the image as a blob
      const response = await fetch(image.largeImageURL);
      const blob = await response.blob();

      // Create a blob URL and download it
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `pixabay-${image.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up the blob URL
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Error downloading image:", error);
      // Fallback to opening in new tab if download fails
      window.open(image.largeImageURL, "_blank");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleViewOriginal = () => {
    setShowOriginal(true);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-4xl max-h-[90vh] overflow-hidden p-0">
          <div className="relative aspect-video w-full bg-muted">
            <Image
              src={image.largeImageURL}
              alt={image.tags}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 80vw"
              priority
            />
          </div>
          <DialogHeader className="px-6">
            <DialogTitle className="capitalize text-base sm:text-lg">{firstTag}</DialogTitle>
            <DialogDescription className="flex items-center gap-2 pt-2 text-xs sm:text-sm">
              <User className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>by {image.user}</span>
            </DialogDescription>
          </DialogHeader>
          <div className="px-6 pb-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center gap-1 sm:gap-2">
                <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>{formatNumber(image.views)} views</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>{formatNumber(image.likes)} likes</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>{formatNumber(image.downloads)} downloads</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex-1 text-xs sm:text-sm"
              >
                <Download className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                {isDownloading ? "Downloading..." : "Download"}
              </Button>
              <Button
                onClick={handleViewOriginal}
                variant="outline"
                className="flex-1 text-xs sm:text-sm"
              >
                <ExternalLink className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                View Original
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Full-size Original Image Dialog */}
      <Dialog open={showOriginal} onOpenChange={setShowOriginal}>
        <DialogContent className="max-w-[95vw]! w-[95vw]! max-h-[95vh] h-[95vh] p-0 overflow-hidden border-0">
          <DialogHeader className="sr-only">
            <DialogTitle>Full-size image: {firstTag}</DialogTitle>
          </DialogHeader>
          <div className="relative w-full h-full bg-black">
            <Image
              src={image.largeImageURL}
              alt={image.tags}
              fill
              className="object-contain"
              sizes="95vw"
              priority
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
