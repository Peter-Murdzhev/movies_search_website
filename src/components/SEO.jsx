
const SITE_URL = "https://movies-finder-hub.vercel.app";

export default function SEO({
  title,
  description,
  path = "/",
  noindex = false,
}) {
  const canonicalUrl = `${SITE_URL}${path}`;

  return (
    <>
      <title>{title}</title>

      <meta name="description" content={description} />

      <link rel="canonical" href={canonicalUrl} />

      <meta
        name="robots"
        content={noindex ? "noindex, nofollow" : "index, follow"}
      />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="Movies Finder Hub" />
    </>
  );
}
