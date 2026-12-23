/** Current sale. To end it, remove <PromoBanner /> from app/layout.tsx. */
export const PROMO = { text: "Christmas Sale!", offer: "10% OFF", code: "XMAS10" };
export const CLOSED_KEY = `met-promo-closed-${PROMO.code}`;

/** Runs before first paint so a closed banner never flashes or shifts the page. */
export const promoBannerScript = `try{if(localStorage.getItem('${CLOSED_KEY}'))document.documentElement.setAttribute('data-promo-closed','')}catch(e){}`;
