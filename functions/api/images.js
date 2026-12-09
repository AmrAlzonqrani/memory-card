export async function onRequestGet({ env }) {
  const CACHED_KEY = "cached-data";

  try {
    const cached = await env.IMAGES_CACHE.get(CACHED_KEY);
    if (cached?.hits?.length > 0) {
      return Response.json(JSON.parse(cached));
    }

    const pixabayUrl = new URL("https://pixabay.com/api/");
    pixabayUrl.searchParams.set("key", env.PIXABAY_API_KEY);
    pixabayUrl.searchParams.set("q", "cats");
    pixabayUrl.searchParams.set("orientation", "horizontal");
    pixabayUrl.searchParams.set("image_type", "photo");
    pixabayUrl.searchParams.set("per_page", String(160));

    const response = await fetch(pixabayUrl);
    if (!response.ok) {
      return Response.json({ error: "Image search failed" }, { status: 502 });
    }

    const data = await response.json();
    if (Array.isArray(data?.hits) && data.hits.length > 0) {
      await env.IMAGES_CACHE.put(CACHED_KEY, JSON.stringify(data), {
        expirationTtl: 86400,
      });
    }

    return Response.json(data);
  } catch {
    return Response.json(
      { error: "Image search is temporarily unavailable" },
      { status: 502 },
    );
  }
}
