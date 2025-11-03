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
      query: query.trim() || undefined, // Pass undefined for empty query to get random images
      page,
      perPage,
      order: query.trim() ? undefined : "popular", // Use popular order for random images
    });

    const hasMore = data.hits.length === perPage && page * perPage < data.totalHits;

    return {
      images: data.hits,
      totalHits: data.totalHits,
      hasMore,
    };
  } catch (error) {
    console.error("Error fetching images:", error);
    return {
      images: [],
      totalHits: 0,
      hasMore: false,
    };
  }
}

export default async function ImagesPage({ searchParams }: ImagesPageProps) {
  const params = await searchParams;
  const query = params.q || "";
  const page = parseInt(params.page || "1");

  const { images, totalHits } = await getImages(query, page);

  return (
    <div className="container mx-auto min-h-screen px-4 py-8">
      {totalHits > 0 && (
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Found {totalHits.toLocaleString()} images
          </p>
        </div>
      )}

      {images.length > 0 ? (
        <InfiniteScrollGallery
          initialImages={images}
          initialTotalHits={totalHits}
          initialQuery={query || ""}
          initialPage={page}
        />
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <h2 className="mb-2 text-2xl font-semibold">No images found</h2>
          <p className="text-muted-foreground">Try a different search term</p>
        </div>
      )}
    </div>
  );
}
