import React, { useEffect, useRef } from "react";
import "../pages/home/home.css";

// Instant skeleton matching the mockup layout: split hero, stats bar,
// stacked project cards. Shown while userData loads (Render cold start).
const Bar = ({ w = "100%", h = 16, style }) => (
  <div className="skel-bar" style={{ width: w, height: h, ...style }} />
);

const HomeSkeleton = () => {
  const ref = useRef(null);
  // JS-driven shimmer (rAF) so it moves on remove-animations phones too.
  useEffect(() => {
    let raf;
    const frame = (now) => {
      const pos = `${200 - ((now / 14) % 200)}% 0`;
      ref.current?.querySelectorAll(".skel-bar,.skel-card")
        .forEach((el) => { el.style.backgroundPosition = pos; });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div ref={ref} className="lux-page min-vh-100" aria-busy="true" aria-label="Loading portfolio">
      <section className="hero-section">
        <div className="mock-container">
          <div className="hero-grid">
            <div>
              <Bar w="92%" h={46} style={{ marginBottom: 12 }} />
              <Bar w="76%" h={46} style={{ marginBottom: 12 }} />
              <Bar w="98%" h={46} style={{ marginBottom: 22 }} />
              <Bar w="88%" style={{ marginBottom: 10 }} />
              <Bar w="70%" style={{ marginBottom: 28 }} />
              <Bar w="78%" h={48} style={{ borderRadius: 999, marginBottom: 14 }} />
              <Bar w="68%" h={48} style={{ borderRadius: 999 }} />
            </div>
            <div className="skel-card" style={{ aspectRatio: "4 / 5.1", borderRadius: 26 }} />
          </div>
          <div className="skel-card" style={{ height: 104, borderRadius: 20, marginTop: 44 }} />
        </div>
      </section>
      <section className="mock-section">
        <div className="mock-container">
          <Bar w={240} h={38} style={{ marginBottom: 26 }} />
          <div className="project-stack">
            <div className="skel-card" style={{ height: 340, borderRadius: 24 }} />
            <div className="skel-card" style={{ height: 340, borderRadius: 24 }} />
          </div>
        </div>
      </section>
      <style>{`
        .skel-bar,.skel-card{
          background:linear-gradient(100deg,#0a1836 40%,#12305e 50%,#0a1836 60%);
          background-size:200% 100%;
          border-radius:14px;
        }
      `}</style>
    </div>
  );
};

export default HomeSkeleton;
