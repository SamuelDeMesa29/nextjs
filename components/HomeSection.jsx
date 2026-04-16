"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const ISLAND_W = 280;
const ISLAND_H = 62;
const ISLAND_TOP = 24;
const SCROLL_TOTAL_VH = 4;

const ICONS = {
  skills: () => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
      <text x="12" y="17" textAnchor="middle" fontSize="14" fontFamily="monospace" fill="white" fontWeight="700">{"</>"}</text>
    </svg>
  ),
  projects: () => (
    <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
      <rect x="2" y="2" width="9" height="9" rx="2"/>
      <rect x="13" y="2" width="9" height="9" rx="2"/>
      <rect x="2" y="13" width="9" height="9" rx="2"/>
      <rect x="13" y="13" width="9" height="9" rx="2"/>
    </svg>
  ),
  experience: () => (
    <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
      <rect x="2" y="8" width="20" height="13" rx="3"/>
      <path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <rect x="10" y="13" width="4" height="3" rx="1" fill="rgba(0,0,0,0.3)"/>
    </svg>
  ),
  education: () => (
    <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
      <polygon points="12,3 22,8 12,13 2,8"/>
      <path d="M6,10.5 L6,16.5 Q12,20 18,16.5 L18,10.5" fillOpacity="0.85"/>
      <line x1="22" y1="8" x2="22" y2="16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="22" cy="17" r="2"/>
    </svg>
  ),
  certificates: () => (
    <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
      <circle cx="12" cy="9" r="5" fillOpacity="0.9"/>
      <polygon points="12,5.5 13,8 15.5,8 13.5,9.7 14.3,12.2 12,10.8 9.7,12.2 10.5,9.7 8.5,8 11,8" fill="rgba(0,0,0,0.35)"/>
      <path d="M8,13.5 L5,21 L9,19.5 L11,22 L12,16" fillOpacity="0.85"/>
      <path d="M16,13.5 L19,21 L15,19.5 L13,22 L12,16" fillOpacity="0.85"/>
    </svg>
  ),
  voip: () => (
    <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
      <rect x="4" y="5" width="16" height="14" rx="3" fill="rgba(255,255,255,0.08)" stroke="white" strokeWidth="1.5"/>
      <path d="M8 10l3 3 5-5" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 16h6" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  sinco: () => (
    <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
      <circle cx="7" cy="8" r="2" />
      <circle cx="17" cy="8" r="2" />
      <circle cx="12" cy="16" r="2" />
      <path d="M7 10.5L12 14.5l5-4" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  contacts: () => (
    <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="white" fillOpacity="0.85"/>
      <line x1="19" y1="8" x2="22" y2="8" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="19" y1="11" x2="21" y2="11" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  messages: () => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
      <path d="M6 5h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-5.4L8 20v-3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" fill="rgba(255,255,255,0.12)" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M8 10h8M8 13h5" stroke="white" strokeWidth="1.7" strokeLinecap="round"/>
    </svg>
  ),
};

const DEFAULT_SLIDES = [
  "/photos/photos1.png",
  "/photos/photos2.png",
  "/photos/photos3.jpg",
  "/photos/photos4.jpg",
];

const SECTIONS = [
  {
    id: "voip",
    label: "voip",
    color: "#4f8cff",
    type: "about",
    profile: { name: "voip", role: "Voice-first experience", location: "Live now", tagline: "Fast, clear communication for modern teams." },
    tags: ["calls", "chat", "real-time"],
  },
  {
    id: "sinco",
    label: "Sinco",
    color: "#ff8c42",
  },
  {
    id: "contacts",
    label: "Contacts",
    color: "#34c759",
    type: "contacts",
    profile: { name: "Contacts", role: "Your network", location: "Always available", tagline: "Keep your connections organized and accessible." },
    tags: ["people", "network", "connect"],
  },
  {
    id: "messages",
    label: "Messages",
    color: "#5ac8fa",
    type: "messages",
    profile: { name: "Messages", role: "Quick notes", location: "Desktop compose", tagline: "Draft a title and message right inside the app view." },
    tags: ["chat", "compose", "notes"],
  },
];

function PhotoSlideshow() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  const totalSlides = DEFAULT_SLIDES.length;
  const safeCurrent = current % totalSlides;

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % totalSlides);
    }, 3500);
  }, [totalSlides]);

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, [startTimer]);

  const goTo = (i) => {
    setCurrent(i);
    startTimer();
  };

  return (
    <div className="photo-slideshow">
      <div className="photo-slideshow-media">
        {DEFAULT_SLIDES.map((slide, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${slide})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              transition: "opacity 0.9s ease",
              opacity: i === safeCurrent ? 1 : 0
            }}
          />
        ))}

        {/* overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom,rgba(0,0,0,0.08) 0%,rgba(0,0,0,0.0) 50%,rgba(0,0,0,0.55) 100%)",
            pointerEvents: "none"
          }}
        />

        {/* dots */}
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "5px",
            zIndex: 5
          }}
        >
          {DEFAULT_SLIDES.map((_, i) => (
            <div
              key={i}
              onClick={() => goTo(i)}
              style={{
                width: i === safeCurrent ? "18px" : "5px",
                height: "5px",
                borderRadius: "999px",
                background:
                  i === safeCurrent
                    ? "rgba(255,255,255,0.95)"
                    : "rgba(255,255,255,0.4)",
                transition: "all 0.3s",
                cursor: "pointer"
              }}
            />
          ))}
        </div>

        {/* label */}
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            left: "12px",
            fontSize: "12px",
            fontWeight: "600",
            color: "rgba(255,255,255,0.9)",
            textShadow: "0 1px 4px rgba(0,0,0,0.6)"
          }}
        >
          Photos
        </div>
      </div>
    </div>
  );
}

function CalendarWidget() {
  const now = new Date();
  const month = now.toLocaleString("en-US",{month:"short"}).toUpperCase();
  const date = now.getDate();
  const year = now.getFullYear();
  const monthNum = now.getMonth();
  const firstDay = new Date(year,monthNum,1).getDay();
  const daysInMonth = new Date(year,monthNum+1,0).getDate();
  const cells = [];
  for(let i=0;i<firstDay;i++) cells.push(null);
  for(let d=1;d<=daysInMonth;d++) cells.push(d);
  while(cells.length%7!==0) cells.push(null);
  return (
    <div className="home-widget-card calendar-widget">
      <div className="calendar-widget-header">
        <span className="calendar-widget-month">{month}</span>
        <span className="calendar-widget-label">CAL</span>
      </div>
      <div className="calendar-widget-weekdays">
        {["S","M","T","W","T","F","S"].map((d,i)=>(
          <div key={i} className="calendar-widget-weekday">{d}</div>
        ))}
      </div>
      <div className="calendar-widget-grid">
        {cells.slice(0,28).map((d,i)=>(
          <div
            key={i}
            className={`calendar-widget-cell${d === date ? " is-today" : ""}${d ? "" : " is-empty"}`}
          >
            {d || ""}
          </div>
        ))}
      </div>
    </div>
  );
}

function EventsWidget() {
  const now = new Date();
  const dayName = now.toLocaleString("en-US",{weekday:"long"});
  const date = now.getDate();
  const events = [
    {dot:"#ff3b30",name:"April Fools' Day",time:"All day"},
    {dot:"#4f8cff",name:"Academic advising",time:"10 – 10:30am"},
  ];
  return (
    <div className="home-widget-card events-widget">
      <div className="events-widget-header">
        <div className="events-widget-heading">
          <span className="events-widget-day">{dayName.toUpperCase().slice(0,3)}</span>
          <span className="events-widget-kicker">Today</span>
        </div>
        <span className="events-widget-date">{date}</span>
      </div>
      <div className="events-widget-list">
        {events.map((ev,i)=>(
          <div key={i} className="events-widget-item" style={{"--event-dot": ev.dot}}>
            <div className="events-widget-bar"/>
            <div className="events-widget-copy">
              <span className="events-widget-name">{ev.name}</span>
              <span className="events-widget-time">{ev.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomeSection() {
  const morphRef       = useRef(null);
  const islandInnerRef = useRef(null);
  const heroTitleRef   = useRef(null);
  const heroSubRef     = useRef(null);
  const scrollCueRef   = useRef(null);
  const lockBgRef      = useRef(null);
  const lockOverlayRef = useRef(null);
  const lockFaceRef    = useRef(null);
  const lockSwipeRef   = useRef(null);
  const phoneFrameRef  = useRef(null);
  const appGridRef     = useRef(null);

  const [activeId, setActiveId] = useState(null);
  const [splashId, setSplashId] = useState(null);

  useEffect(() => {
    function lerp(a,b,t){return a+(b-a)*t;}
    function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
    function ease(t){return t<0.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}
    function easeOut(t){return 1-Math.pow(1-t,3);}
    function easeIn(t){return t*t*t;}

    const SCROLL_END = window.innerHeight * SCROLL_TOTAL_VH;
    let rafId = null, lastScrollY = -1;

    function getPhoneDimensions() {
      const vw = window.innerWidth, vh = window.innerHeight;
      const PW = vw <= 480  ? Math.min(320, vw * 0.88)
               : vw <= 768  ? Math.min(340, vw * 0.55)
               : vw <= 1280 ? Math.min(340, vw * 0.28)
               :              Math.min(360, vw * 0.20);
      const PH = Math.min(Math.round(PW * 2.16), vh * 0.88);
      const PT = (vh - PH) / 2;
      const PL = (vw - PW) / 2;
      return { PW, PH, PT, PL, vw, vh };
    }

    function update() {
      rafId = null;
      const scrollY = window.scrollY;
      if (scrollY === lastScrollY) return;
      lastScrollY = scrollY;

      const raw    = clamp(scrollY / SCROLL_END, 0, 1);
      const morphT = clamp(raw / 0.4, 0, 1);
      const em     = ease(morphT);
      const { PW, PH, PT, PL, vw, vh } = getPhoneDimensions();
      const IL = (vw - ISLAND_W) / 2;

      let targetW = PW, targetH = PH, targetT = PT, targetL = PL, targetR = 34;

      if (vw > 600 && raw > 0.6) {
        const expandT = clamp((raw - 0.6) / 0.4, 0, 1);
        const expandE = ease(expandT);
        targetW = lerp(PW, vw, expandE);
        targetH = lerp(PH, vh, expandE);
        targetT = lerp(PT, 0, expandE);
        targetL = lerp(PL, 0, expandE);
        targetR = lerp(34, 0, expandE);
      }

      if (morphRef.current) Object.assign(morphRef.current.style, {
        width:        lerp(ISLAND_W, targetW, em) + "px",
        height:       lerp(ISLAND_H, targetH, em) + "px",
        top:          lerp(ISLAND_TOP, targetT, em) + "px",
        left:         lerp(IL, targetL, em) + "px",
        borderRadius: lerp(999, targetR, em) + "px",
        opacity:      "1",
        pointerEvents: morphT >= 1 ? "auto" : "none",
      });

      const navbar = document.querySelector(".navbar");
      if (navbar) navbar.style.opacity = clamp(1 - morphT * 6, 0, 1);
      if (islandInnerRef.current) islandInnerRef.current.style.opacity = clamp(1 - morphT * 4, 0, 1);

      const heroFade = clamp(1 - morphT * 2.5, 0, 1);
      if (heroTitleRef.current) { heroTitleRef.current.style.opacity = heroFade; heroTitleRef.current.style.transform = `translateY(${morphT * -30}px)`; }
      if (heroSubRef.current)   heroSubRef.current.style.opacity = heroFade;
      if (scrollCueRef.current) scrollCueRef.current.style.opacity = clamp(1 - morphT * 5, 0, 1);

      const lockAppear = clamp((raw - 0.30) / 0.25, 0, 1);
      const unlockT    = clamp((raw - 0.60) / 0.40, 0, 1);

      if (phoneFrameRef.current) phoneFrameRef.current.style.opacity = easeOut(lockAppear);
      if (lockBgRef.current) {
        lockBgRef.current.style.transform = `translateY(-${easeIn(unlockT) * 55}%)`;
        lockBgRef.current.style.filter    = `blur(${lerp(3, 0, easeOut(unlockT))}px)`;
      }
      if (lockOverlayRef.current) lockOverlayRef.current.style.opacity = clamp(1 - easeOut(unlockT), 0, 1);
      if (lockFaceRef.current)    lockFaceRef.current.style.opacity    = clamp(1 - easeOut(unlockT) * 2.5, 0, 1);
      if (lockSwipeRef.current)   lockSwipeRef.current.style.opacity   = clamp(lockAppear - easeOut(unlockT) * 2, 0, 1);

      if (appGridRef.current) {
        const appFade = clamp((unlockT - 0.35) / 0.4, 0, 1);
        appGridRef.current.style.opacity      = easeOut(appFade);
        appGridRef.current.style.pointerEvents = appFade > 0.5 ? "auto" : "none";
      }
    }

    const onScroll = () => { if (!rafId) rafId = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      if (rafId) cancelAnimationFrame(rafId);
      const navbar = document.querySelector(".navbar");
      if (navbar) navbar.style.opacity = "1";
    };
  }, []);

  const timeRef = useRef(null);
  useEffect(() => {
    const tick = () => {
      if (!timeRef.current) return;
      const now = new Date(), h = now.getHours(), m = String(now.getMinutes()).padStart(2,"0");
      timeRef.current.textContent = `${h%12||12}:${m}`;
    };
    tick();
    const id = setInterval(tick,1000);
    return () => clearInterval(id);
  }, []);

  const today = new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});

  const openSection = (id) => {
    setSplashId(id);
    setTimeout(() => { setActiveId(id); setSplashId(null); }, 600);
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }

        #home { position:relative; min-height:${SCROLL_TOTAL_VH*100}vh; background:#050505; }
        .home-sticky { position:sticky; top:0; height:100vh; overflow:hidden; }
        .home-hero { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; pointer-events:none; }
        .home-hero-title { font-family:'SF Pro Display','Roboto',sans-serif; font-size:clamp(28px,5vw,52px); font-weight:500; color:#fff; letter-spacing:.04em; text-align:center; }
        .home-hero-sub { font-family:'Roboto',monospace; font-size:11px; color:rgba(255,255,255,.3); letter-spacing:.22em; text-transform:uppercase; }
        .home-scroll-cue { position:absolute; bottom:28px; left:50%; transform:translateX(-50%); font-family:'Roboto',monospace; font-size:9px; color:rgba(255,255,255,.2); letter-spacing:.2em; text-transform:uppercase; display:flex; flex-direction:column; align-items:center; gap:6px; pointer-events:none; }
        .home-scroll-arr { width:12px; height:12px; border-right:1.5px solid rgba(255,255,255,.18); border-bottom:1.5px solid rgba(255,255,255,.18); transform:rotate(45deg); animation:homeBob 1.5s infinite; }
        @keyframes homeBob { 0%,100%{transform:rotate(45deg) translateY(0)} 50%{transform:rotate(45deg) translateY(4px)} }

        .home-morph {
          position:fixed;
          background:#0a0a0a;
          border:1.5px solid rgba(255,255,255,.10);
          box-shadow:0 0 0 1px rgba(0,0,0,.7),0 24px 60px rgba(0,0,0,.8);
          overflow:hidden;
          will-change:width,height,top,left,border-radius;
          z-index:99;
          pointer-events:none;
          container-type:inline-size;
        }
        .home-island-inner { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:10px; padding:0 18px; transition:opacity .15s; }
        .home-i-cam { width:10px; height:10px; border-radius:50%; background:#1a1a1a; border:1px solid rgba(255,255,255,.08); position:relative; flex-shrink:0; }
        .home-i-cam::after { content:''; position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:5px; height:5px; border-radius:50%; background:#e03535; }
        .home-i-label { font-family:'Roboto',monospace; font-size:11px; letter-spacing:.12em; text-transform:uppercase; color:rgba(255,255,255,.45); white-space:nowrap; }
        .home-i-mic { width:8px; height:8px; border-radius:50%; background:#1a1a1a; flex-shrink:0; }

        .home-phone-frame { position:absolute; inset:0; opacity:0; overflow:hidden; border-radius:inherit; }
        .home-phone-bg { position:absolute; inset:-10% -5%; background-image:url('/photos/lockscreen.png'); background-size:cover; background-position:center top; will-change:transform,filter; }
        .home-phone-overlay { position:absolute; inset:0; background:linear-gradient(to bottom,rgba(0,0,0,.25) 0%,rgba(0,0,0,.05) 45%,rgba(0,0,0,.45) 80%,rgba(0,0,0,.65) 100%); }
        .home-lock-face { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:flex-start; padding-top:18%; pointer-events:none; }
        .home-lock-time { font-family:'SF Pro Display','Roboto',sans-serif; font-size:clamp(52px,17cqw,80px); font-weight:250; color:#fff; letter-spacing:-.03em; line-height:1; text-shadow:0 2px 32px rgba(0,0,0,.5); }
        .home-lock-date { margin-top:10px; font-family:'Roboto',sans-serif; font-size:clamp(14px,4.5cqw,19px); font-weight:400; color:rgba(255,255,255,.82); letter-spacing:.04em; text-shadow:0 1px 10px rgba(0,0,0,.5); text-align:center; }
        .home-phone-notch { position:absolute; top:0; left:50%; transform:translateX(-50%); width:70px; height:20px; background:#0a0a0a; border-radius:0 0 14px 14px; display:flex; align-items:center; justify-content:center; gap:5px; z-index:10; }
        .home-pn-cam { width:6px; height:6px; border-radius:50%; background:#1a1a1a; position:relative; }
        .home-pn-cam::after { content:''; position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:3px; height:3px; border-radius:50%; background:#e03535; }
        .home-pn-mic { width:5px; height:5px; border-radius:50%; background:#1a1a1a; }
        .home-phone-status { position:absolute; top:24px; left:0; right:0; display:flex; align-items:center; justify-content:space-between; padding:0 18px; z-index:5; pointer-events:none; }
        .home-status-time { font-family:'Roboto',monospace; font-size:9px; color:rgba(255,255,255,.55); letter-spacing:.05em; }
        .home-status-icons { display:flex; gap:3px; align-items:center; }
        .home-status-dot { width:4px; height:4px; border-radius:50%; background:rgba(255,255,255,.4); }
        .home-status-bar { width:12px; height:4px; border-radius:1px; background:rgba(255,255,255,.35); }
        .home-swipe-hint { position:absolute; bottom:14px; left:50%; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; gap:4px; pointer-events:none; }
        .home-swipe-label { font-family:'Roboto',monospace; font-size:8px; color:rgba(255,255,255,.4); letter-spacing:.18em; text-transform:uppercase; }
        .home-swipe-arrows { display:flex; flex-direction:column; align-items:center; gap:1px; }
        .home-swipe-arrow { width:10px; height:10px; border-right:1.5px solid rgba(255,255,255,.3); border-top:1.5px solid rgba(255,255,255,.3); transform:rotate(-45deg); animation:swipePulse 1.4s infinite; }
        .home-swipe-arrow:nth-child(2){animation-delay:.2s;opacity:.6} .home-swipe-arrow:nth-child(3){animation-delay:.4s;opacity:.3}
        @keyframes swipePulse { 0%,100%{opacity:1;transform:rotate(-45deg) translateY(0)} 50%{opacity:.2;transform:rotate(-45deg) translateY(-3px)} }
        .home-phone-home-bar { position:absolute; bottom:6px; left:50%; transform:translateX(-50%); width:50px; height:2.5px; border-radius:2px; background:rgba(255,255,255,.25); z-index:10; }

        /* ─────────────────────────────────────────
           APP GRID — responsive with container queries
           ───────────────────────────────────────── */
        .home-app-grid {
          position: absolute;
          inset: 0;
          opacity: 0;
          pointer-events: none;
          overflow-y: auto;
          overflow-x: hidden;
          display: flex;
          flex-direction: column;
          background: linear-gradient(160deg,#0d1117,#0a0a12,#0d0519);
          z-index: 6;
          container-type: inline-size;
        }
        .home-app-grid::-webkit-scrollbar { display:none; }
        .home-app-grid::before {
          content:'';
          position:absolute;
          inset:0;
          background-image:url('/photos/lockscreen.png');
          background-size:cover;
          background-position:center;
          opacity:.12;
          pointer-events:none;
          z-index:0;
        }

        .photo-slideshow {
          width: min(100%, 760px);
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .photo-slideshow-media {
          width: 100%;
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          aspect-ratio: 16/5;
          background: #1a2a4a;
          flex-shrink: 0;
          cursor: pointer;
        }
        .photo-slideshow-cta {
          align-self: flex-end;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 6px 12px;
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 999px;
          background: rgba(255,255,255,.08);
          color: rgba(255,255,255,.88);
          font-family: 'Roboto',sans-serif;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: .04em;
          cursor: pointer;
          transition: background .2s ease, border-color .2s ease;
        }
        .photo-slideshow-cta:hover {
          background: rgba(255,255,255,.12);
          border-color: rgba(255,255,255,.16);
        }

        .home-widget-card {
          position: relative;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: rgba(20,20,30,0.85);
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: 16px;
          padding: 10px;
        }
        .home-widget-card > * {
          position: relative;
          z-index: 1;
        }

        .calendar-widget {
          gap: 4px;
        }
        .calendar-widget-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 4px;
        }
        .calendar-widget-month {
          font-size: 10px;
          font-weight: 700;
          color: #ff3b30;
          letter-spacing: 0.08em;
        }
        .calendar-widget-label {
          font-size: 10px;
          color: rgba(255,255,255,0.35);
          letter-spacing: 0.06em;
        }
        .calendar-widget-weekdays,
        .calendar-widget-grid {
          display: grid;
          grid-template-columns: repeat(7,1fr);
          gap: 1px;
        }
        .calendar-widget-weekdays {
          margin-bottom: 2px;
        }
        .calendar-widget-weekday {
          text-align: center;
          font-size: 7px;
          color: rgba(255,255,255,0.3);
          font-weight: 600;
        }
        .calendar-widget-cell {
          width: 14px;
          height: 14px;
          margin: 0 auto;
          border-radius: 50%;
          text-align: center;
          line-height: 14px;
          font-size: 8px;
          font-weight: 400;
          color: rgba(255,255,255,0.55);
        }
        .calendar-widget-cell.is-today {
          background: #ff3b30;
          color: #fff;
          font-weight: 700;
        }
        .calendar-widget-cell.is-empty {
          color: transparent;
          background: transparent;
        }

        .events-widget {
          gap: 6px;
        }
        .events-widget-header,
        .events-widget-heading {
          display: flex;
          align-items: baseline;
          gap: 4px;
        }
        .events-widget-day {
          font-size: 10px;
          font-weight: 700;
          color: rgba(255,255,255,0.5);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .events-widget-kicker {
          display: none;
        }
        .events-widget-date {
          font-size: 20px;
          font-weight: 200;
          color: #fff;
          line-height: 1;
        }
        .events-widget-list {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .events-widget-item {
          display: flex;
          align-items: flex-start;
          gap: 6px;
        }
        .events-widget-bar {
          width: 3px;
          height: 28px;
          border-radius: 2px;
          background: var(--event-dot);
          flex-shrink: 0;
          margin-top: 1px;
        }
        .events-widget-copy {
          display: flex;
          flex-direction: column;
          gap: 1px;
          min-width: 0;
        }
        .events-widget-name {
          font-size: 9px;
          font-weight: 600;
          color: rgba(255,255,255,0.85);
          line-height: 1.2;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .events-widget-time {
          font-size: 8px;
          color: rgba(255,255,255,0.4);
        }

        .msg-compose {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-top: 8px;
        }
        .msg-compose-head {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .msg-compose-chip {
          align-self: flex-start;
          padding: 6px 10px;
          border-radius: 999px;
          background: rgba(90,200,250,0.14);
          border: 1px solid rgba(90,200,250,0.22);
          font-family: 'Roboto',monospace;
          font-size: 10px;
          letter-spacing: .12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.82);
        }
        .msg-compose-copy {
          margin: 0;
          font-family: 'Roboto',sans-serif;
          font-size: 13px;
          line-height: 1.6;
          color: rgba(255,255,255,0.62);
        }
        .msg-compose-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 16px;
          border-radius: 20px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .msg-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .msg-label {
          font-family: 'Roboto',sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: .06em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.42);
        }
        .msg-input {
          width: 100%;
          padding: 12px 14px;
          border-radius: 14px;
          border: 1px solid rgba(255,255,255,0.10);
          background: rgba(8,10,18,0.72);
          color: rgba(255,255,255,0.88);
          font-family: 'Roboto',sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;
        }
        .msg-input::placeholder {
          color: rgba(255,255,255,0.28);
        }
        .msg-input:focus {
          border-color: rgba(90,200,250,0.42);
          box-shadow: 0 0 0 3px rgba(90,200,250,0.10);
          background: rgba(8,10,18,0.9);
        }
        .msg-textarea {
          min-height: 132px;
          resize: vertical;
        }
        .msg-submit {
          border: none;
          border-radius: 14px;
          padding: 12px 16px;
          font-family: 'Roboto',sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: .03em;
          color: #fff;
          cursor: pointer;
          transition: transform .15s ease, opacity .15s ease, box-shadow .2s ease;
          box-shadow: 0 12px 28px rgba(0,0,0,.28);
        }
        .msg-submit:hover {
          transform: translateY(-1px);
        }
        .msg-submit:active {
          transform: translateY(0);
        }
        .msg-submit:disabled {
          opacity: .5;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }
        .msg-sent-card {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 16px;
          border-radius: 20px;
          background: linear-gradient(180deg, rgba(90,200,250,0.12), rgba(255,255,255,0.03));
          border: 1px solid rgba(90,200,250,0.16);
        }
        .msg-sent-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .msg-sent-label {
          font-family: 'Roboto',monospace;
          font-size: 10px;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.58);
        }
        .msg-sent-time {
          font-family: 'Roboto',sans-serif;
          font-size: 11px;
          color: rgba(255,255,255,0.42);
        }
        .msg-sent-title {
          font-family: 'Roboto',sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #fff;
        }
        .msg-sent-body {
          font-family: 'Roboto',sans-serif;
          font-size: 13px;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
          white-space: pre-wrap;
        }

        /* Statusbar */
        .hag-statusbar {
          position: sticky;
          top: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 16px 6px;
          z-index: 10;
          background: linear-gradient(to bottom, rgba(13,17,23,0.95), transparent);
        }
        .hag-clock { font-family:'Roboto',monospace; font-size:11px; color:rgba(255,255,255,.7); }
        .hag-dots { display:flex; gap:4px; }
        .hag-dot { width:5px; height:5px; border-radius:50%; background:rgba(255,255,255,.45); }

        /* ─── GRID INNER WRAPPER ─── */
        .hag-inner {
          position: relative;
          z-index: 7;
          padding: 0 12px 70px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        /* Photo always at top, full width */
        .hag-photo-row {
          width: 100%;
        }

        /* Widgets row — below photo */
        .hag-widgets-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          width: 100%;
        }

        /* App icons grid — default: 4 columns on narrow */
        .hag-icons-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px 12px;
          width: 100%;
        }

        /* ── Medium containers: side-by-side widgets + icons ── */
        @container (min-width: 500px) {
          .hag-inner {
            display: grid;
            grid-template-columns: 1fr 1fr;
            grid-template-areas:
              "photo photo"
              "widgets icons";
            gap: 14px;
            padding: 0 16px 80px;
            align-items: start;
          }
          .hag-photo-row   { grid-area: photo; }
          .hag-widgets-row { grid-area: widgets; grid-template-columns: 1fr; display: flex; flex-direction: column; gap: 8px; }
          .hag-icons-section { grid-area: icons; }
          .hag-icons-grid  { grid-template-columns: repeat(2, 1fr); gap: 20px 14px; }
        }

        /* ── Wide containers: widgets left, icons centered, balanced ── */
        @container (min-width: 700px) {
          .hag-inner {
            grid-template-columns: minmax(0, 1fr);
            grid-template-areas:
              "photo"
              "widgets"
              "icons";
            gap: 22px;
            padding: 0 22px 24px;
            max-width: 1180px;
            margin: 0 auto;
          }
          .photo-slideshow {
            width: 100%;
            max-width: none;
            margin: 0;
          }
          .photo-slideshow-media {
            aspect-ratio: 16/4.4;
          }
          .hag-widgets-row {
            display: grid;
            grid-template-columns: minmax(420px, 1.22fr) minmax(320px, 0.98fr);
            gap: 18px;
            align-items: stretch;
          }
          .hag-icons-section {
            grid-area: icons;
            width: 100%;
            padding-top: 6px;
          }
          .home-widget-card {
            min-height: 168px;
            padding: 14px;
            border-radius: 20px;
            border-color: rgba(255,255,255,.14);
            background: linear-gradient(180deg, rgba(31,36,49,.94) 0%, rgba(15,17,24,.90) 100%);
            box-shadow: 0 18px 34px rgba(0,0,0,.26), inset 0 1px 0 rgba(255,255,255,.06);
          }
          .home-widget-card::before {
            content: '';
            position: absolute;
            inset: 0;
            background: radial-gradient(circle at top right, rgba(255,255,255,.14), transparent 58%);
            opacity: .55;
            pointer-events: none;
          }
          .calendar-widget {
            gap: 8px;
          }
          .calendar-widget-header {
            margin-bottom: 0;
          }
          .calendar-widget-month {
            padding: 6px 10px;
            border-radius: 999px;
            background: rgba(255,59,48,.16);
            box-shadow: inset 0 0 0 1px rgba(255,59,48,.14);
          }
          .calendar-widget-label {
            font-size: 9px;
            letter-spacing: 0.18em;
            color: rgba(255,255,255,.4);
          }
          .calendar-widget-weekdays,
          .calendar-widget-grid {
            gap: 3px;
          }
          .calendar-widget-weekday {
            font-size: 8px;
            letter-spacing: .04em;
          }
          .calendar-widget-cell {
            width: min(20px, calc((100% - 18px) / 7));
            height: auto;
            aspect-ratio: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            line-height: 1;
            margin: 0 auto;
            border-radius: 8px;
            font-size: 10px;
            color: rgba(255,255,255,.72);
            background: rgba(255,255,255,.04);
          }
          .calendar-widget-cell.is-empty {
            background: transparent;
          }
          .calendar-widget-cell.is-today {
            background: linear-gradient(135deg, #ff6756, #ff2d55);
            box-shadow: 0 10px 18px rgba(255,59,48,.30);
          }
          .events-widget {
            gap: 10px;
          }
          .events-widget-header {
            align-items: flex-start;
            justify-content: space-between;
            padding-bottom: 8px;
            border-bottom: 1px solid rgba(255,255,255,.06);
          }
          .events-widget-heading {
            flex-direction: column;
            align-items: flex-start;
            gap: 4px;
          }
          .events-widget-day {
            font-size: 11px;
            letter-spacing: .14em;
          }
          .events-widget-kicker {
            display: inline-flex;
            align-items: center;
            padding: 4px 8px;
            border-radius: 999px;
            background: rgba(79,140,255,.14);
            color: rgba(255,255,255,.82);
            font-size: 8px;
            font-weight: 700;
            letter-spacing: .12em;
            text-transform: uppercase;
          }
          .events-widget-date {
            font-size: 32px;
            font-weight: 300;
            letter-spacing: -.05em;
            padding: 2px 10px 6px;
            border-radius: 14px;
            background: rgba(255,255,255,.05);
            box-shadow: inset 0 0 0 1px rgba(255,255,255,.05);
          }
          .events-widget-list {
            gap: 8px;
          }
          .events-widget-item {
            gap: 8px;
          }
          .events-widget-item + .events-widget-item {
            padding-top: 8px;
            border-top: 1px solid rgba(255,255,255,.06);
          }
          .events-widget-bar {
            width: 4px;
            height: 34px;
            border-radius: 999px;
            box-shadow: 0 0 16px var(--event-dot);
          }
          .events-widget-name {
            font-size: 10px;
            line-height: 1.3;
            white-space: normal;
          }
          .events-widget-time {
            font-size: 9px;
          }
          .hag-icons-grid {
            max-width: 980px;
            margin: 0 auto;
            grid-template-columns: repeat(5, minmax(96px, 1fr));
            justify-items: center;
            gap: 20px 26px;
          }
          .hag-icon {
            width: 100%;
            max-width: 104px;
            gap: 9px;
          }
          .hag-face {
            width: 68px;
            height: 68px;
            padding: 15px;
          }
          .hag-lbl {
            font-size: 11px;
          }
        }

        /* ── Very wide / fullscreen: photo top, then 3-col layout ── */
        @container (min-width: 900px) {
          .hag-inner {
            max-width: 1320px;
            gap: 26px;
            padding: 0 28px 28px;
          }
          .photo-slideshow-media {
            aspect-ratio: 16/4.2;
          }
          .hag-widgets-row {
            grid-template-columns: minmax(500px, 1.26fr) minmax(360px, 0.94fr);
            gap: 22px;
          }
          .hag-icons-grid {
            max-width: 1080px;
            gap: 22px 34px;
          }
        }

        @container (min-width: 1100px) {
          .hag-inner {
            max-width: 1460px;
            gap: 30px;
            padding: 0 36px 32px;
          }
          .hag-widgets-row {
            grid-template-columns: minmax(560px, 1.28fr) minmax(420px, 0.92fr);
          }
          .hag-icons-grid {
            max-width: 1180px;
            gap: 24px 40px;
          }
        }

        /* Dock & page dots */
        .hag-footer {
          position: absolute;
          left: 12px;
          right: 12px;
          bottom: 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          z-index: 8;
        }
        .hag-dock {
          width: 100%;
          background: rgba(255,255,255,.07);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 22px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hag-dock-lbl { font-family:'Roboto',monospace; font-size:10px; color:rgba(255,255,255,.22); letter-spacing:.14em; text-transform:uppercase; }
        .hag-pgdots { display:flex; gap:5px; }
        .hag-pgdot { width:5px; height:5px; border-radius:50%; background:rgba(255,255,255,.22); }
        .hag-pgdot.active { background:rgba(255,255,255,.8); width:18px; border-radius:3px; }

        /* App icon buttons */
        .hag-icon { display:flex; flex-direction:column; align-items:center; gap:7px; cursor:pointer; border:none; background:transparent; padding:6px; border-radius:16px; transition:transform .15s,opacity .15s; -webkit-tap-highlight-color:transparent; }
        .hag-icon:hover { transform:scale(1.08); }
        .hag-icon:active { transform:scale(.92); opacity:.85; }
        .hag-face { width:clamp(48px,12cqw,64px); height:clamp(48px,12cqw,64px); border-radius:16px; display:flex; align-items:center; justify-content:center; padding:clamp(10px,3cqw,16px); box-shadow:0 6px 20px rgba(0,0,0,.5); position:relative; overflow:hidden; }
        .hag-face::after { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,.2) 0%,transparent 60%); }
        .hag-face svg { position:relative; z-index:1; }
        .hag-lbl { font-family:'Roboto',sans-serif; font-size:clamp(9px,2cqw,12px); color:rgba(255,255,255,.85); letter-spacing:.02em; text-align:center; white-space:nowrap; text-shadow:0 1px 6px rgba(0,0,0,.8); }

        /* ─── Section Screens ─── */
        .pss {
          position:absolute; inset:0; z-index:8;
          display:flex; flex-direction:column;
          background:#090912;
          opacity:0; pointer-events:none;
          transform:translateX(100%);
          transition:opacity 0.4s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.4s cubic-bezier(0.25,0.46,0.45,0.94);
          container-type: inline-size;
        }
        .pss::before { content:''; position:absolute; inset:0; background-image:url('/photos/lockscreen.png'); background-size:cover; opacity:.07; pointer-events:none; }
        .pss.pss-open { opacity:1; pointer-events:auto; transform:translateX(0); }
        .pss-hdr { position:relative; z-index:2; display:flex; align-items:center; gap:12px; padding:36px 18px 14px; border-bottom:1px solid rgba(255,255,255,.06); flex-shrink:0; }
        .pss-back { background:none; border:none; cursor:pointer; color:rgba(255,255,255,.55); font-size:28px; line-height:1; padding:0 4px 2px; transition:color .15s; flex-shrink:0; }
        .pss-back:hover { color:#fff; }
        .pss-badge { width:36px; height:36px; border-radius:10px; display:flex; align-items:center; justify-content:center; padding:7px; flex-shrink:0; }
        .pss-title { font-family:'Roboto',sans-serif; font-size:18px; font-weight:700; color:#fff; letter-spacing:.01em; }
        .pss-body { position:relative; z-index:2; flex:1; overflow-y:auto; padding:16px 18px 28px; overscroll-behavior:contain; display:flex; flex-direction:column; align-items:center; }
        .pss-body::-webkit-scrollbar { width:3px; }
        .pss-body::-webkit-scrollbar-thumb { background:rgba(255,255,255,.1); border-radius:2px; }
        .pss-body-inner { width:100%; max-width:min(520px,90cqw); }

        @container (min-width: 520px) {
          .pss-hdr { padding:36px clamp(28px,5cqw,60px) 18px; }
          .pss-body { padding:24px clamp(28px,5cqw,60px) 40px; }
          .pss-body-inner { max-width:min(680px,88cqw); }
        }
        @container (min-width: 760px) {
          .pss-hdr { padding:44px clamp(48px,7cqw,100px) 20px; gap:18px; }
          .pss-body { padding:28px clamp(48px,7cqw,100px) 48px; }
          .pss-body-inner { max-width:min(860px,84cqw); }
        }

        @container (min-width: 700px) {
          .hag-footer {
            position: relative;
            inset: auto;
            width: 100%;
            padding: 0 22px 24px;
            margin-top: auto;
          }
          .hag-dock {
            max-width: 560px;
          }
        }

        @container (min-width: 900px) {
          .hag-footer {
            padding: 0 28px 28px;
          }
        }

        @container (min-width: 1100px) {
          .hag-footer {
            padding: 0 36px 32px;
          }
        }

        @media (max-width: 767px) {
          .home-app-grid,
          .pss {
            background-image:
              linear-gradient(to bottom, rgba(13,17,23,.78) 0%, rgba(10,10,18,.74) 45%, rgba(13,5,25,.84) 100%),
              url('/photos/lockscreen.png');
            background-position: center, center top;
            background-repeat: no-repeat;
            background-size: cover, cover;
          }

          .photo-slideshow {
            width: 100%;
          }

          .photo-slideshow-media {
            aspect-ratio: 16/6;
          }

          .photo-slideshow-cta {
            align-self: stretch;
          }

          .home-app-grid::before,
          .pss::before {
            display: none;
          }
        }
        /* Contacts */
        .ps-contact { display:flex; align-items:center; gap:12px; padding:10px 0; border-bottom:1px solid rgba(255,255,255,0.06); cursor:pointer; }
        .ps-contact:last-child { border-bottom:none; }
        .ps-contact-avatar { width:38px; height:38px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-family:'Roboto',sans-serif; font-size:15px; font-weight:700; color:#fff; flex-shrink:0; }
        .ps-contact-name { font-family:'Roboto',sans-serif; font-size:14px; color:#fff; font-weight:500; }
        .ps-contact-role { font-family:'Roboto',sans-serif; font-size:11px; color:rgba(255,255,255,0.4); margin-top:2px; }

        /* About card */
        .ps-about-card { display:flex; flex-direction:column; gap:16px; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08); border-radius:24px; padding:18px; margin-top:8px; }
        .ps-about-top { display:flex; align-items:center; justify-content:space-between; gap:12px; }
        .ps-about-badge { font-family:'Roboto',monospace; font-size:9px; letter-spacing:.18em; text-transform:uppercase; color:rgba(255,255,255,.5); background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.08); border-radius:999px; padding:6px 10px; }
        .ps-about-actions { display:flex; gap:6px; }
        .ps-about-actions span { width:8px; height:8px; border-radius:999px; background:rgba(255,255,255,.18); }
        .ps-about-profile { display:flex; align-items:center; gap:14px; }
        .ps-about-avatar { position:relative; width:64px; height:64px; border-radius:24px; background:linear-gradient(135deg,rgba(79,140,255,.25),rgba(79,140,255,.08)); display:flex; align-items:center; justify-content:center; }
        .ps-about-avatar-ring { position:absolute; inset:0; border-radius:24px; border:1px solid rgba(79,140,255,.3); }
        .ps-about-avatar-icon { position:relative; z-index:1; font-family:'Roboto',sans-serif; font-size:24px; font-weight:700; color:#fff; }
        .ps-about-name { font-family:'Roboto',sans-serif; font-size:16px; font-weight:700; color:#fff; }
        .ps-about-role { font-family:'Roboto',sans-serif; font-size:12px; color:rgba(255,255,255,.65); margin-top:4px; }
        .ps-about-tagline { font-family:'Roboto',sans-serif; font-size:13px; line-height:1.7; color:rgba(255,255,255,.72); }
        .ps-about-tags { display:flex; flex-wrap:wrap; gap:8px; }
        .ps-about-tag { font-family:'Roboto',monospace; font-size:10px; color:#fff; background:rgba(79,140,255,.15); border:1px solid rgba(79,140,255,.25); border-radius:999px; padding:6px 10px; }

        /* Splash */
        .pss-splash { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:0; }
        @keyframes splashBounce { 0%{transform:scale(0.5);opacity:0} 50%{transform:scale(1.1)} 100%{transform:scale(1);opacity:1} }
        @keyframes fadeInUp { 0%{opacity:0;transform:translateY(20px)} 100%{opacity:1;transform:translateY(0)} }
      `}</style>

      <section id="home">
        <div className="home-sticky">
          <div className="home-hero">
            <div className="home-hero-title" ref={heroTitleRef}>My Portfolio</div>
            <div className="home-hero-sub"   ref={heroSubRef}>scroll to explore</div>
          </div>

          <div className="home-morph" ref={morphRef}>
            <div className="home-island-inner" ref={islandInnerRef}>
              <div className="home-i-cam" />
              <span className="home-i-label">My portfolio</span>
              <div className="home-i-mic" />
            </div>

            <div className="home-phone-frame" ref={phoneFrameRef}>
              <div className="home-phone-bg"      ref={lockBgRef} />
              <div className="home-phone-overlay" ref={lockOverlayRef} />

              <div className="home-phone-notch">
                <div className="home-pn-cam" /><div className="home-pn-mic" />
              </div>
              <div className="home-phone-status">
                <span className="home-status-time">now</span>
                <div className="home-status-icons">
                  <div className="home-status-dot"/><div className="home-status-dot"/><div className="home-status-dot"/>
                  <div className="home-status-bar"/>
                </div>
              </div>

              <div className="home-lock-face" ref={lockFaceRef}>
                <div className="home-lock-time" ref={timeRef}>12:00</div>
                <div className="home-lock-date">{today}</div>
              </div>
              <div className="home-swipe-hint" ref={lockSwipeRef}>
                <div className="home-swipe-arrows">
                  <div className="home-swipe-arrow"/><div className="home-swipe-arrow"/><div className="home-swipe-arrow"/>
                </div>
                <span className="home-swipe-label">scroll to unlock</span>
              </div>

              {/* ── App Grid ── */}
              <div className="home-app-grid" ref={appGridRef}>
                <div className="hag-statusbar">
                  <span className="hag-clock">Now</span>
                  <div className="hag-dots"><div className="hag-dot"/><div className="hag-dot"/><div className="hag-dot"/></div>
                </div>

                {/* ── Responsive inner layout ── */}
                <div className="hag-inner">
                  {/* PHOTO — always at top, full-width */}
                  <div className="hag-photo-row">
                    <PhotoSlideshow />
                  </div>

                  {/* WIDGETS — left col on wide screens */}
                  <div className="hag-widgets-row">
                    <CalendarWidget />
                    <EventsWidget />
                  </div>

                  {/* APP ICONS — right col on wide screens */}
                  <div className="hag-icons-section">
                    <div className="hag-icons-grid">
                      {SECTIONS.map(sec => (
                        <button key={sec.id} className="hag-icon" onClick={() => openSection(sec.id)} aria-label={`Open ${sec.label}`}>
                          <div className="hag-face" style={{background:`linear-gradient(145deg,${sec.color},${sec.color}bb)`}}>
                            {ICONS[sec.id]()}
                          </div>
                          <span className="hag-lbl">{sec.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="hag-footer">
                  <div className="hag-pgdots">
                    <div className="hag-pgdot active"/><div className="hag-pgdot"/>
                  </div>
                  <div className="hag-dock"><span className="hag-dock-lbl">tap an app</span></div>
                </div>
              </div>

              {/* Splash Screen */}
              {splashId && (
                <div className={`pss pss-splash pss-open`} style={{background: SECTIONS.find(s=>s.id===splashId)?.color}}>
                  <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100%'}}>
                    <div style={{width:'80px',height:'80px'}}>{ICONS[splashId]?.()}</div>
                  </div>
                </div>
              )}

              {/* Section Screens */}
              {SECTIONS.map(sec => (
                <div key={sec.id} className={`pss${activeId===sec.id?" pss-open":""}`}>
                  <div className="pss-hdr">
                    <button className="pss-back" onClick={() => setActiveId(null)} aria-label="Back">‹</button>
                    <div className="pss-badge" style={{background:`linear-gradient(135deg,${sec.color}99,${sec.color}44)`}}>
                      {ICONS[sec.id](sec.color)}
                    </div>
                    <span className="pss-title">{sec.label}</span>
                  </div>
                  <div className="pss-body">
                    <div className="pss-body-inner">
                      {sec.type === "about" && sec.profile && (
                        <div className="ps-about-card">
                          <div className="ps-about-top">
                            <span className="ps-about-badge">{sec.profile.location}</span>
                            <div className="ps-about-actions"><span/><span/><span/></div>
                          </div>
                          <div className="ps-about-profile">
                            <div className="ps-about-avatar">
                              <div className="ps-about-avatar-ring"/>
                              <span className="ps-about-avatar-icon">{sec.profile.name[0].toUpperCase()}</span>
                            </div>
                            <div>
                              <div className="ps-about-name">{sec.profile.name}</div>
                              <div className="ps-about-role">{sec.profile.role}</div>
                            </div>
                          </div>
                          <div className="ps-about-tagline">{sec.profile.tagline}</div>
                          <div className="ps-about-tags">
                            {sec.tags.map(t=><span key={t} className="ps-about-tag">{t}</span>)}
                          </div>
                        </div>
                      )}
                      {sec.type === "contacts" && <ContactsScreen />}
                      {sec.type === "messages" && <MessagesScreen color={sec.color} />}
                    </div>
                  </div>
                </div>
              ))}

              <div className="home-phone-home-bar" />
            </div>
          </div>

          <div className="home-scroll-cue" ref={scrollCueRef}>
            <div className="home-scroll-arr" />scroll
          </div>
        </div>
      </section>
    </>
  );
}



function MessagesScreen({ color }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [sentMessage, setSentMessage] = useState(null);

  const canSubmit = title.trim().length > 0 && message.trim().length > 0;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!canSubmit) return;

    setSentMessage({
      title: title.trim(),
      body: message.trim(),
      time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    });
    setTitle("");
    setMessage("");
  };

  return (
    <div className="msg-compose">
      <div className="msg-compose-head">
        <span className="msg-compose-chip">new message</span>
        <p className="msg-compose-copy">Write a quick title and note, then submit it from the Messages app.</p>
      </div>

      <form className="msg-compose-form" onSubmit={handleSubmit}>
        <label className="msg-field">
          <span className="msg-label">Title</span>
          <input
            className="msg-input"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Project update"
          />
        </label>

        <label className="msg-field">
          <span className="msg-label">Message</span>
          <textarea
            className="msg-input msg-textarea"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Write your message here..."
          />
        </label>

        <button
          type="submit"
          className="msg-submit"
          style={{background:`linear-gradient(135deg,${color},${color}cc)`}}
          disabled={!canSubmit}
        >
          Submit
        </button>
      </form>

      {sentMessage && (
        <div className="msg-sent-card">
          <div className="msg-sent-head">
            <span className="msg-sent-label">Sent draft</span>
            <span className="msg-sent-time">{sentMessage.time}</span>
          </div>
          <div className="msg-sent-title">{sentMessage.title}</div>
          <div className="msg-sent-body">{sentMessage.body}</div>
        </div>
      )}
    </div>
  );
}

const CONTACTS_DATA = [
  {name:"Alex Rivera",role:"Frontend Dev",color:"#4f8cff"},
  {name:"Sam Chen",role:"UI Designer",color:"#ff8c42"},
  {name:"Jordan Blake",role:"Product Manager",color:"#34c759"},
  {name:"Morgan Lee",role:"Backend Engineer",color:"#af52de"},
  {name:"Casey Kim",role:"DevOps",color:"#ff3b30"},
  {name:"Taylor Nguyen",role:"Data Scientist",color:"#ffcc00"},
  {name:"Drew Patel",role:"QA Engineer",color:"#5ac8fa"},
  {name:"Quinn Torres",role:"Scrum Master",color:"#ff6b6b"},
];

function ContactsScreen() {
  const [search, setSearch] = useState("");
  const filtered = CONTACTS_DATA.filter(c=>c.name.toLowerCase().includes(search.toLowerCase())||c.role.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{marginTop:"8px"}}>
      <div style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.10)",borderRadius:"12px",padding:"8px 12px",display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"}}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search contacts..." style={{background:"transparent",border:"none",outline:"none",fontFamily:"'Roboto',sans-serif",fontSize:"13px",color:"rgba(255,255,255,0.85)",width:"100%"}}/>
      </div>
      <div style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"16px",padding:"4px 14px"}}>
        {filtered.length===0 && <div style={{fontFamily:"'Roboto',sans-serif",fontSize:"13px",color:"rgba(255,255,255,0.3)",padding:"16px 0",textAlign:"center"}}>No contacts found</div>}
        {filtered.map(c=>(
          <div key={c.name} className="ps-contact">
            <div className="ps-contact-avatar" style={{background:`${c.color}33`,border:`1px solid ${c.color}55`}}>
              <span style={{color:c.color,fontSize:"14px",fontWeight:"700"}}>{c.name[0]}</span>
            </div>
            <div>
              <div className="ps-contact-name">{c.name}</div>
              <div className="ps-contact-role">{c.role}</div>
            </div>
            <div style={{marginLeft:"auto",display:"flex",gap:"10px"}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3-8.59A2 2 0 0 1 3.64 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.81-.81a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
