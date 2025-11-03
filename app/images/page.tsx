import { InfiniteScrollGallery } from "@/components/infinite-scroll-gallery";
import { fetchPixabayImages } from "@/lib/pixabay";

interface ImagesPageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
}

async function getImages(query: string, page: number) {
  try {
    const perPage = 20;
    const data = await fetchPixabayImages({
      query: query.trim() || undefined,
      page,
      perPage,
      order: query.trim() ? undefined : "popular",
    });

    const hasMore = data.hits.length === perPage && page * perPage < data.totalHits;

    return {
      images: data.hits,
      totalHits: data.totalHits,
      hasMore,
      query: query.trim() || "",
    };
  } catch (error) {
    console.error("Error fetching images:", error);
    return {
      images: [],
      totalHits: 0,
      hasMore: false,
      query: "",
    };
  }
}

export default async function ImagesPage({ searchParams }: ImagesPageProps) {
  const params = await searchParams;
  const query = params.q || "";
  const page = parseInt(params.page || "1");

  const { images, totalHits } = await getImages(query, page);

  return (
    <div className="container mx-auto min-h-screen px-4 py-6 sm:py-8">
      {query && (
        <div className="mb-4 sm:mb-6">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Search results for{" "}
            <span className="font-semibold text-foreground">&ldquo;{query}&rdquo;</span>
          </p>
        </div>
      )}

      {totalHits > 0 && (
        <div className="mb-4 sm:mb-6">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Found {totalHits.toLocaleString()} images
          </p>
        </div>
      )}

      {images.length > 0 ? (
        <InfiniteScrollGallery
          key={`${query}-${page}`}
          initialImages={images}
          initialTotalHits={totalHits}
          initialQuery={query || ""}
          initialPage={page}
        />
      ) : (
        <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-center px-4">
          <h2 className="mb-2 text-xl sm:text-2xl font-semibold">No images found</h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            {query
              ? `No results for "${query}". Try a different search term.`
              : "Try searching for something"}
          </p>
        </div>
      )}
    </div>
  );
}
