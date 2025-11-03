import { NextRequest, NextResponse } from "next/server";
import { fetchPixabayVideos, type PixabayVideoResponse } from "@/lib/pixabay";

export type { PixabayVideo, PixabayVideoResponse } from "@/lib/pixabay";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("q") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const perPage = parseInt(searchParams.get("per_page") || "20");

    try {
        const data: PixabayVideoResponse = await fetchPixabayVideos({
            query: query.trim() || undefined,
            page,
            perPage,
            videoType: "all",
            safesearch: true,
            order: query.trim() ? undefined : "popular",
        });

        return NextResponse.json(data);
    } catch (error) {
        console.error("Error fetching videos from Pixabay:", error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Failed to fetch videos" },
            { status: 500 }
        );
    }
}

