import { LiveChat } from "@/components/common/LiveChat";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SITE_URL } from "@/lib/site";
import { socialImage } from "@/data/socialImages";
import { SiteAnalytics } from "@/components/analytics/SiteAnalytics";
import { GlobalModals } from "@/components/common/GlobalModals";
import { PromoBanner } from "@/components/layout/PromoBanner";
import { promoBannerScript } from "@/components/layout/promoConfig";
import { DeferredChrome } from "@/components/common/DeferredChrome";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const manrope = localFont({
  src: [
    { path: "../fonts/manrope-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/manrope-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/manrope-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/manrope-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/manrope-800.woff2", weight: "800", style: "normal" },
  ],
  display: "swap",
  adjustFontFallback: "Arial",
  preload: true,
});

const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/playfair-display-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
  preload: true,
});

// Set inline instead of through the next/font "variable" classes. Those class names
// are hashed from CSS that includes Vercel's deployment id, and a restored build
// cache can leave the HTML and the stylesheet with different hashes, which drops
// every page to Times New Roman.
const fontVariables = {
  "--font-sans": manrope.style.fontFamily,
  "--font-heading": playfair.style.fontFamily,
} as React.CSSProperties;

const defaultSocial = socialImage("homepage", "Telehealth with a happy companion");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: {
    index: process.env.ALLOW_INDEXING === "true",
    follow: process.env.ALLOW_INDEXING === "true",
  },
  title: "ESA Evaluations by Licensed Therapists - My ESA Therapist",
  description:
    "Connect with state licensed mental health professionals for legitimate ESA Letter evaluations conducted through secure telehealth.",
  authors: [{ name: "My ESA Therapist" }],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/manifest-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/manifest-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon-180.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "ESA Evaluations by Licensed Therapists - My ESA Therapist",
    description:
      "Connect with state licensed mental health professionals for legitimate ESA Letter evaluations conducted through secure telehealth.",
    url: "https://myesatherapist.com/",
    siteName: "My ESA Therapist",
    locale: "en_US",
    type: "website",
    images: defaultSocial.openGraph,
  },
  twitter: {
    card: "summary_large_image",
    site: "@MyESATherapist",
    creator: "@MyESATherapist",
    images: defaultSocial.twitter,
  },
  verification: {
    google: "hZEn7s77TUksTd08P_-V4gKQzGdXE0dkQeF4-B7vzuY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      style={fontVariables}
      className={cn(
        "h-full antialiased",
        "font-sans"
      )}
    >
      <head>
        <script
          id="desktop-scaler"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var w=window.innerWidth;if(w<1024||w>=1440)return;var s=document.createElement('style');s.id='desktop-scaler-css';var r=(document.documentElement.clientWidth||w)/1440;s.textContent='html{overflow-y:scroll;overflow-x:hidden}body{zoom:'+r+';width:1440px!important;min-width:1440px;overflow-x:hidden}';document.head.appendChild(s);}catch(e){}})();`,
          }}
        />
        <script id="promo-banner-state" dangerouslySetInnerHTML={{ __html: promoBannerScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background text-foreground antialiased selection:bg-accent/35 selection:text-current"
      >
        <Script
          id="chunk-reload"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){
  var key = 'met-chunk-reload';
  function isChunkError(message) {
    return message.indexOf('ChunkLoadError') !== -1 || message.indexOf('Loading chunk') !== -1 || message.indexOf('Failed to fetch dynamically imported module') !== -1;
  }
  function reloadOnce() {
    try {
      if (sessionStorage.getItem(key) === '1') return;
      sessionStorage.setItem(key, '1');
    } catch (e) {}
    window.location.reload();
  }
  window.addEventListener('error', function(event) {
    var message = String((event && (event.message || (event.error && event.error.message))) || '');
    if (!isChunkError(message)) return;
    event.preventDefault();
    reloadOnce();
  }, true);
  window.addEventListener('unhandledrejection', function(event) {
    var reason = event && event.reason;
    var message = reason ? String(reason.message || reason) : '';
    if (!isChunkError(message)) return;
    event.preventDefault();
    reloadOnce();
  });
})();`,
          }}
        />
        <SiteAnalytics />
        <Script
          id="tawk-logger-filter"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){
  if (typeof window === 'undefined') return;
  window.Tawk_API = window.Tawk_API || {};
  window.Tawk_LoadStart = new Date();
  window.Tawk_API.onLoad = function () {
    if (window.Tawk_API.hideWidget) window.Tawk_API.hideWidget();
  };
  var origError = console.error;
  var origWarn = console.warn;
  if (!origError || origError.__tawkFiltered) return;
  var isTawk = function(first) {
    if (typeof first !== 'string') first = String(first || '');
    return first.indexOf('[Tawk/Logger]') !== -1 || first.indexOf('Tawk/Logger') !== -1 || first.indexOf('tawk') !== -1;
  };
  var filteredError = function() {
    if (isTawk(arguments[0])) return;
    origError.apply(console, arguments);
  };
  filteredError.__tawkFiltered = true;
  console.error = filteredError;
  var filteredWarn = function() {
    if (isTawk(arguments[0])) return;
    origWarn.apply(console, arguments);
  };
  console.warn = filteredWarn;
  window.addEventListener('error', function(e) {
    if (e && ((e.message && (e.message.indexOf('tawk') !== -1 || e.message.indexOf('Tawk') !== -1)) || (e.filename && e.filename.indexOf('tawk') !== -1))) {
      e.stopImmediatePropagation();
    }
  }, true);
  window.addEventListener('unhandledrejection', function(e) {
    if (e && e.reason) {
      var str = String(e.reason.message || e.reason || '');
      if (str.indexOf('tawk') !== -1 || str.indexOf('Tawk') !== -1) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    }
  }, true);
})();`,
          }}
        />
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){
function loadGtm(){
  if (w.__gtmLoaded) return;
  w.__gtmLoaded = true;
  w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
  var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
  j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
  f.parentNode.insertBefore(j,f);
}
function loadLiveChat(openAfter){
  if (openAfter) w.__esaOpenChat = true;
  if (w.__esaLiveChat) {
    if (w.__esaOpenChat && w.OngocareLiveChat) w.OngocareLiveChat.open();
    return;
  }
  w.__esaLiveChat = true;
  var lc=d.createElement(s);
  lc.async=true;
  lc.src='https://ongoweightloss.com/widget/livechat.js';
  lc.setAttribute('data-org','esa');
  lc.setAttribute('data-brand','My ESA Therapist');
  lc.setAttribute('data-launcher','hidden');
  lc.setAttribute('data-open-selector','.met-live-chat');
  lc.onload=function(){ if (w.__esaOpenChat && w.OngocareLiveChat) w.OngocareLiveChat.open(); };
  (d.body||d.head).appendChild(lc);
}
function whenIdle(fn, fallbackMs){
  if (w.requestIdleCallback) w.requestIdleCallback(function(){ fn(); }, {timeout: fallbackMs});
  else w.setTimeout(fn, fallbackMs);
}
// Load them only while the page is idle, after the first interactions can paint.
w.setTimeout(function(){ whenIdle(loadGtm, 2000); }, 4000);
w.setTimeout(function(){ whenIdle(function(){ loadLiveChat(false); }, 2000); }, 5500);
d.addEventListener('click', function(event){
  var fromChat=event.target&&event.target.closest&&event.target.closest('.met-live-chat');
  if (!fromChat) return;
  w.setTimeout(function(){ loadLiveChat(true); }, 0);
});
})(window,document,'script','dataLayer','GTM-MRLDDQG');`,
          }}
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MRLDDQG"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <DeferredChrome />
        <PromoBanner />
        {children}
        <GlobalModals />
        <LiveChat />
      </body>
    </html>
  );
}

