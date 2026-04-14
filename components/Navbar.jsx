"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const NAV_ITEMS = ["Home", "Skills", "Projects", "Experience", "Education", "Certificates"];
const ACCENT = "#e03535";
const ACCENT_GLOW = "rgba(224,53,53,";

export default function Navbar() {
  const [width, setWidth] = useState(280);
  const [height, setHeight] = useState(62);
  const [isMobile, setIsMobile] = useState(false);
  const [navIndex, setNavIndex] = useState(0);
  const [animDir, setAnimDir] = useState(null);
  const [isSnapping, setIsSnapping] = useState(false);

  const isDragging = useRef(false);
  const dragAxis = useRef(null);
  const dragSide = useRef(null);
  const startX = useRef(0);
  const startY = useRef(0);
  const startWidth = useRef(280);
  const startHeight = useRef(62);
  const didDrag = useRef(false);

  const MIN_WIDTH = 280;
  const MAX_HEIGHT = 200;
  const MIN_HEIGHT = 62;
  const isExpanded = height > MIN_HEIGHT + 10;

  const MAX_WIDTH = useMemo(
    () => (isMobile ? Math.min(window.innerWidth - 48, 320) : 520),
    [isMobile]
  );

  // Reset size when crossing mobile/desktop breakpoint to prevent ghost island
  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile((prev) => {
        if (prev !== mobile) {
          setWidth(280);
          setHeight(62);
          setIsSnapping(true);
          setTimeout(() => setIsSnapping(false), 500);
        }
        return mobile;
      });
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const onMouseDown = useCallback(
    (e, side) => {
      e.preventDefault();
      e.stopPropagation();
      isDragging.current = true;
      dragSide.current = side;
      dragAxis.current = side === "bottom" ? "y" : "x";
      startX.current = e.clientX;
      startY.current = e.clientY;
      startWidth.current = width;
      startHeight.current = height;
      didDrag.current = false;

      const onMouseMove = (ev) => {
        if (!isDragging.current) return;
        if (dragAxis.current === "x") {
          const delta = ev.clientX - startX.current;
          if (Math.abs(delta) > 2) didDrag.current = true;
          const stretch = dragSide.current === "right" ? delta : -delta;
          setWidth(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, startWidth.current + stretch * 2)));
        } else {
          const delta = ev.clientY - startY.current;
          if (Math.abs(delta) > 2) didDrag.current = true;
          setHeight(Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, startHeight.current + delta)));
        }
      };

      const onMouseUp = () => {
        isDragging.current = false;
        if (dragAxis.current === "y") {
          setIsSnapping(true);
          setTimeout(() => setIsSnapping(false), 500);
        }
        setTimeout(() => { didDrag.current = false; }, 0);
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
      };

      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    },
    [MAX_WIDTH, width, height]
  );

  const onTouchStart = useCallback(
    (e, side) => {
      e.stopPropagation();
      isDragging.current = true;
      dragSide.current = side;
      dragAxis.current = side === "bottom" ? "y" : "x";
      startX.current = e.touches[0].clientX;
      startY.current = e.touches[0].clientY;
      startWidth.current = width;
      startHeight.current = height;
      didDrag.current = false;

      const onTouchMove = (ev) => {
        if (!isDragging.current) return;
        if (dragAxis.current === "x") {
          const delta = ev.touches[0].clientX - startX.current;
          if (Math.abs(delta) > 2) didDrag.current = true;
          const stretch = dragSide.current === "right" ? delta : -delta;
          setWidth(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, startWidth.current + stretch * 2)));
        } else {
          const delta = ev.touches[0].clientY - startY.current;
          if (Math.abs(delta) > 2) didDrag.current = true;
          setHeight(Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, startHeight.current + delta)));
        }
      };

      const onTouchEnd = () => {
        isDragging.current = false;
        if (dragAxis.current === "y") {
          setIsSnapping(true);
          setTimeout(() => setIsSnapping(false), 500);
        }
        setTimeout(() => { didDrag.current = false; }, 0);
        document.removeEventListener("touchmove", onTouchMove);
        document.removeEventListener("touchend", onTouchEnd);
      };

      document.addEventListener("touchmove", onTouchMove);
      document.addEventListener("touchend", onTouchEnd);
    },
    [MAX_WIDTH, width, height]
  );

  const handleIslandClick = () => {
    if (didDrag.current) return;
    setIsSnapping(true);
    setWidth(280);
    setHeight(62);
    setTimeout(() => setIsSnapping(false), 500);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setAnimDir("right");
    setNavIndex((i) => (i - 1 + NAV_ITEMS.length) % NAV_ITEMS.length);
    setTimeout(() => setAnimDir(null), 350);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setAnimDir("left");
    setNavIndex((i) => (i + 1) % NAV_ITEMS.length);
    setTimeout(() => setAnimDir(null), 350);
  };

  const handleNavClick = (e) => {
    e.stopPropagation();
    const section = NAV_ITEMS[navIndex].toLowerCase();
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  };

  const borderRadius =
    height > MIN_HEIGHT
      ? `${Math.max(16, 62 - (height - MIN_HEIGHT) * 0.8)}px`
      : "999px";

  return (
    <>
      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          padding: 1.5rem 3rem;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          pointer-events: none;
        }
        .island-wrapper {
          position: relative;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          pointer-events: all;
        }
        .drag-handle {
          position: absolute;
          top: 0; bottom: 0;
          width: 18px;
          z-index: 10;
          cursor: ew-resize;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .drag-handle.left  { left: -6px; }
        .drag-handle.right { right: -6px; }
        .drag-handle::after {
          content: '';
          width: 2px; height: 14px;
          border-radius: 2px;
          background: transparent;
          transition: background 0.2s;
        }
        .drag-handle:hover::after,
        .drag-handle:active::after { background: rgba(224,53,53,0.5); }
        .drag-handle-bottom {
          position: absolute;
          bottom: -10px;
          left: 20%; right: 20%;
          height: 20px;
          z-index: 10;
          cursor: ns-resize;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .drag-handle-bottom::after {
          content: '';
          width: 40px; height: 3px;
          border-radius: 3px;
          background: rgba(255,255,255,0.12);
          transition: background 0.2s;
        }
        .drag-handle-bottom:hover::after,
        .drag-handle-bottom:active::after { background: rgba(224,53,53,0.6); }
        .dynamic-island {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          background: #0a0a0a;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow:
            0 0 0 1px rgba(0,0,0,0.6),
            0 8px 32px rgba(0,0,0,0.6),
            inset 0 1px 0 rgba(255,255,255,0.06);
          cursor: pointer;
          overflow: hidden;
          transition: box-shadow 0.4s ease;
        }
        .dynamic-island:hover {
          box-shadow:
            0 0 0 1px rgba(0,0,0,0.6),
            0 12px 40px rgba(0,0,0,0.7),
            0 0 24px rgba(224,53,53,0.08),
            inset 0 1px 0 rgba(255,255,255,0.08);
        }
        .island-top {
          display: flex;
          align-items: center;
          flex: 0 0 62px;
          padding: 0 20px 0 24px;
          gap: 0;
        }

        /* ── Camera: larger, ring border, red inner pupil ── */
        .island-camera {
          width: 12px; height: 12px;
          border-radius: 50%;
          background: #111;
          border: 1.5px solid rgba(255,255,255,0.12);
          flex-shrink: 0;
          position: relative;
          transition: box-shadow 0.4s;
        }
        .island-camera::after {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 5px; height: 5px;
          border-radius: 50%;
          background: ${ACCENT};
          box-shadow: 0 0 5px ${ACCENT_GLOW}0.7);
        }
        .dynamic-island:hover .island-camera::after {
          box-shadow: 0 0 8px ${ACCENT_GLOW}1), 0 0 14px ${ACCENT_GLOW}0.4);
        }

        /* ── Mic: smaller plain dot ── */
        .island-mic {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #252525;
          border: 1px solid rgba(255,255,255,0.06);
          flex-shrink: 0;
          transition: background 0.4s;
        }
        .dynamic-island:hover .island-mic {
          background: #2a2a2a;
        }

        .island-content {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          min-width: 0;
          container-type: inline-size;
        }
        .island-label {
          font-family: 'Roboto', monospace;
          font-size: clamp(0.75rem, 4cqi, 0.95rem);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
          transition: color 0.3s;
        }
        .dynamic-island:hover .island-label { color: rgba(255,255,255,0.65); }
        .island-nav {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 8px 18px 12px;
          flex: 1;
          overflow: hidden;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.3s ease, transform 0.3s ease;
          pointer-events: none;
        }
        .island-nav.visible {
          opacity: 1;
          transform: translateY(0);
          pointer-events: all;
        }
        .island-nav-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }
        .nav-arrow {
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.3);
          transition: color 0.2s, transform 0.2s;
          flex-shrink: 0;
        }
        .nav-arrow:hover { color: ${ACCENT}; transform: scale(1.2); }
        .nav-arrow svg { width: 16px; height: 16px; }
        .nav-label-wrap {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .nav-page-label {
          font-family: 'Roboto', monospace;
          font-size: 0.8rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.7);
          cursor: pointer;
          white-space: nowrap;
          transition: color 0.25s;
          animation-duration: 0.3s;
          animation-fill-mode: both;
        }
        .nav-page-label:hover { color: #fff; }
        .nav-page-label.slide-in-left  { animation-name: slideInLeft; }
        .nav-page-label.slide-in-right { animation-name: slideInRight; }
        .nav-dots {
          display: flex;
          gap: 5px;
          align-items: center;
          justify-content: center;
        }
        .nav-dot {
          width: 4px; height: 4px;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          transition: background 0.3s, transform 0.3s;
        }
        .nav-dot.active {
          background: ${ACCENT};
          transform: scale(1.4);
        }
        .island-divider {
          height: 1px;
          background: rgba(255,255,255,0.06);
          margin: 0 16px;
          flex-shrink: 0;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .island-divider.visible { opacity: 1; }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(-20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes islandPulse {
          0%   { box-shadow: 0 0 0 0 ${ACCENT_GLOW}0.4); }
          70%  { box-shadow: 0 0 0 5px ${ACCENT_GLOW}0); }
          100% { box-shadow: 0 0 0 0 ${ACCENT_GLOW}0); }
        }
      `}</style>

      <nav className="navbar">
        <div className="island-wrapper">
          <div
            className="drag-handle left"
            onMouseDown={(e) => onMouseDown(e, "left")}
            onTouchStart={(e) => onTouchStart(e, "left")}
          />

          <div
            className="dynamic-island"
            style={{
              width: `${width}px`,
              height: `${height}px`,
              borderRadius,
              transition: isSnapping
                ? "box-shadow 0.4s ease, height 0.45s cubic-bezier(0.34,1.56,0.64,1), border-radius 0.45s ease, width 0.45s cubic-bezier(0.34,1.56,0.64,1)"
                : "box-shadow 0.4s ease",
            }}
            onClick={handleIslandClick}
          >
            <div className="island-top">
              <div className="island-camera" />
              <div className="island-content">
                <span className="island-label">My portfolio</span>
              </div>
              <div className="island-mic" />
            </div>

            <div className={`island-divider${isExpanded ? " visible" : ""}`} />

            <div className={`island-nav${isExpanded ? " visible" : ""}`}>
              <div className="island-nav-row">
                <button className="nav-arrow" onClick={handlePrev} aria-label="Previous">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>

                <div className="nav-label-wrap">
                  <span
                    key={navIndex}
                    className={`nav-page-label${animDir ? ` slide-in-${animDir}` : ""}`}
                    onClick={handleNavClick}
                  >
                    {NAV_ITEMS[navIndex]}
                  </span>
                </div>

                <button className="nav-arrow" onClick={handleNext} aria-label="Next">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>

              <div className="nav-dots">
                {NAV_ITEMS.map((_, i) => (
                  <div key={i} className={`nav-dot${i === navIndex ? " active" : ""}`} />
                ))}
              </div>
            </div>
          </div>

          <div
            className="drag-handle right"
            onMouseDown={(e) => onMouseDown(e, "right")}
            onTouchStart={(e) => onTouchStart(e, "right")}
          />

          <div
            className="drag-handle-bottom"
            onMouseDown={(e) => onMouseDown(e, "bottom")}
            onTouchStart={(e) => onTouchStart(e, "bottom")}
          />
        </div>
      </nav>
    </>
  );
}