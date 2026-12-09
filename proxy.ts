import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ALIASES, GONE_SLUGS, LEGACY, STATE_SLUGS } from "./lib/legacyRedirects";

const STATES = new Set(STATE_SLUGS);
const GONE = new Set(GONE_SLUGS);

const STATE_SAMPLE = "/images/states/{s}-esa-letter-sample.webp";
const GENERIC_SAMPLE = "/images/blog/emotional-support-animal-letter-sample-image.webp";

let imageMapPromise: Promise<{ imageMap: Record<string, string>; stateSamples: Set<string> }> | null = null;

function loadImageMap() {
  if (!imageMapPromise) {
    imageMapPromise = import("./data/wpImageMap.json").then((mod) => {
      const imageMap = mod.default as Record<string, string>;
      const stateSamples = new Set(
        Object.values(imageMap)
          .map((p) => /^\/images\/states\/([a-z-]+)-esa-letter-sample\.webp$/.exec(p)?.[1])
          .filter(Boolean) as string[],
      );
      return { imageMap, stateSamples };
    });
  }
  return imageMapPromise;
}

function stemOf(file: string) {
  return (file.split("/").pop() || "")
    .toLowerCase()
    .replace(/\.(webp|png|jpe?g|gif|svg|avif|mp4)$/, "")
    .replace(/\.(webp|png|jpe?g)$/, "")
    .replace(/-\d{2,4}x\d{2,4}$/, "")
    .replace(/-(scaled|min|rotated)$/, "")
    .replace(/-\d$/, "");
}

// Old /wp-content/uploads/ image → the same picture on this site.
async function mapUpload(pathname: string): Promise<string | null> {
  const { imageMap, stateSamples } = await loadImageMap();
  const stem = stemOf(pathname);
  if (imageMap[stem]) return imageMap[stem];
  const state =
    /^esa-letter-sample-([a-z-]+?)[-_]image/.exec(stem)?.[1] ??
    /^emotional-support-animal-letter-([a-z-]+?)-sample-image/.exec(stem)?.[1];
  if (state) return stateSamples.has(state) ? STATE_SAMPLE.replace("{s}", state) : GENERIC_SAMPLE;
  if (/(esa|emotional-support).*(letter|housing).*sample|sample.*esa-letter/.test(stem)) return GENERIC_SAMPLE;
  return null;
}

function gone() {
  return new NextResponse("This page has been permanently removed.", {
    status: 410,
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}

function redirectTo(request: NextRequest, target: string) {
  if (/^https?:\/\//.test(target)) return NextResponse.redirect(target, 301);
  const url = request.nextUrl.clone();
  url.pathname = target;
  url.search = "";
  return NextResponse.redirect(url, 301);
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lower = pathname.toLowerCase();
  const key = lower.replace(/\/+$/, "") || "/";

  // WordPress media and system paths
  if (key.startsWith("/wp-content/")) {
    const img = key.startsWith("/wp-content/uploads/") ? await mapUpload(key) : null;
    return img ? redirectTo(request, img) : gone();
  }
  if (key.startsWith("/wp-includes/") || key.startsWith("/wp-json") || key.startsWith("/wp-admin/")) return gone();
  if (/\/feed$/.test(key) || key.startsWith("/tag/") || key.includes("/attachment/")) return gone();

  if (GONE.has(key)) return gone();

  // WordPress pagination: /page/2, /blog/page/2, /blog/esa-guide/page/2
  const paged = /^(.*)\/page\/\d+$/.exec(key);
  if (paged) return redirectTo(request, (paged[1].replace(/^\/category/, "") || "") + "/");

  // /category/blog/<cat> → /blog/<cat>
  const cat = /^\/category\/blog\/([a-z-]+)$/.exec(key);
  if (cat) return redirectTo(request, `/blog/${cat[1]}/`);

  // /emotional-support-animal-letter-<state> → /esa-letter-<state>
  const esaState = /^\/emotional-support-animal-letter-([a-z-]+)$/.exec(key);
  if (esaState) return redirectTo(request, `/esa-letter-${esaState[1]}/`);

  // Bare state URLs (/oregon, /florida)
  if (STATES.has(key.slice(1))) return redirectTo(request, `/esa-letter-${key.slice(1)}/`);

  // Mistyped state URLs: /mississippi-esa-letter, /esa-nit-south-dakota,
  // /esa-letter-arizona/opens
  const stateVariant =
    /^\/([a-z-]+?)-esa-letter(?:-[a-z-]+)?$/.exec(key)?.[1] ??
    /^\/esa-[a-z]{2,4}-([a-z-]+)$/.exec(key)?.[1] ??
    /^\/esa-letter-([a-z-]+)\/.+$/.exec(key)?.[1];
  if (stateVariant && STATES.has(stateVariant)) return redirectTo(request, `/esa-letter-${stateVariant}/`);

  // Junk appended after a blog post URL (e.g. a doubled link) → the post
  const post = /^\/blog\/(esa-guide|esa-training|qualifying-conditions)\/([a-z0-9-]+)\/.+$/.exec(key);
  if (post) return redirectTo(request, `/blog/${post[1]}/${post[2]}/`);

  // Contributor page not built yet: temporary redirect so it can go live later.
  if (key === "/author/kiera-conrad") {
    const url = request.nextUrl.clone();
    url.pathname = "/contributors/";
    return NextResponse.redirect(url, 302);
  }

  // WordPress attachment pages under an old post (/old-post/some-image) → the post's new home
  const child = /^(\/[a-z0-9-]+)\/[a-z0-9-]+$/.exec(key);
  if (child && (LEGACY[child[1]] || GONE.has(child[1]))) {
    return LEGACY[child[1]] ? redirectTo(request, LEGACY[child[1]]) : gone();
  }

  // Top-level WordPress media attachment pages (/4-star, /1-2, /darren-circle-image-300x300-1)
  if (/^\/(\d+(-\d+)*|[a-z0-9-]*(-image|image|-min|-\d+x\d+(-\d+)?|-star(-\d+)?|subheading(-\d+)?|background[a-z0-9-]*|-\d+-\d+))$/.test(key) && !STATES.has(key.slice(1))) {
    return gone();
  }

  const legacy = LEGACY[key] ?? ALIASES[key];
  if (legacy) return redirectTo(request, legacy);

  if (lower !== pathname) {
    const url = request.nextUrl.clone();
    url.pathname = lower;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Edge/CDN bypassable canonical static routes & static assets so TTFB stays fast on real pages.
    "/((?!$|_next/static|_next/image|api/|pricing/?$|psd-letter/?$|about(?:-us)?/?$|reviews/?$|contact(?:-us)?/?$|faq/?$|frequently-asked-questions/?$|privacy-policy/?$|terms-of-use/?$|refund-policy/?$|disclaimer(?:-and-policies)?/?$|editorial-policy/?$|hipaa-compliance/?$|accessibility-statement/?$|telehealth-consent/?$|consent-for-telehealth/?$|state/?$|states/?$|esa-letter-by-state/?$|esa-letter-online/?$|esa-letter-for-dog/?$|esa-letter-for-housing/?$|esa-letter-renewal/?$|esa-doctors(?:/[a-z0-9-]+)?/?$|esa-laws(?:/alabama)?/?$|esa-letter-(?!guam)[a-z-]+/?$|contributors(?:/[a-z0-9-]+)?/?$|policies(?:/[a-z0-9-]+)?/?$|video-testimonials(?:/[a-z0-9-]+)?/?$|author/[a-z-]+/?$|blog(?:/(?:esa-guide|esa-training|qualifying-conditions)(?:/[a-z0-9-]+)?)?/?$|.*\\..*).*)",
    "/wp-content/:path*",
    "/wp-includes/:path*",
    "/wp-login.php",
    "/xmlrpc.php",
  ],
};
