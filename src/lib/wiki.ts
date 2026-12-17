import { useEffect, useRef, useState } from "react";

const cache = new Map<string, string | null>();

/** Loads a lead photo from Wikipedia (REST summary API). Returns undefined while loading, null if none. */
export function useWikiImage(title: string, width = 500, enabled = true) {
  const key = `${title}|${width}`;
  const [src, setSrc] = useState<string | null | undefined>(cache.get(key));
  useEffect(() => {
    if (!enabled) return;
    if (cache.has(key)) { setSrc(cache.get(key)); return; }
    try { const s = sessionStorage.getItem("wk:" + key); if (s !== null) { const v = s || null; cache.set(key, v); setSrc(v); return; } } catch { /* ignore */ }
    let off = false;
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        let u: string | null = j?.thumbnail?.source ?? j?.originalimage?.source ?? null;
        if (u) u = u.replace(/\/\d+px-/, `/${width}px-`);
        cache.set(key, u);
        try { sessionStorage.setItem("wk:" + key, u ?? ""); } catch { /* ignore */ }
        if (!off) setSrc(u);
      })
      .catch(() => { if (!off) setSrc(null); });
    return () => { off = true; };
  }, [key, title, width, enabled]);
  return src;
}

/** True once the element has scrolled near the viewport (used to lazy-load photos). */
export function useInView<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setSeen(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen] as const;
}
