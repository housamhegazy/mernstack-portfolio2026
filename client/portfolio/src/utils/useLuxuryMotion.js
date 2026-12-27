import { useEffect } from "react";

/**
 * Respectable, JS-driven motion.
 * Everything is interpolated with requestAnimationFrame instead of CSS
 * animations/transitions, so it still moves on phones with
 * "remove animations" / prefers-reduced-motion enabled (Housam's phone),
 * while staying slow, short and gentle.
 */
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

function tween({ duration = 800, delay = 0, onUpdate, onDone }) {
  let raf;
  const start = performance.now() + delay;
  const frame = (now) => {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    if (now >= start) onUpdate(easeOut(t));
    if (t < 1) raf = requestAnimationFrame(frame);
    else onDone?.();
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

/** Fade-up reveal for [data-reveal] elements inside `ref`, staggered by data-delay. */
export function useReveal(ref, deps = []) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = [...root.querySelectorAll("[data-reveal]:not([data-revealed])")];
    if (!els.length) return;
    const cancels = [];
    els.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(26px)";
      el.style.willChange = "opacity, transform";
    });
    const show = (el) => {
      if (el.dataset.revealed) return;
      el.dataset.revealed = "1";
      cancels.push(
        tween({
          duration: 850,
          delay: Number(el.dataset.delay || 0),
          onUpdate: (p) => {
            el.style.opacity = String(p);
            el.style.transform = `translateY(${26 * (1 - p)}px)`;
          },
          onDone: () => { el.style.transform = ""; el.style.willChange = ""; },
        })
      );
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }),
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );
    els.forEach((el) => io.observe(el));
    // Safety: never leave content hidden if IO misbehaves.
    const fallback = setTimeout(() => els.forEach(show), 1600);
    return () => { io.disconnect(); clearTimeout(fallback); cancels.forEach((c) => c()); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Slow ambient drift for hero glow orbs + rotating gold ring angle. */
export function useAmbient(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const orbs = [...root.querySelectorAll("[data-orb]")];
    const ring = root.querySelector("[data-ring]");
    let raf;
    const frame = (now) => {
      if (!document.hidden) {
        const t = now / 1000;
        orbs.forEach((orb, i) => {
          const x = Math.sin(t * 0.22 + i * 2.1) * 26;
          const y = Math.cos(t * 0.17 + i * 1.7) * 20;
          orb.style.transform = `translate(${x}px, ${y}px)`;
        });
        if (ring) ring.style.setProperty("--ring-angle", `${(t * 14) % 360}deg`);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [ref]);
}

/** Animated number counters [data-count] when they enter the viewport. */
export function useCounters(ref, deps = []) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = [...root.querySelectorAll("[data-count]:not([data-counted])")];
    if (!els.length) return;
    const cancels = [];
    const run = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      const target = Number(el.dataset.count || 0);
      cancels.push(tween({
        duration: 1200,
        onUpdate: (p) => { el.textContent = String(Math.round(target * p)); },
      }));
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }),
      { threshold: 0.4 }
    );
    els.forEach((el) => io.observe(el));
    const fallback = setTimeout(() => els.forEach(run), 2000);
    return () => { io.disconnect(); clearTimeout(fallback); cancels.forEach((c) => c()); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Subtle pointer tilt for bento cards (fine pointers only). */
export function tiltHandlers() {
  return {
    onPointerMove: (e) => {
      if (e.pointerType !== "mouse") return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-4px)`;
    },
    onPointerLeave: (e) => { e.currentTarget.style.transform = ""; },
  };
}
