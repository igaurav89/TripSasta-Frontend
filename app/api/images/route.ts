import { NextResponse } from "next/server";

const fallbackImages = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const city = searchParams.get("city") || "India";

  try {
    const apiUrl =
      "https://commons.wikimedia.org/w/api.php?" +
      new URLSearchParams({
        action: "query",
        format: "json",
        generator: "search",
        gsrsearch: `${city} India tourism`,
        gsrnamespace: "6",
        gsrlimit: "12",
        prop: "imageinfo",
        iiprop: "url|mime",
        iiurlwidth: "1200",
        origin: "*",
      });

    const res = await fetch(apiUrl, { cache: "no-store" });
    const data = await res.json();

    const pages = data.query?.pages || {};

    const images = Object.values(pages)
      .map((page: any) => page.imageinfo?.[0])
      .filter((img: any) => img?.mime?.startsWith("image/"))
      .map((img: any) => img.thumburl || img.url)
      .slice(0, 6);

    return NextResponse.json({
      images: images.length ? images : fallbackImages,
    });
  } catch {
    return NextResponse.json({ images: fallbackImages });
  }
}
