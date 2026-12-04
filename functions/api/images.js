export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const requestedCount = Number.parseInt(
    url.searchParams.get("count") ?? "12",
    10,
  );
  const requestedPage = Number.parseInt(
    url.searchParams.get("page") ?? "1",
    10,
  );
  const count =
    Number.isInteger(requestedCount) &&
    requestedCount >= 1 &&
    requestedCount <= 50
      ? requestedCount
      : 12;
  const page =
    Number.isInteger(requestedPage) && requestedPage >= 1 && requestedPage <= 10
      ? requestedPage
      : 1;

  const cacheKey = `pixabay-cats-${count}-${page}`;

  try {
    const cached = await env.IMAGES_CACHE.get(cacheKey);
    if (cached) {
      return Response.json(JSON.parse(cached));
    }

    const pixabayUrl = new URL("https://pixabay.com/api/");
    pixabayUrl.searchParams.set("key", env.PIXABAY_API_KEY);
    pixabayUrl.searchParams.set("q", "cats");
    pixabayUrl.searchParams.set("orientation", "horizontal");
    pixabayUrl.searchParams.set("image_type", "photo");
    pixabayUrl.searchParams.set("per_page", String(count));
    pixabayUrl.searchParams.set("page", String(page));

    const response = await fetch(pixabayUrl);

    if (!response.ok) {
      const body = await response.text();

      console.error("Pixabay request failed:", {
        status: response.status,
        remaining: response.headers.get("x-ratelimit-remaining"),
        reset: response.headers.get("x-ratelimit-reset"),
        body: body.slice(0, 500),
      });

      return Response.json({ error: "Image search failed" }, { status: 502 });
    }

    const data = await response.json();
    await env.IMAGES_CACHE.put(cacheKey, JSON.stringify(data), {
      expirationTtl: 86400,
    });

    return Response.json(data);
  } catch {
    return Response.json(
      { error: "Image search is temporarily unavailable" },
      { status: 502 },
    );
  }
}
