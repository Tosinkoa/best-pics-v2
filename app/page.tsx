import Link from "next/link";
import { ImageIcon, Video, Sparkles, Search, ArrowRight } from "lucide-react";
import { fetchPixabayImages, fetchPixabayVideos } from "@/lib/pixabay";
import { HomeImageGallery } from "@/components/home-image-gallery";
import { HomeVideoGallery } from "@/components/home-video-gallery";

async function getHomeContent() {
  try {
    const [imagesData, videosData] = await Promise.all([
      fetchPixabayImages({ perPage: 8, order: "popular" }),
      fetchPixabayVideos({ perPage: 6, order: "popular" }),
    ]);

    return {
      images: imagesData.hits,
      videos: videosData.hits,
    };
  } catch (error) {
    console.error("Error fetching home content:", error);
    return {
      images: [],
      videos: [],
    };
  }
}

export default async function Home() {
  const { images, videos } = await getHomeContent();

  return (
    <div className="min-h-screen bg-linear-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 sm:py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-primary">
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden xs:inline">
              Discover millions of free images and videos
            </span>
            <span className="xs:hidden">Free images & videos</span>
          </div>

          <h1 className="mb-4 sm:mb-6 text-3xl xs:text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Find the Perfect{" "}
            <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Visual Content
            </span>
          </h1>

          <p className="mx-auto mb-8 sm:mb-10 max-w-2xl text-base sm:text-lg text-muted-foreground md:text-xl px-2">
            Browse through our curated collection of high-quality images and videos. Search,
            discover, and download stunning visuals for your next project.
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:justify-center px-4 sm:px-0">
            <Link
              href="/images"
              className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 sm:px-8 text-sm sm:text-base font-medium text-primary-foreground shadow transition-all hover:bg-primary/90 hover:shadow-lg"
            >
              <Search className="h-4 w-4 sm:h-5 sm:w-5" />
              Browse Images
            </Link>
            <Link
              href="/videos"
              className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-lg border border-input bg-background px-6 sm:px-8 text-sm sm:text-base font-medium shadow-sm transition-all hover:bg-accent hover:text-accent-foreground hover:shadow"
            >
              <Video className="h-4 w-4 sm:h-5 sm:w-5" />
              Browse Videos
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Images Section */}
      {images.length > 0 && (
        <section className="container mx-auto px-4 py-8 md:py-12">
          <div className="mb-4 md:mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                <ImageIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold">Popular Images</h2>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">
                  Trending high-quality photos
                </p>
              </div>
            </div>
            <Link
              href="/images"
              className="flex items-center gap-2 text-sm font-medium text-primary hover:underline self-start sm:self-center shrink-0"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <HomeImageGallery images={images} />
        </section>
      )}

      {/* Popular Videos Section */}
      {videos.length > 0 && (
        <section className="container mx-auto px-4 py-8 pb-16 md:py-12 md:pb-24">
          <div className="mb-4 md:mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                <Video className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold">Popular Videos</h2>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">
                  Stunning video footage
                </p>
              </div>
            </div>
            <Link
              href="/videos"
              className="flex items-center gap-2 text-sm font-medium text-primary hover:underline self-start sm:self-center shrink-0"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <HomeVideoGallery videos={videos} />
        </section>
      )}

      {/* Footer Attribution */}
      <footer className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-sm text-muted-foreground">
            Images and videos powered by{" "}
            <a
              href="https://pixabay.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Pixabay
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
