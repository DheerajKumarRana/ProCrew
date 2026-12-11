"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const DESKTOP = "(min-width: 1024px)";
// How far a section may overflow the screen (into its own padding) and still
// settle centred as one stop.
const PADDING_SLACK = 40;
// A wheel event starts a new step when the wheel was idle this long (a new
// gesture), or, while the wheel keeps turning, once the previous glide has
// finished and settled for COOLDOWN with a real push (>= MIN_PUSH px). That
// swallows the fading tail of a fast flick or trackpad inertia, so a flick
// moves exactly one section, yet steady scrolling keeps stepping.
const GESTURE_GAP = 180;
const COOLDOWN = 350;
const MIN_PUSH = 40;
const STEP = { duration: 0.8, easing: (t: number) => 1 - Math.pow(1 - t, 3) };

/**
 * Eased page scrolling for the public site. On desktop, every scroll gesture
 * (wheel, trackpad or arrow / Page keys / Space) glides exactly one stop:
 * sections that fit settle in the centre of the screen, taller ones get a
 * stop at each end so nothing is skipped. Phones and tablets keep free,
 * smoothed scrolling. Off for reduced motion. Pass `snap={false}` for pages
 * that read top to bottom (e.g. pricing): smoothed, free scrolling everywhere.
 */
export function SmoothScroll({ snap = true }: { snap?: boolean }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const desktop = window.matchMedia(snap ? DESKTOP : "not all");

    let animating = false;
    let animEnd = 0;
    let lastWheel = 0;
    // A new gesture made during a glide is remembered and runs right after it,
    // so scrolling notch-pause-notch never loses a step (only one is queued).
    let queued: 1 | -1 | 0 = 0;
    let failsafe: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      clearTimeout(failsafe);
      if (!animating) return;
      animating = false;
      animEnd = performance.now();
      if (queued) {
        const dir = queued;
        queued = 0;
        step(dir);
      }
    };

    // Scroll positions to stop at, measured fresh on every step so late image
    // loads, resizes and opened FAQs never leave them stale.
    const stops = () => {
      const vh = window.innerHeight;
      const y = window.scrollY;
      const out = [0];
      for (const s of document.querySelectorAll<HTMLElement>("main > section")) {
        const top = s.getBoundingClientRect().top + y;
        const h = s.offsetHeight;
        if (h <= vh + PADDING_SLACK) out.push(top + h / 2 - vh / 2);
        else out.push(top, top + h - vh);
      }
      const footer = document.querySelector<HTMLElement>("main > footer");
      if (footer) out.push(footer.getBoundingClientRect().top + y + footer.offsetHeight - vh);
      const max = document.documentElement.scrollHeight - vh;
      return out.map((v) => Math.round(Math.min(max, Math.max(0, v)))).sort((a, b) => a - b);
    };

    const step = (dir: 1 | -1) => {
      if (animating) return;
      const current = lenis.scroll;
      const list = stops();
      const target = dir > 0 ? list.find((v) => v > current + 4) : [...list].reverse().find((v) => v < current - 4);
      if (target === undefined) return;
      animating = true;
      // Lenis can end a glide without calling onComplete (e.g. a resize resets
      // it), so never rely on it alone: release the lock after the glide time.
      clearTimeout(failsafe);
      failsafe = setTimeout(finish, STEP.duration * 1000 + 150);
      lenis.scrollTo(target, { ...STEP, lock: true, force: true, onComplete: finish });
    };

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      autoRaf: true,
      // In-page links glide too. Lenis honours each section's CSS
      // scroll-margin: phones keep room for the fixed header (scroll-mt-20),
      // desktop sections fill the screen and land on their stop.
      anchors: { duration: 1 },
      // Desktop wheel/trackpad: take over and step one stop per gesture.
      virtualScroll: ({ deltaX, deltaY, event }) => {
        if (!desktop.matches || event.type !== "wheel" || event.ctrlKey) return true;
        const target = event.target as Element | null;
        if (target?.closest?.("[data-lenis-prevent]")) return true;
        // Sideways swipes over a horizontal row (e.g. the work gallery) scroll that row natively.
        if (Math.abs(deltaX) > Math.abs(deltaY) && target?.closest?.("[data-lenis-prevent-horizontal]")) return true;
        event.preventDefault();
        const now = performance.now();
        const push = Math.abs(deltaY);
        const fresh = now - lastWheel > GESTURE_GAP;
        lastWheel = now;
        if (push < 2) return false;
        const dir = deltaY > 0 ? 1 : -1;
        if (animating) {
          if (fresh) queued = dir;
          return false;
        }
        if (fresh || (now - animEnd > COOLDOWN && push >= MIN_PUSH)) step(dir);
        return false;
      },
    });

    // Keyboard steps the same way on desktop (but never while typing).
    const onKey = (e: KeyboardEvent) => {
      if (!desktop.matches || e.altKey || e.ctrlKey || e.metaKey) return;
      // A modal (e.g. the work preview) owns the keyboard while it is open.
      if (document.querySelector("dialog[open]")) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, select, [contenteditable=''], [contenteditable='true']")) return;
      const down = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey);
      const up = e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey);
      if (!down && !up) return;
      // Space still presses a focused button, link or FAQ toggle.
      if (e.key === " " && el?.closest("button, a, summary")) return;
      e.preventDefault();
      const dir = down ? 1 : -1;
      if (!animating) step(dir);
      else if (!e.repeat) queued = dir;
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(failsafe);
      window.removeEventListener("keydown", onKey);
      lenis.destroy();
    };
  }, [snap]);
  return null;
}
