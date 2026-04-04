"use client";
import { useEffect, useRef } from "react";

const APP_COLORS = [
  "#e0353522", "#3578e022", "#35c07a22", "#e0b03522",
  "#9b59b622", "#e0353522", "#35c07a22", "#3578e022",
  "#e0b03522", "#9b59b622", "#e0353522", "#3578e022",
];

export default function HomeSection() {
  const morphRef = useRef(null);
  const islandInnerRef = useRef(null);
  const iLabelRef = useRef(null);
  const phoneInnerRef = useRef(null);
  const heroTitleRef = useRef(null);
  const heroSubRef = useRef(null);
  const scrollCueRef = useRef(null);

  useEffect(() => {
    function lerp(a, b, t) { return a + (b - a) * t; }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function ease(t) { return t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t+2, 2)/2; }
    function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

    // Match exactly where the Navbar island sits: top=24px (1.5rem), left=(vw-islandW)/2
    // Island default: 280px wide, 62px tall
    const ISLAND_W = 280, ISLAND_H = 62, ISLAND_TOP = 24;
    const SCROLL_END = window.innerHeight * 2.5;

    function update() {
      const raw = clamp(window.scrollY / SCROLL_END, 0, 1);
      const morphT = clamp(raw / 0.7, 0, 1);
      const em = ease(morphT);

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const PW = Math.min(220, vw * 0.55);
      const PH = Math.min(440, vh * 0.72);
      const PT = (vh - PH) / 2;
      const PL = (vw - PW) / 2;

      // Island starts at exact navbar position
      const IL = (vw - ISLAND_W) / 2;

      const w  = lerp(ISLAND_W, PW, em);
      const h  = lerp(ISLAND_H, PH, em);
      const t  = lerp(ISLAND_TOP, PT, em);
      const l  = lerp(IL, PL, em);
      const br = lerp(999, 36, em);

      if (morphRef.current) {
        morphRef.current.style.width        = w  + "px";
        morphRef.current.style.height       = h  + "px";
        morphRef.current.style.top          = t  + "px";
        morphRef.current.style.left         = l  + "px";
        morphRef.current.style.borderRadius = br + "px";
        // Hide the real navbar island once this morph element is in place
        morphRef.current.style.opacity      = "1";
      }

      // Fade the real Navbar out as morph takes over
      const navbar = document.querySelector(".navbar");
      if (navbar) navbar.style.opacity = clamp(1 - morphT * 6, 0, 1);

      if (iLabelRef.current)
        iLabelRef.current.style.opacity = clamp(1 - morphT * 4, 0, 1);
      if (islandInnerRef.current)
        islandInnerRef.current.style.opacity = clamp(1 - morphT * 3, 0, 1);

      const phoneShow = clamp((morphT - 0.3) / 0.7, 0, 1);
      if (phoneInnerRef.current)
        phoneInnerRef.current.style.opacity = easeOut(phoneShow);

      const heroFade = clamp(1 - morphT * 2, 0, 1);
      if (heroTitleRef.current) {
        heroTitleRef.current.style.opacity   = heroFade;
        heroTitleRef.current.style.transform = `translateY(${morphT * -28}px)`;
      }
      if (heroSubRef.current)  heroSubRef.current.style.opacity  = heroFade;
      if (scrollCueRef.current) scrollCueRef.current.style.opacity = clamp(1 - morphT * 4, 0, 1);
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      // Restore navbar on unmount
      const navbar = document.querySelector(".navbar");
      if (navbar) navbar.style.opacity = "1";
    };
  }, []);

  return (
    <>
      <style>{`
        #home {
          position: relative;
          min-height: 400vh;
          background: #050505;
        }
        .home-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
        }
        .home-hero {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
          pointer-events: none;
        }
        .home-hero-title {
          font-family: 'Roboto', monospace;
          font-size: clamp(28px, 5vw, 52px);
          font-weight: 500;
          color: #fff;
          letter-spacing: 0.04em;
          text-align: center;
        }
        .home-hero-sub {
          font-family: 'Roboto', monospace;
          font-size: 11px;
          color: rgba(255,255,255,0.3);
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }
        .home-scroll-cue {
          position: absolute;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Roboto', monospace;
          font-size: 9px;
          color: rgba(255,255,255,0.2);
          letter-spacing: 0.2em;
          text-transform: uppercase;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          pointer-events: none;
        }
        .home-scroll-arr {
          width: 12px; height: 12px;
          border-right: 1.5px solid rgba(255,255,255,0.18);
          border-bottom: 1.5px solid rgba(255,255,255,0.18);
          transform: rotate(45deg);
          animation: homeBob 1.5s infinite;
        }
        @keyframes homeBob {
          0%,100% { transform: rotate(45deg) translateY(0); }
          50%      { transform: rotate(45deg) translateY(4px); }
        }

        /* Morphing pill → phone */
        .home-morph {
          position: fixed;
          background: #0d0d0d;
          border: 1.5px solid rgba(255,255,255,0.1);
          overflow: hidden;
          will-change: width, height, top, left, border-radius;
          z-index: 99;
          pointer-events: none;
        }

        /* Island inner */
        .home-island-inner {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 0 18px;
        }
        .home-i-cam {
          width: 10px; height: 10px;
          border-radius: 50%;
          background: #1a1a1a;
          border: 1px solid rgba(255,255,255,0.08);
          position: relative;
          flex-shrink: 0;
        }
        .home-i-cam::after {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #e03535;
        }
        .home-i-label {
          font-family: 'Roboto', monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.45);
          white-space: nowrap;
        }
        .home-i-mic {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #1a1a1a;
          flex-shrink: 0;
        }

        /* Phone inner */
        .home-phone-inner {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          opacity: 0;
        }
        .home-phone-notch {
          position: absolute;
          top: 12px; left: 50%;
          transform: translateX(-50%);
          width: 72px; height: 22px;
          background: #0d0d0d;
          border-radius: 0 0 14px 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          z-index: 5;
        }
        .home-pn-cam {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #1a1a1a;
          position: relative;
        }
        .home-pn-cam::after {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 3px; height: 3px;
          border-radius: 50%;
          background: #e03535;
        }
        .home-pn-mic {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #1a1a1a;
        }
        .home-phone-status {
          height: 44px;
          display: flex;
          align-items: flex-end;
          padding: 0 20px 6px;
          justify-content: space-between;
        }
        .home-phone-time {
          font-family: 'Roboto', monospace;
          font-size: 11px;
          color: rgba(255,255,255,0.6);
          letter-spacing: 0.05em;
        }
        .home-phone-icons {
          display: flex;
          gap: 4px;
          align-items: center;
        }
        .home-phone-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: rgba(255,255,255,0.4);
        }
        .home-phone-bar {
          width: 14px; height: 5px;
          border-radius: 1px;
          background: rgba(255,255,255,0.35);
        }
        .home-phone-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
          padding: 10px 14px;
          margin-top: 8px;
        }
        .home-app {
          aspect-ratio: 1;
          border-radius: 10px;
        }
        .home-phone-dock {
          position: absolute;
          bottom: 20px; left: 14px; right: 14px;
          height: 54px;
          border-radius: 16px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.06);
          display: flex;
          align-items: center;
          justify-content: space-around;
          padding: 0 12px;
        }
        .home-phone-home-bar {
          position: absolute;
          bottom: 8px; left: 50%;
          transform: translateX(-50%);
          width: 60px; height: 3px;
          border-radius: 2px;
          background: rgba(255,255,255,0.2);
        }
        .home-dock-app {
          width: 34px; height: 34px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .home-dock-app svg { width: 15px; height: 15px; }
      `}</style>

      <section id="home">
        <div className="home-sticky">
          {/* Hero text */}
          <div className="home-hero">
            <div className="home-hero-title" ref={heroTitleRef}>My Portfolio</div>
            <div className="home-hero-sub" ref={heroSubRef}>scroll to explore</div>
          </div>

          {/* Morphing island → phone (fixed, overlays the real navbar island) */}
          <div className="home-morph" ref={morphRef}>
            {/* Island face */}
            <div className="home-island-inner" ref={islandInnerRef}>
              <div className="home-i-cam" />
              <span className="home-i-label" ref={iLabelRef}>My portfolio</span>
              <div className="home-i-mic" />
            </div>

            {/* Phone face */}
            <div className="home-phone-inner" ref={phoneInnerRef}>
              <div className="home-phone-notch">
                <div className="home-pn-cam" />
                <div className="home-pn-mic" />
              </div>
              <div className="home-phone-status">
                <span className="home-phone-time">9:41</span>
                <div className="home-phone-icons">
                  <div className="home-phone-dot" />
                  <div className="home-phone-dot" />
                  <div className="home-phone-dot" />
                  <div className="home-phone-bar" />
                </div>
              </div>
              <div className="home-phone-grid">
                {APP_COLORS.map((color, i) => (
                  <div key={i} className="home-app" style={{ background: color }} />
                ))}
              </div>
              <div className="home-phone-dock">
                <div className="home-dock-app" style={{ background: "#e0353522" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#e03535" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
                  </svg>
                </div>
                <div className="home-dock-app" style={{ background: "#35c07a22" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#35c07a" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div className="home-dock-app" style={{ background: "#3578e022" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#3578e0" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="2" y1="12" x2="22" y2="12"/>
                    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
                  </svg>
                </div>
                <div className="home-dock-app" style={{ background: "#e0b03522" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#e0b035" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
              </div>
              <div className="home-phone-home-bar" />
            </div>
          </div>

          <div className="home-scroll-cue" ref={scrollCueRef}>
            <div className="home-scroll-arr" />
            scroll
          </div>
        </div>
      </section>
    </>
  );
}