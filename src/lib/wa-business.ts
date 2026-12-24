/**
 * The company number lives in the WhatsApp Business app, and staff phones also have normal WhatsApp. On Android a link can
 * name the app, so CRM chats open in WhatsApp Business. If it is not installed, the ordinary wa.me link opens instead.
 * iPhone and computers have no confirmed way to choose the app from a web page, so they keep the wa.me link.
 */
export const isWaLink = (href: string) => href.startsWith("https://wa.me/");
export function businessHref(href: string, userAgent: string): string {
  if (!isWaLink(href) || !/android/i.test(userAgent)) return href;
  const u = new URL(href), text = u.searchParams.get("text");
  return `intent://send?phone=${u.pathname.replace(/\D/g, "")}${text ? `&text=${encodeURIComponent(text)}` : ""}#Intent;scheme=whatsapp;package=com.whatsapp.w4b;S.browser_fallback_url=${encodeURIComponent(href)};end`;
}
/** Call inside a click. Android switches app and leaves the CRM page open; elsewhere the chat opens in a new tab. */
export function openChat(href: string) {
  const to = businessHref(href, navigator.userAgent);
  if (to !== href) window.location.href = to; else window.open(href, "_blank", "noopener,noreferrer");
}
/** Only pages inside /admin are allowed after sign-in, so a crafted link cannot send staff to another site. */
export const safeNext = (v: unknown): string | null =>
  typeof v === "string" && v.length < 300 && /^\/admin\/(?!login)[\w\-/]*(\?[\w\-=&%.]*)?$/.test(v) && !v.includes("//") ? v : null;
