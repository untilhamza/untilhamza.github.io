// untilhamza.com edge: proxy the GitHub Pages build, keep the browser on
// untilhamza.com. www.untilhamza.com 308s to the bare domain.
const CANONICAL_HOST = "untilhamza.com";
const ORIGIN = "https://untilhamza.github.io";
const ORIGIN_HOST = "untilhamza.github.io";
const REWRITE_TYPES = /text\/html|text\/xml|application\/xml|application\/rss|application\/atom|application\/json|text\/plain/;

// Cloudflare's copy, in seconds; -1 means never store. A cached 404 would hide a
// page published moments later.
const EDGE_TTL = { "200-299": 300, "300-399": 300, "400-499": -1, "500-599": -1 };

// The visitor's copy. The zone's Browser Cache TTL would otherwise let browsers
// keep pages and errors for 4 hours. Assets keep that default (null).
function browserCacheControl(status, type) {
  if (status >= 400) return "no-store";
  if (status >= 300 || type.includes("text/html")) return "public, max-age=0, must-revalidate";
  return null;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.hostname !== CANONICAL_HOST || url.protocol !== "https:") {
      url.hostname = CANONICAL_HOST;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 308);
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405, headers: { allow: "GET, HEAD" } });
    }

    const range = request.headers.get("range");
    const upstreamHeaders = { accept: request.headers.get("accept") ?? "*/*" };
    if (range) {
      upstreamHeaders.range = range;
      const ifRange = request.headers.get("if-range");
      if (ifRange) upstreamHeaders["if-range"] = ifRange;
    }

    // Forward byte-range requests directly to GitHub Pages (Fastly) without
    // cacheEverything so media streaming (especially iOS Safari/Chrome <video>)
    // receives genuine 206 Partial Content + Content-Range responses.
    const fetchInit = {
      method: request.method,
      headers: upstreamHeaders,
      redirect: "manual",
      cf: range ? { cacheTtl: 0 } : { cacheTtlByStatus: EDGE_TTL, cacheEverything: true },
    };

    const upstream = await fetch(ORIGIN + url.pathname + url.search, fetchInit);

    const headers = new Headers(upstream.headers);
    const location = headers.get("location");
    if (location) {
      headers.set(
        "location",
        location
          .replace(`https://${ORIGIN_HOST}`, `https://${CANONICAL_HOST}`)
          .replace(`http://${ORIGIN_HOST}`, `https://${CANONICAL_HOST}`)
      );
    }
    headers.set("x-served-by", "untilhamza-com-edge");

    const type = headers.get("content-type") ?? "";
    const cacheControl = browserCacheControl(upstream.status, type);
    if (cacheControl) {
      headers.set("cache-control", cacheControl);
      headers.delete("expires");
    }

    if (request.method === "GET" && upstream.status !== 206 && REWRITE_TYPES.test(type) && upstream.body) {
      const text = await upstream.text();
      headers.delete("content-length");
      return new Response(
        text
          .replaceAll(`https://${ORIGIN_HOST}`, `https://${CANONICAL_HOST}`)
          .replaceAll(`http://${ORIGIN_HOST}`, `https://${CANONICAL_HOST}`),
        {
          status: upstream.status,
          headers,
        }
      );
    }

    return new Response(upstream.body, { status: upstream.status, headers });
  },
};
