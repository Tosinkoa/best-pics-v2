import { NextRequest, NextResponse } from "next/server";
import { fetchPixabayImages, type PixabayResponse } from "@/lib/pixabay";

export type { PixabayImage, PixabayResponse } from "@/lib/pixabay";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("q") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const perPage = parseInt(searchParams.get("per_page") || "20");

    try {
        const data: PixabayResponse = await fetchPixabayImages({
            query: query.trim() || undefined,
            page,
            perPage,
            imageType: "photo",
            safesearch: true,
            order: query.trim() ? undefined : "popular",
        });

        return NextResponse.json(data);
    } catch (error) {
        console.error("Error fetching images from Pixabay:", error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Failed to fetch images" },
            { status: 500 }
        );
    }
}

