export interface PixabayImage {
    id: number;
    webformatURL: string;
    largeImageURL: string;
    previewURL: string;
    tags: string;
    views: number;
    downloads: number;
    likes: number;
    user: string;
    userImageURL: string;
}

export interface PixabayResponse {
    total: number;
    totalHits: number;
    hits: PixabayImage[];
}

export interface PixabayVideo {
    id: number;
    pageURL: string;
    type: string;
    tags: string;
    duration: number;
    videos: {
        large?: {
            url: string;
            width: number;
            height: number;
            size: number;
            thumbnail: string;
        };
        medium?: {
            url: string;
            width: number;
            height: number;
            size: number;
            thumbnail: string;
        };
        small?: {
            url: string;
            width: number;
            height: number;
            size: number;
            thumbnail: string;
        };
        tiny?: {
            url: string;
            width: number;
            height: number;
            size: number;
            thumbnail: string;
        };
    };
    views: number;
    downloads: number;
    likes: number;
    comments?: number;
    user_id: number;
    user: string;
    userImageURL?: string;
    userURL?: string;
    noAiTraining?: boolean;
    isAiGenerated?: boolean;
    isGRated?: boolean;
    isLowQuality?: boolean;
}

export interface PixabayVideoResponse {
    total: number;
    totalHits: number;
    hits: PixabayVideo[];
}

export interface FetchPixabayImagesParams {
    query?: string;
    page?: number;
    perPage?: number;
    imageType?: "all" | "photo" | "illustration" | "vector";
    safesearch?: boolean;
    order?: "popular" | "latest";
}

export async function fetchPixabayImages(
    params: FetchPixabayImagesParams
): Promise<PixabayResponse> {
    const {
        query = "",
        page = 1,
        perPage = 20,
        imageType = "photo",
        safesearch = true,
        order = "popular",
    } = params;

    const apiKey = process.env.PIXABAY_API_KEY;

    if (!apiKey) {
        throw new Error("Pixabay API key is not configured");
    }

    const url = new URL("https://pixabay.com/api/");
    url.searchParams.append("key", apiKey);
    // Use popular images when query is empty
    if (query.trim()) {
        url.searchParams.append("q", query.trim());
    } else {
        // Use a popular generic term to get diverse popular images
        // Using "nature" as it's broad and returns diverse beautiful images
        url.searchParams.append("q", "nature");
    }
    url.searchParams.append("page", page.toString());
    url.searchParams.append("per_page", perPage.toString());
    url.searchParams.append("image_type", imageType);
    url.searchParams.append("safesearch", safesearch.toString());
    url.searchParams.append("order", order);

    const response = await fetch(url.toString(), {
        next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
        throw new Error(`Pixabay API error: ${response.statusText}`);
    }

    const data: PixabayResponse = await response.json();
    return data;
}

export interface FetchPixabayVideosParams {
    query?: string;
    page?: number;
    perPage?: number;
    videoType?: "all" | "film" | "animation";
    safesearch?: boolean;
    order?: "popular" | "latest";
}

export async function fetchPixabayVideos(
    params: FetchPixabayVideosParams
): Promise<PixabayVideoResponse> {
    const {
        query = "",
        page = 1,
        perPage = 20,
        videoType = "all",
        safesearch = true,
        order = "popular",
    } = params;

    const apiKey = process.env.PIXABAY_API_KEY;

    if (!apiKey) {
        throw new Error("Pixabay API key is not configured");
    }

    const url = new URL("https://pixabay.com/api/videos/");
    url.searchParams.append("key", apiKey);
    // Use popular videos when query is empty
    if (query.trim()) {
        url.searchParams.append("q", query.trim());
    } else {
        // Use a popular generic term to get diverse popular videos
        url.searchParams.append("q", "nature");
    }
    url.searchParams.append("page", page.toString());
    url.searchParams.append("per_page", perPage.toString());
    url.searchParams.append("video_type", videoType);
    url.searchParams.append("safesearch", safesearch.toString());
    url.searchParams.append("order", order);

    const response = await fetch(url.toString(), {
        next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
        throw new Error(`Pixabay API error: ${response.statusText}`);
    }

    const data: PixabayVideoResponse = await response.json();
    return data;
}

