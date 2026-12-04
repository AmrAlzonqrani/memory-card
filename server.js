import "dotenv/config";
import express from "express";

const app = express();
const port = 3001;
const searchTerm = "cats";

app.get("/api/images", async (req, res) => {
  const count = Number.parseInt(req.query.count ?? "12", 10);
  const page = Number.parseInt(req.query.page ?? "1", 10);

  try {
    const url = new URL("https://pixabay.com/api/");
    url.searchParams.set("key", process.env.PIXABAY_API_KEY);
    url.searchParams.set("q", searchTerm);
    url.searchParams.set("orientation", "horizontal");
    url.searchParams.set("image_type", "photo");
    url.searchParams.set("per_page", count);
    url.searchParams.set("page", page);

    const response = await fetch(url);

    if (!response.ok) {
      return res.status(502).json({ error: "image search service failed" });
    }
    res.json(await response.json());
  } catch {
    res.status(500).json({ error: "Could not search for images" });
  }
});

app.listen(port, () => {
  console.log(`API server running on port ${port}`);
});
