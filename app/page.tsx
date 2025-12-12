import Link from "next/link";
import { ImageIcon, Video, Sparkles, Search, ArrowRight } from "lucide-react";
import { fetchPixabayImages, fetchPixabayVideos } from "@/lib/pixabay";
import { ImageGallery } from "@/components/ImageGallery";
import { VideoGallery } from "@/components/VideoGallery";
import { HeroBackground } from "@/components/HeroBackground";

async function getHomeContent() {
  try {
    const [imagesData, videosData, heroImagesData] = await Promise.all([
      fetchPixabayImages({ perPage: 8, order: "popular" }),
      fetchPixabayVideos({ perPage: 6, order: "popular" }),
      fetchPixabayImages({ perPage: 5, order: "popular", query: "landscape" }),
    ]);

    return {
      images: imagesData.hits,
      videos: videosData.hits,
      heroImages: heroImagesData.hits.map((hit) => hit.largeImageURL),
    };
  } catch (error) {
    console.error("Error fetching home content:", error);
    return {
      images: [],
      videos: [],
      heroImages: [],
    };
  }
}

export default async function Home() {
  const { images, videos, heroImages } = await getHomeContent();

  return (
    <div className="min-h-screen bg-linear-to-b">
      {/* Hero Section Wrapper with padding */}
      <div className="px-3 sm:px-4 md:px-6 mt-2 md:mt-6">
        <section className="relative container mx-auto md:max-w-full lg:max-w-7xl xl:max-w-7xl 2xl:max-w-7xl px-3 sm:px-4 py-8 sm:py-24 md:py-32 lg:py-40 overflow-hidden rounded-2xl md:rounded-3xl">
          <HeroBackground images={heroImages} />

          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <div className="mb-3 sm:mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white border border-white/20">
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden xs:inline">
                Discover millions of free images and videos
              </span>
              <span className="xs:hidden">Free images &amp; videos</span>
            </div>

            <h1 className="mb-3 sm:mb-6 text-3xl xs:text-4xl font-bold tracking-tight sm:text-5xl text-white">
              Find the Perfect Visual Content
            </h1>

            <p className="mx-auto mb-6 sm:mb-10 max-w-2xl text-base sm:text-lg text-gray-200 md:text-xl px-2">
              Browse through our curated collection of high quality images and videos. Search,
              discover, and download stunning visuals for your next project.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-3 sm:gap-4 sm:flex-row sm:justify-center px-4 sm:px-0 w-fit mx-auto place-content-center">
              <Link
                href="/images"
                className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 sm:px-8 text-sm sm:text-base font-medium text-black shadow transition-all hover:bg-white/90 hover:shadow-lg w-fit"
              >
                <Search className="h-4 w-4 sm:h-5 sm:w-5" />
                Browse Images
              </Link>
              <Link
                href="/videos"
                className="group inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 sm:px-8 text-sm sm:text-base font-medium text-white shadow-lg backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105 hover:shadow-xl w-fit"
              >
                <Video className="h-4 w-4 sm:h-5 sm:w-5" />
                Browse Videos
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Popular Images Section */}
      {images.length > 0 && (
        <section className="container mx-auto md:max-w-full lg:max-w-7xl xl:max-w-7xl 2xl:max-w-7xl px-4 py-8 md:py-12">
          <div className="mb-4 md:mb-6 flex flex-row items-end sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                <ImageIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-lg sm:text-2xl font-bold">Popular Images</h2>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">
                  Trending high quality photos
                </p>
              </div>
            </div>
            <Link
              href="/images"
              className="flex items-center gap-2 text-sm font-medium text-primary hover:underline shrink-0"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ImageGallery images={images} />
        </section>
      )}

      {/* Popular Videos Section */}
      {videos.length > 0 && (
        <section className="container mx-auto md:max-w-full lg:max-w-7xl xl:max-w-7xl 2xl:max-w-7xl px-4 py-4 pb-12 md:py-10 md:pb-16">
          <div className="mb-4 md:mb-6 flex flex-row items-end sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                <Video className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-lg sm:text-2xl font-bold">Popular Videos</h2>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">
                  Stunning video footage
                </p>
              </div>
            </div>
            <Link
              href="/videos"
              className="flex items-center gap-2 text-sm font-medium text-primary hover:underline shrink-0"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <VideoGallery videos={videos} />
        </section>
      )}

      {/* Footer Attribution */}
      <footer className="border-t bg-muted/30">
        <div className="container mx-auto md:max-w-full lg:max-w-7xl xl:max-w-7xl 2xl:max-w-7xl px-4 py-8 text-center">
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
