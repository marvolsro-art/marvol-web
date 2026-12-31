/**
 * Reliable cross-browser smooth scroll to a section ID with exact fixed-header offset.
 * Works on mobile Safari/Chrome even right after closing a body-scroll-locked drawer.
 */
export function scrollToHashElement(
  hashOrId: string,
  behavior: ScrollBehavior = 'smooth'
): boolean {
  if (typeof window === 'undefined') return false;
  const id = hashOrId.replace(/^#/, '').trim();
  if (!id) return false;

  const target = document.getElementById(id);
  if (!target) return false;

  // Ensure body scroll lock is released before scrolling
  if (document.body.style.overflow === 'hidden') {
    document.body.style.overflow = '';
  }

  const header = document.querySelector('header[data-ui="header"]') as HTMLElement | null;
  const headerHeight = header ? header.getBoundingClientRect().height : 132;
  const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

  window.scrollTo({
    top: Math.max(0, Math.round(targetTop)),
    behavior,
  });

  return true;
}
