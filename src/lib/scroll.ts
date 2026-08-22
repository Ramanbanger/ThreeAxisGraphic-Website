/* One scroll loop for the whole page.

   Every scroll-driven effect on the site — the scrubbed clips, the
   parallax on the full-bleed stages, the pinned horizontal gallery —
   registers a callback here instead of adding its own listener and
   its own rAF. Four components with four loops means four layout
   reads per frame and four chances to get the throttling wrong.

   The throttle deliberately cancels and reschedules rather than
   guarding on a boolean. A scroll that lands while the tab is in the
   background schedules a frame the browser is under no obligation to
   run; an "already queued" flag would then swallow every scroll after
   it for the rest of the session, and the page would quietly stop
   responding until reload. Cancelling cannot wedge. */

type Update = () => void;

const updates = new Set<Update>();
let raf = 0;
let bound = false;

function tick() {
  raf = 0;
  for (const fn of updates) fn();
}

function schedule() {
  if (raf) cancelAnimationFrame(raf);
  raf = requestAnimationFrame(tick);
}

/* Width-only, because a height change on a phone is the URL bar
   sliding away — which happens continuously while scrolling, and
   re-measuring on it makes everything jump. */
let lastWidth = 0;
const resizes = new Set<Update>();

function bind() {
  if (bound) return;
  bound = true;
  lastWidth = innerWidth;

  addEventListener("scroll", schedule, { passive: true });

  addEventListener(
    "resize",
    () => {
      if (innerWidth !== lastWidth) {
        lastWidth = innerWidth;
        for (const fn of resizes) fn();
      }
      schedule();
    },
    { passive: true },
  );

  /* Returning to the tab, or coming out of the bfcache, with a frame
     still owed from before the interruption. */
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) schedule();
  });
  addEventListener("pageshow", schedule);
}

/** Run `fn` on every scroll frame. Returns an unsubscribe. */
export function onScroll(fn: Update): () => void {
  updates.add(fn);
  bind();
  schedule();
  return () => updates.delete(fn);
}

/** Run `fn` when the viewport *width* changes. */
export function onResize(fn: Update): () => void {
  resizes.add(fn);
  bind();
  return () => resizes.delete(fn);
}

/** Ask for a frame — after a layout change of your own, say. */
export const refresh = schedule;

export const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/**
 * How far an element has travelled through the viewport.
 * 0 when its top sits on the bottom edge, 1 when its bottom has
 * passed the top edge.
 */
export function travel(el: Element): number {
  const r = el.getBoundingClientRect();
  const vh = innerHeight || document.documentElement.clientHeight;
  return clamp01((vh - r.top) / (vh + r.height));
}

/**
 * Progress through a pinned section: 0 while its top is still below
 * the viewport top, 1 once it has been scrolled by its own height
 * minus one screen. This is the number a sticky child animates on.
 */
export function pinned(el: Element): number {
  const r = el.getBoundingClientRect();
  const vh = innerHeight || document.documentElement.clientHeight;
  const distance = r.height - vh;
  if (distance <= 0) return 0;
  return clamp01(-r.top / distance);
}

export const prefersReducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Data Saver is a direct request not to pull decorative media. */
export const saveData = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData === true;
