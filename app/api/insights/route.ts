import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const city = searchParams.get("city") || "Goa";

  const weatherRes = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.NEXT_PUBLIC_OPENWEATHER_KEY}`
  );

  const weather = await weatherRes.json();

  const placeRes = await fetch(
    `https://api.geoapify.com/v1/geocode/search?text=${city},india&apiKey=${process.env.NEXT_PUBLIC_GEOAPIFY_KEY}`
  );

  const geo = await placeRes.json();

  let places = [];

  if (geo.features?.length > 0) {
    const lat = geo.features[0].properties.lat;
    const lon = geo.features[0].properties.lon;

    const nearbyRes = await fetch(
      `https://api.geoapify.com/v2/places?categories=tourism.sights&filter=circle:${lon},${lat},5000&limit=4&apiKey=${process.env.NEXT_PUBLIC_GEOAPIFY_KEY}`
    );

    const nearby = await nearbyRes.json();
    places = nearby.features || [];
  }

  return NextResponse.json({
    weather,
    places,
  });
}