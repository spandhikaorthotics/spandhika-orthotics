/**
 * Tiny helpers for "Back" buttons that behave like the browser's back button.
 *
 * NavigationTracker (in the root layout) marks the tab as having in-site
 * history as soon as the visitor moves from one page of the site to another.
 * BackLink then uses the real history (router.back()) when that flag is set,
 * so the visitor returns to the exact page and scroll position they left;
 * otherwise (they arrived straight from Google, a shared link, etc.) it falls
 * back to a normal link.
 */

const FLAG = "so:in-site-nav";

export function markInSiteNavigation() {
  try {
    window.sessionStorage.setItem(FLAG, "1");
  } catch {
    /* storage blocked: fall back to the referrer check below */
  }
}

export function canGoBackInSite(): boolean {
  if (typeof window === "undefined" || window.history.length < 2) return false;
  try {
    if (window.sessionStorage.getItem(FLAG) === "1") return true;
  } catch {
    /* ignore */
  }
  try {
    return !!document.referrer && new URL(document.referrer).origin === window.location.origin;
  } catch {
    return false;
  }
}
