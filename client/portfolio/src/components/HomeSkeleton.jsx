import React, { useEffect, useRef } from "react";
import "../pages/home/home.css";

// Instant skeleton matching hero / skills / bento-projects layout.
// Shown immediately while userData loads (Render cold start), so the
// page paints in <1s instead of blocking on a full-screen loader.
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
      ref.current?.querySelectorAll(".skel-bar,.skel-card,.skel-circle")
        .forEach((el) => { el.style.backgroundPosition = pos; });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
  <div ref={ref} className="lux-page min-vh-100" aria-busy="true" aria-label="Loading portfolio">
    <section className="hero-section d-flex align-items-center">
      <div className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-5 text-center order-1 order-lg-2">
            <div className="skel-circle mx-auto" />
          </div>
          <div className="col-lg-7 order-2 order-lg-1">
            <Bar w="70%" h={52} style={{ marginBottom: 20 }} />
            <div className="d-flex gap-2 mb-4"><Bar w={180} h={34} /><Bar w={150} h={34} /></div>
            <Bar w="95%" style={{ marginBottom: 10 }} />
            <Bar w="85%" style={{ marginBottom: 10 }} />
            <Bar w="60%" style={{ marginBottom: 32 }} />
            <div className="d-flex gap-3"><Bar w={190} h={52} /><Bar w={190} h={52} /></div>
          </div>
        </div>
      </div>
    </section>

    <section className="py-100 bg-dark-soft">
      <div className="container">
        <Bar w={280} h={40} style={{ margin: "0 auto 48px" }} />
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div className="col" key={i}><div className="skel-card" style={{ height: 130 }} /></div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-100">
      <div className="container">
        <Bar w={320} h={40} style={{ margin: "0 auto 48px" }} />
        <div className="bento-grid">
          <div className="skel-card bento-item bento-featured" />
          <div className="skel-card bento-item" />
          <div className="skel-card bento-item" />
          <div className="skel-card bento-item bento-wide" />
        </div>
      </div>
    </section>

    <style>{`
      .skel-bar,.skel-card,.skel-circle{
        background:linear-gradient(100deg,#0a1836 40%,#12305e 50%,#0a1836 60%);
        background-size:200% 100%;
        border-radius:14px;
      }
      .skel-circle{width:clamp(250px,40vw,400px);height:clamp(250px,40vw,400px);border-radius:50%}
      .skel-card{min-height:220px}
      @media (prefers-reduced-motion: reduce){
        .skel-bar,.skel-card,.skel-circle{animation:none}
      }
    `}</style>
  </div>
  );
};

export default HomeSkeleton;
