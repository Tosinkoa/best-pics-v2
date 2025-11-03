import { InfiniteScrollVideoGallery } from "@/components/infinite-scroll-video-gallery";
import { fetchPixabayVideos } from "@/lib/pixabay";

interface VideosPageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
}

async function getVideos(query: string, page: number) {
  try {
    const perPage = 20;
    const data = await fetchPixabayVideos({
      query: query.trim() || undefined,
      page,
      perPage,
      order: query.trim() ? undefined : "popular",
    });

    const hasMore = data.hits.length === perPage && page * perPage < data.totalHits;

    return {
      videos: data.hits,
      totalHits: data.totalHits,
      hasMore,
      query: query.trim() || "",
    };
  } catch (error) {
    console.error("Error fetching videos:", error);
    return {
      videos: [],
      totalHits: 0,
      hasMore: false,
      query: "",
    };
  }
}

export default async function VideosPage({ searchParams }: VideosPageProps) {
  const params = await searchParams;
  const query = params.q || "";
  const page = parseInt(params.page || "1");

  const { videos, totalHits } = await getVideos(query, page);

  return (
    <div className="container mx-auto min-h-screen px-4 py-6 sm:py-8">
      {query && (
        <div className="mb-4 sm:mb-6">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Search results for <span className="font-semibold text-foreground">&ldquo;{query}&rdquo;</span>
          </p>
        </div>
      )}
      
      {totalHits > 0 && (
        <div className="mb-4 sm:mb-6">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Found {totalHits.toLocaleString()} videos
          </p>
        </div>
      )}

      {videos.length > 0 ? (
        <InfiniteScrollVideoGallery
          key={`${query}-${page}`}
          initialVideos={videos}
          initialTotalHits={totalHits}
          initialQuery={query || ""}
          initialPage={page}
        />
      ) : (
        <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-center px-4">
          {query ? (
            <>
              <h2 className="mb-2 text-xl sm:text-2xl font-semibold">No videos found</h2>
              <p className="text-sm sm:text-base text-muted-foreground">No results for &ldquo;{query}&rdquo;. Try a different search term.</p>
            </>
          ) : (
            <>
              <h2 className="mb-2 text-xl sm:text-2xl font-semibold">Search for Videos</h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Use the search bar above to find beautiful videos
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
