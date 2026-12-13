export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const apiKey = process.env.TMDB_TOKEN;
    const { moviesIds } = req.body;

    if (!moviesIds || !Array.isArray(moviesIds)) {
        return res.status(400).json({ error: "moviesIds array is required" });
    }

    try {
        const promises = moviesIds.map(id =>
            fetch(`https://api.themoviedb.org/3/movie/${id}`, {
                headers: {
                    accept: "application/json",
                    Authorization: `Bearer ${apiKey}`
                }
            }).then(result => result.json()))

        const movies = await Promise.all(promises);

        res.status(200).json(movies);
    } catch (error) {
        res.status(500).json({ error: "Error fetching movies" })
    }
}