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
    };
  } catch (error) {
    console.error("Error fetching videos:", error);
    return {
      videos: [],
      totalHits: 0,
      hasMore: false,
    };
  }
}

export default async function VideosPage({ searchParams }: VideosPageProps) {
  const params = await searchParams;
  const query = params.q || "";
  const page = parseInt(params.page || "1");

  const { videos, totalHits } = await getVideos(query, page);

  return (
    <div className="container mx-auto min-h-screen px-4 py-8">
      {totalHits > 0 && (
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Found {totalHits.toLocaleString()} videos
          </p>
        </div>
      )}

      {videos.length > 0 ? (
        <InfiniteScrollVideoGallery
          initialVideos={videos}
          initialTotalHits={totalHits}
          initialQuery={query || ""}
          initialPage={page}
        />
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          {query ? (
            <>
              <h2 className="mb-2 text-2xl font-semibold">No videos found</h2>
              <p className="text-muted-foreground">Try a different search term</p>
            </>
          ) : (
            <>
              <h2 className="mb-2 text-2xl font-semibold">Search for Videos</h2>
              <p className="text-muted-foreground">
                Use the search bar above to find beautiful videos
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
