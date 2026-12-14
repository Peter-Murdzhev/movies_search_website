
const SITE_URL = "https://movies-finder-hub.vercel.app";
const TMDB_URL = "https://api.themoviedb.org/3";

export default async function handler(req, res) {
    const token = process.env.TMDB_TOKEN;

    if (!token) {
        return res.status(500).send("TMDB token is missing");
    }

    try {
        const movieIds = new Set();

        // Fetch 10 pages of popular movies in parallel
        const requests = Array.from({ length: 10 }, (_, index) =>
            fetch(
                `${TMDB_URL}/movie/popular?language=en-US&page=${index + 1}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        accept: "application/json",
                    },
                }
            )
        );

        const responses = await Promise.all(requests);

        for (const response of responses) {
            if (!response.ok) {
                throw new Error(`TMDB API error: ${response.status}`);
            }
        }

        const pages = await Promise.all(
            responses.map((response) => response.json())
        );

        for (const page of pages) {
            page.results?.forEach((movie) => {
                if (Number.isInteger(movie.id)) {
                    movieIds.add(movie.id);
                }
            });
        }

        const staticRoutes = ["/", "/movies"];

        const movieRoutes = Array.from(movieIds).map(
            (id) => `/movie/${id}`
        );

        const allRoutes = [...staticRoutes, ...movieRoutes];

        const urls = allRoutes
            .map(
                (route) => `
  <url>
    <loc>${SITE_URL}${route}</loc>
  </url>`
            )
            .join("");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

        res.setHeader("Content-Type", "application/xml; charset=utf-8");

        res.setHeader(
            "Cache-Control",
            "public, s-maxage=86400, stale-while-revalidate=3600"
        );

        return res.status(200).send(xml);
    } catch (error) {
        console.error("Sitemap generation failed:", error);

        return res.status(502).send("Unable to generate sitemap");
    }
}
