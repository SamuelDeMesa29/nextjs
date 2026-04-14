"use client";
import { useEffect, useRef, useState } from "react";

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
};

const SECTIONS = [
  {
    id: "voip",
    label: "voip",
    color: "#4f8cff",
    type: "about",
    profile: {
      name: "voip",
      role: "Voice-first experience",
      location: "Live now",
      tagline: "Fast, clear communication for modern teams.",
    },
    tags: ["calls", "chat", "real-time"],
  },
  {
    id: "sinco",
    label: "Sinco",
    color: "#ff8c42",
    type: "about",
    profile: {
      name: "Sinco",
      role: "Connected workflow",
      location: "Always syncing",
      tagline: "Smooth collaboration and smart productivity.",
    },
    tags: ["sync", "cloud", "tools"],
  },
];

const WIDGETS = [
  {
    id: "voip",
    title: "voip widget",
    detail: "Ready to connect",
    color: "#4f8cff",
  },
  {
    id: "sinco",
    title: "Sinco widget",
    detail: "Sync status active",
    color: "#ff8c42",
  },
];

function PhotoWidget() {
  return (
    <div style={{
      width:"100%",
      height:"clamp(70px, 30cqh, 140px)",
      borderRadius:"16px",
      overflow:"hidden",
      position:"relative",
      background:"linear-gradient(135deg,#1a2a4a 0%,#2d4a7a 40%,#4a6fa5 70%,#8ab4d4 100%)",
      marginBottom:"10px",
      flexShrink:0,
    }}>
      <svg viewBox="0 0 260 90" style={{width:"100%",height:"100%",position:"absolute",inset:0}}>
        <rect x="0" y="0" width="260" height="90" fill="#1c3a6e"/>
        <rect x="0" y="0" width="260" height="55" fill="#2e5fa3" opacity="0.6"/>
        <circle cx="195" cy="22" r="10" fill="#f9d77e" opacity="0.9"/>
        <circle cx="195" cy="22" r="14" fill="#f9d77e" opacity="0.2"/>
        <ellipse cx="60" cy="18" rx="22" ry="8" fill="rgba(255,255,255,0.18)"/>
        <ellipse cx="75" cy="14" rx="18" ry="7" fill="rgba(255,255,255,0.12)"/>
        <ellipse cx="160" cy="12" rx="15" ry="5" fill="rgba(255,255,255,0.10)"/>
        <ellipse cx="60" cy="72" rx="80" ry="28" fill="#2e6e3a"/>
        <ellipse cx="200" cy="75" rx="90" ry="26" fill="#357a42"/>
        <ellipse cx="130" cy="80" rx="130" ry="22" fill="#3d8a4a"/>
        <ellipse cx="40" cy="90" rx="70" ry="18" fill="#4a9e58"/>
        <ellipse cx="220" cy="90" rx="70" ry="18" fill="#4a9e58"/>
        <path d="M105 90 Q130 60 155 90" fill="#5baf6a" opacity="0.6"/>
        <ellipse cx="118" cy="68" rx="3" ry="5" fill="#1a2a1a" opacity="0.7"/>
        <circle cx="118" cy="62" r="2.5" fill="#1a2a1a" opacity="0.7"/>
        <ellipse cx="128" cy="70" rx="5" ry="3" fill="#1a2a1a" opacity="0.6"/>
        <circle cx="133" cy="67" r="2" fill="#1a2a1a" opacity="0.6"/>
        <line x1="132" y1="73" x2="132" y2="77" stroke="#1a2a1a" strokeWidth="1" opacity="0.6"/>
        <line x1="128" y1="73" x2="128" y2="77" stroke="#1a2a1a" strokeWidth="1" opacity="0.6"/>
        <path d="M118 68 Q122 66 123 68" fill="none" stroke="#fff" strokeWidth="0.8" opacity="0.5"/>
      </svg>
      <div style={{
        position:"absolute",bottom:"6px",left:"10px",
        fontFamily:"'Roboto',sans-serif",fontSize:"11px",
        fontWeight:"600",color:"rgba(255,255,255,0.9)",
        textShadow:"0 1px 4px rgba(0,0,0,0.6)",
        letterSpacing:"0.02em",
      }}>Photos</div>
    </div>
  );
}

function CalendarWidget({ today }) {
  const now = new Date();
  const month = now.toLocaleString("en-US", { month: "short" }).toUpperCase();
  const date = now.getDate();
  const year = now.getFullYear();
  const monthNum = now.getMonth();
  const firstDay = new Date(year, monthNum, 1).getDay();
  const daysInMonth = new Date(year, monthNum + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div style={{
      background:"rgba(20,20,30,0.85)",
      border:"1px solid rgba(255,255,255,0.10)",
      borderRadius:"16px",
      padding:"clamp(6px,2cqw,10px)",
      display:"flex",
      flexDirection:"column",
      gap:"4px",
    }}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"4px"}}>
        <span style={{fontFamily:"'Roboto',sans-serif",fontSize:"clamp(8px,2.5cqw,10px)",fontWeight:"700",color:"#ff3b30",letterSpacing:"0.08em"}}>{month}</span>
        <span style={{fontFamily:"'Roboto',sans-serif",fontSize:"clamp(8px,2.5cqw,10px)",color:"rgba(255,255,255,0.35)",letterSpacing:"0.06em"}}>CAL</span>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"1px",marginBottom:"2px"}}>
        {["S","M","T","W","T","F","S"].map((d,i)=>(
          <div key={i} style={{textAlign:"center",fontFamily:"'Roboto',monospace",fontSize:"clamp(6px,2cqw,7px)",color:"rgba(255,255,255,0.3)",fontWeight:"600"}}>{d}</div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"1px"}}>
        {cells.slice(0,28).map((d,i)=>(
          <div key={i} style={{
            textAlign:"center",
            fontFamily:"'Roboto',sans-serif",
            fontSize:"clamp(6px,2cqw,8px)",
            fontWeight: d===date?"700":"400",
            color: d===date?"#fff":d?"rgba(255,255,255,0.55)":"transparent",
            background: d===date?"#ff3b30":"transparent",
            borderRadius:"50%",
            width:"clamp(10px,3.5cqw,14px)",
            height:"clamp(10px,3.5cqw,14px)",
            lineHeight:"clamp(10px,3.5cqw,14px)",
            margin:"0 auto",
          }}>{d||""}</div>
        ))}
      </div>
    </div>
  );
}

function EventsWidget() {
  const now = new Date();
  const dayName = now.toLocaleString("en-US", { weekday: "long" });
  const date = now.getDate();
  const events = [
    { dot:"#ff3b30", name:"April Fools' Day", time:"All day" },
    { dot:"#4f8cff", name:"Academic advising", time:"10 – 10:30am" },
  ];
  return (
    <div style={{
      background:"rgba(20,20,30,0.85)",
      border:"1px solid rgba(255,255,255,0.10)",
      borderRadius:"16px",
      padding:"clamp(6px,2cqw,10px)",
      display:"flex",
      flexDirection:"column",
      gap:"6px",
    }}>
      <div style={{display:"flex",alignItems:"baseline",gap:"4px"}}>
        <span style={{fontFamily:"'Roboto',sans-serif",fontSize:"clamp(8px,2.5cqw,10px)",fontWeight:"700",color:"rgba(255,255,255,0.5)",textTransform:"uppercase",letterSpacing:"0.06em"}}>{dayName.toUpperCase().slice(0,3)}</span>
        <span style={{fontFamily:"'Roboto',sans-serif",fontSize:"clamp(14px,6cqw,20px)",fontWeight:"200",color:"#fff",lineHeight:"1"}}>{date}</span>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:"5px"}}>
        {events.map((ev,i)=>(
          <div key={i} style={{display:"flex",alignItems:"flex-start",gap:"6px"}}>
            <div style={{width:"3px",height:"28px",borderRadius:"2px",background:ev.dot,flexShrink:0,marginTop:"1px"}}/>
            <div style={{display:"flex",flexDirection:"column",gap:"1px",minWidth:0}}>
              <span style={{fontFamily:"'Roboto',sans-serif",fontSize:"clamp(7px,2.2cqw,9px)",fontWeight:"600",color:"rgba(255,255,255,0.85)",lineHeight:"1.2",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ev.name}</span>
              <span style={{fontFamily:"'Roboto',sans-serif",fontSize:"clamp(6px,2cqw,8px)",color:"rgba(255,255,255,0.4)"}}>{ev.time}</span>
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
  const activeSection = SECTIONS.find(s => s.id === activeId) ?? null;

  useEffect(() => {
    function lerp(a, b, t) { return a + (b - a) * t; }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function ease(t) { return t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t+2, 2)/2; }
    function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
    function easeIn(t) { return t * t * t; }

    const SCROLL_END = window.innerHeight * SCROLL_TOTAL_VH;
    let rafId = null, lastScrollY = -1;

    function update() {
      rafId = null;
      const scrollY = window.scrollY;
      if (scrollY === lastScrollY) return;
      lastScrollY = scrollY;

      const raw    = clamp(scrollY / SCROLL_END, 0, 1);
      const morphT = clamp(raw / 0.4, 0, 1);
      const em     = ease(morphT);
      const vw = window.innerWidth, vh = window.innerHeight;
      const PW = vw <= 480  ? Math.min(320, vw * 0.88)
               : vw <= 768  ? Math.min(340, vw * 0.60)
               : vw <= 1280 ? Math.min(340, vw * 0.30)
               :              Math.min(380, vw * 0.22);
      const PH = Math.min(Math.round(PW * 2.16), vh * 0.88);
      const PT = (vh - PH) / 2, PL = (vw - PW) / 2, IL = (vw - ISLAND_W) / 2;

      let targetW = PW, targetH = PH, targetT = PT, targetL = PL, targetR = 34;
      if (vw > 1280 && raw > 0.6) {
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
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      const navbar = document.querySelector(".navbar");
      if (navbar) navbar.style.opacity = "1";
    };
  }, []);

  const timeRef = useRef(null);
  useEffect(() => {
    const tick = () => {
      if (!timeRef.current) return;
      const now = new Date(), h = now.getHours(), m = String(now.getMinutes()).padStart(2, "0");
      timeRef.current.textContent = `${h % 12 || 12}:${m}`;
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <>
      <style>{`
        #home { position:relative; min-height:${SCROLL_TOTAL_VH * 100}vh; background:#050505; }
        .home-sticky { position:sticky; top:0; height:100vh; overflow:hidden; }
        .home-hero { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; pointer-events:none; }
        .home-hero-title { font-family:'Roboto',monospace; font-size:clamp(28px,5vw,52px); font-weight:500; color:#fff; letter-spacing:.04em; text-align:center; }
        .home-hero-sub { font-family:'Roboto',monospace; font-size:11px; color:rgba(255,255,255,.3); letter-spacing:.22em; text-transform:uppercase; }
        .home-scroll-cue { position:absolute; bottom:28px; left:50%; transform:translateX(-50%); font-family:'Roboto',monospace; font-size:9px; color:rgba(255,255,255,.2); letter-spacing:.2em; text-transform:uppercase; display:flex; flex-direction:column; align-items:center; gap:6px; pointer-events:none; }
        .home-scroll-arr { width:12px; height:12px; border-right:1.5px solid rgba(255,255,255,.18); border-bottom:1.5px solid rgba(255,255,255,.18); transform:rotate(45deg); animation:homeBob 1.5s infinite; }
        @keyframes homeBob { 0%,100%{transform:rotate(45deg) translateY(0)} 50%{transform:rotate(45deg) translateY(4px)} }

        .home-morph { position:fixed; background:#0a0a0a; border:1.5px solid rgba(255,255,255,.10); box-shadow:0 0 0 1px rgba(0,0,0,.7),0 24px 60px rgba(0,0,0,.8); overflow:hidden; will-change:width,height,top,left,border-radius; z-index:99; pointer-events:none; container-type:inline-size; }
        .home-island-inner { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:10px; padding:0 18px; transition:opacity .15s; }
        .home-i-cam { width:10px; height:10px; border-radius:50%; background:#1a1a1a; border:1px solid rgba(255,255,255,.08); position:relative; flex-shrink:0; }
        .home-i-cam::after { content:''; position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:5px; height:5px; border-radius:50%; background:#e03535; }
        .home-i-label { font-family:'Roboto',monospace; font-size:11px; letter-spacing:.12em; text-transform:uppercase; color:rgba(255,255,255,.45); white-space:nowrap; }
        .home-i-mic { width:8px; height:8px; border-radius:50%; background:#1a1a1a; flex-shrink:0; }

        .home-phone-frame { position:absolute; inset:0; opacity:0; overflow:hidden; border-radius:inherit; }
        .home-phone-bg { position:absolute; inset:-10% -5%; background-image:url('/lockscreen-wallpaper.png'); background-size:cover; background-position:center top; will-change:transform,filter; }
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

        /* ── App Grid ── */
        .home-app-grid {
          position:absolute; inset:0; opacity:0; pointer-events:none;
          display:flex; flex-direction:column; align-items:center;
          padding:44px clamp(12px, 6cqw, 40px) 56px;
          z-index:6; overflow-y:auto;
          background:linear-gradient(160deg,#0d1117,#0a0a12,#0d0519);
          transition: opacity 0.3s ease;
        }
        .home-app-grid::-webkit-scrollbar { display:none; }
        .home-app-grid::before { content:''; position:absolute; inset:0; background-image:url('/lockscreen-wallpaper.png'); background-size:cover; background-position:center; opacity:.12; pointer-events:none; }

        /* ── Desktop two-column layout ── */
        @container (min-width: 520px) {
          .home-app-grid {
            flex-direction: row;
            align-items: flex-start;
            justify-content: center;
            gap: clamp(24px, 4cqw, 56px);
            padding: 56px clamp(24px, 5cqw, 64px) 80px;
            overflow-y: auto;
          }
          .hag-left-col {
            flex: 0 0 clamp(200px, 36cqw, 320px);
            display: flex;
            flex-direction: column;
            gap: 0;
          }
          .hag-right-col {
            flex: 0 0 clamp(200px, 36cqw, 320px);
            display: flex;
            flex-direction: column;
            gap: 12px;
            align-items: stretch;
          }
          .hag-grid {
            grid-template-columns: repeat(4, 1fr) !important;
            max-width: 100% !important;
            gap: clamp(10px, 2cqw, 20px) clamp(8px, 1.5cqw, 16px) !important;
          }
          .home-widget-row {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            max-width: 100% !important;
          }
          .hag-ios-widgets {
            max-width: 100% !important;
          }
          .hag-cal-row {
            grid-template-columns: 1fr 1fr !important;
          }
          .hag-dock {
            left: clamp(24px, 5cqw, 64px) !important;
            right: clamp(24px, 5cqw, 64px) !important;
          }
        }

        @container (min-width: 760px) {
          .home-app-grid {
            gap: clamp(40px, 5cqw, 80px);
            padding: 64px clamp(40px, 6cqw, 100px) 80px;
          }
          .hag-left-col {
            flex: 0 0 clamp(260px, 34cqw, 380px);
          }
          .hag-right-col {
            flex: 0 0 clamp(260px, 34cqw, 380px);
          }
          .hag-grid {
            gap: clamp(14px, 2.5cqw, 28px) clamp(10px, 2cqw, 22px) !important;
          }
          .hag-face {
            width: clamp(56px, 12cqw, 72px) !important;
            height: clamp(56px, 12cqw, 72px) !important;
          }
          .home-widget {
            padding: clamp(10px, 2cqw, 16px) !important;
          }
          .home-widget-icon {
            width: clamp(38px, 8cqw, 52px) !important;
            height: clamp(38px, 8cqw, 52px) !important;
          }
        }

        .hag-left-col { width: 100%; max-width: min(260px, 88cqw); display:flex; flex-direction:column; gap:0; position:relative; z-index:7; }
        .hag-right-col { width: 100%; max-width: min(260px, 88cqw); display:flex; flex-direction:column; gap:12px; position:relative; z-index:7; }

        .hag-statusbar { position:absolute; top:28px; left:0; right:0; display:flex; align-items:center; justify-content:space-between; padding:0 20px; z-index:7; pointer-events:none; }
        .hag-clock { font-family:'Roboto',monospace; font-size:11px; color:rgba(255,255,255,.7); }
        .hag-dots { display:flex; gap:4px; }
        .hag-dot { width:5px; height:5px; border-radius:50%; background:rgba(255,255,255,.45); }

        .hag-ios-widgets { width:100%; display:flex; flex-direction:column; gap:0; }
        .hag-cal-row { display:grid; grid-template-columns:1fr 1fr; gap:8px; width:100%; }

        .hag-grid { position:relative; z-index:7; display:grid; grid-template-columns:repeat(2,1fr); gap:18px 14px; width:100%; }

        .home-widget-row { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; width:100%; position:relative; z-index:7; }
        .home-widget { display:flex; align-items:center; gap:clamp(6px,2cqw,12px); padding:clamp(8px,3cqw,12px) clamp(8px,3cqw,12px) clamp(8px,3cqw,12px) clamp(10px,3.5cqw,14px); border:1px solid rgba(255,255,255,.08); border-radius:18px; background:rgba(255,255,255,.05); backdrop-filter:blur(10px); min-width:0; }
        .home-widget-icon { width:clamp(32px,10cqw,44px); height:clamp(32px,10cqw,44px); border-radius:14px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .home-widget-body { display:flex; flex-direction:column; gap:4px; min-width:0; overflow:hidden; }
        .hw-title { font-family:'Roboto',sans-serif; font-size:clamp(9px,3cqw,12px); font-weight:700; color:#fff; text-transform:capitalize; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .hw-detail { font-family:'Roboto',sans-serif; font-size:clamp(8px,2.5cqw,10px); color:rgba(255,255,255,.65); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

        .hag-icon { display:flex; flex-direction:column; align-items:center; gap:7px; cursor:pointer; border:none; background:transparent; padding:6px; border-radius:16px; transition:transform .15s,opacity .15s; -webkit-tap-highlight-color:transparent; }
        .hag-icon:hover { transform:scale(1.08); }
        .hag-icon:active { transform:scale(.92); opacity:.85; }
        .hag-face { width:clamp(48px,16cqw,62px); height:clamp(48px,16cqw,62px); border-radius:16px; display:flex; align-items:center; justify-content:center; padding:clamp(10px,4cqw,14px); box-shadow:0 6px 20px rgba(0,0,0,.5); position:relative; overflow:hidden; }
        .hag-face::after { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,.2) 0%,transparent 60%); }
        .hag-face svg { position:relative; z-index:1; }
        .hag-lbl { font-family:'Roboto',sans-serif; font-size:clamp(9px,3cqw,11px); color:rgba(255,255,255,.85); letter-spacing:.02em; text-align:center; white-space:nowrap; text-shadow:0 1px 6px rgba(0,0,0,.8); }
        .hag-last { grid-column:2; }
        .hag-dock { position:absolute; bottom:24px; left:20px; right:20px; background:rgba(255,255,255,.07); backdrop-filter:blur(12px); border:1px solid rgba(255,255,255,.08); border-radius:22px; height:60px; display:flex; align-items:center; justify-content:center; z-index:7; }
        .hag-dock-lbl { font-family:'Roboto',monospace; font-size:10px; color:rgba(255,255,255,.22); letter-spacing:.14em; text-transform:uppercase; }
        .hag-pgdots { position:absolute; bottom:96px; left:50%; transform:translateX(-50%); display:flex; gap:5px; z-index:7; }
        .hag-pgdot { width:5px; height:5px; border-radius:50%; background:rgba(255,255,255,.22); }
        .hag-pgdot.active { background:rgba(255,255,255,.8); width:18px; border-radius:3px; }

        /* ── Section Screen ── */
        .pss {
          position:absolute; inset:0; z-index:8;
          display:flex; flex-direction:column;
          background:#090912;
          opacity:0; pointer-events:none;
          transform:translateX(100%);
          transition:opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .pss::before { content:''; position:absolute; inset:0; background-image:url('/lockscreen-wallpaper.png'); background-size:cover; opacity:.07; pointer-events:none; }
        .pss.pss-open { opacity:1; pointer-events:auto; transform:translateX(0); }
        .pss-hdr { position:relative; z-index:2; display:flex; align-items:center; gap:12px; padding:36px 18px 14px; border-bottom:1px solid rgba(255,255,255,.06); flex-shrink:0; }
        .pss-back { background:none; border:none; cursor:pointer; color:rgba(255,255,255,.55); font-size:28px; line-height:1; padding:0 4px 2px; transition:color .15s; flex-shrink:0; }
        .pss-back:hover { color:#fff; }
        .pss-badge { width:36px; height:36px; border-radius:10px; display:flex; align-items:center; justify-content:center; padding:7px; flex-shrink:0; }
        .pss-title { font-family:'Roboto',sans-serif; font-size:18px; font-weight:700; color:#fff; letter-spacing:.01em; }

        /* ── Section body: centred on wide containers ── */
        .pss-body {
          position:relative; z-index:2; flex:1; overflow-y:auto;
          padding:16px 18px 28px;
          overscroll-behavior:contain;
          display:flex; flex-direction:column; align-items:center;
        }
        .pss-body::-webkit-scrollbar { width:3px; }
        .pss-body::-webkit-scrollbar-thumb { background:rgba(255,255,255,.1); border-radius:2px; }
        .pss-body-inner {
          width:100%;
          max-width: min(520px, 90cqw);
        }

        /* ── Wide pss: side-by-side header info + content ── */
        @container (min-width: 520px) {
          .pss-hdr { padding: 36px clamp(28px, 5cqw, 60px) 18px; }
          .pss-body { padding: 24px clamp(28px, 5cqw, 60px) 40px; }
          .pss-body-inner { max-width: min(680px, 88cqw); }
          .ps-about-card { flex-direction: row; flex-wrap: wrap; gap: 20px; align-items: flex-start; }
          .ps-about-top { width: 100%; }
          .ps-about-profile { flex: 1 1 180px; }
          .ps-about-tagline { flex: 1 1 220px; }
          .ps-about-tags { width: 100%; }
          .ps-about-stats { grid-template-columns: repeat(3, minmax(0,1fr)); }
          .ps-badge-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }

        @container (min-width: 760px) {
          .pss-hdr { padding: 44px clamp(48px, 7cqw, 100px) 20px; gap: 18px; }
          .pss-body { padding: 28px clamp(48px, 7cqw, 100px) 48px; }
          .pss-body-inner { max-width: min(860px, 84cqw); }
          .ps-badge-grid { grid-template-columns: repeat(4, 1fr) !important; }
          .ps-tl { display: grid; grid-template-columns: 1fr 1fr; gap: 0 32px; }
        }

        .ps-skill { margin-bottom:16px; }
        .ps-skill-meta { display:flex; justify-content:space-between; margin-bottom:6px; }
        .ps-skill-name { font-family:'Roboto',monospace; font-size:12px; color:rgba(255,255,255,.65); letter-spacing:.07em; text-transform:uppercase; }
        .ps-skill-pct { font-family:'Roboto',monospace; font-size:12px; color:rgba(255,255,255,.32); }
        .ps-skill-track { height:5px; background:rgba(255,255,255,.07); border-radius:5px; overflow:hidden; }
        .ps-skill-fill { height:100%; border-radius:5px; }

        .ps-card { background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.07); border-radius:14px; padding:14px 16px; margin-bottom:12px; }
        .ps-card-title { font-family:'Roboto',sans-serif; font-size:15px; font-weight:700; color:#fff; margin-bottom:5px; }
        .ps-card-desc { font-family:'Roboto',sans-serif; font-size:12px; color:rgba(255,255,255,.42); line-height:1.55; margin-bottom:10px; }
        .ps-tags { display:flex; flex-wrap:wrap; gap:5px; }
        .ps-tag { font-family:'Roboto',monospace; font-size:10px; color:rgba(255,255,255,.44); background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.08); border-radius:5px; padding:2px 7px; }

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
        .ps-about-location { font-family:'Roboto',sans-serif; font-size:11px; color:rgba(255,255,255,.42); margin-top:2px; }
        .ps-about-tagline { font-family:'Roboto',sans-serif; font-size:13px; line-height:1.7; color:rgba(255,255,255,.72); }
        .ps-about-tags { display:flex; flex-wrap:wrap; gap:8px; }
        .ps-about-tag { font-family:'Roboto',monospace; font-size:10px; color:#fff; background:rgba(79,140,255,.15); border:1px solid rgba(79,140,255,.25); border-radius:999px; padding:6px 10px; }

        .ps-about-stats { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:10px; }
        .ps-about-stat { background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.08); border-radius:16px; padding:12px; text-align:center; }
        .ps-about-stat-value { font-family:'Roboto',sans-serif; font-size:16px; font-weight:700; color:#fff; }
        .ps-about-stat-label { font-family:'Roboto',monospace; font-size:9px; color:rgba(255,255,255,.45); letter-spacing:.14em; text-transform:uppercase; margin-top:4px; }

        .ps-tl { padding-left:20px; border-left:1px solid rgba(255,255,255,.09); }
        .ps-tl-item { position:relative; padding-bottom:20px; }
        .ps-tl-dot { position:absolute; left:-24px; top:5px; width:10px; height:10px; border-radius:50%; border:2px solid; background:#090912; }
        .ps-tl-role { font-family:'Roboto',sans-serif; font-size:15px; font-weight:700; color:#fff; }
        .ps-tl-co { font-family:'Roboto',monospace; font-size:11px; color:rgba(255,255,255,.35); letter-spacing:.07em; margin-top:2px; }
        .ps-tl-period { display:inline-block; font-family:'Roboto',monospace; font-size:10px; letter-spacing:.07em; border-radius:5px; padding:2px 8px; margin:6px 0; border:1px solid rgba(255,255,255,.1); background:rgba(255,255,255,.04); }
        .ps-tl-desc { font-family:'Roboto',sans-serif; font-size:12px; color:rgba(255,255,255,.38); line-height:1.55; }

        .ps-edu { background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.07); border-radius:14px; padding:14px 16px; margin-bottom:12px; }
        .ps-edu-deg { font-family:'Roboto',sans-serif; font-size:15px; font-weight:700; color:#fff; }
        .ps-edu-school { font-family:'Roboto',sans-serif; font-size:12px; color:rgba(255,255,255,.38); margin-top:4px; }
        .ps-edu-meta { display:flex; gap:12px; margin-top:8px; align-items:center; }
        .ps-edu-year { font-family:'Roboto',monospace; font-size:11px; color:rgba(255,255,255,.3); }
        .ps-edu-gpa { font-family:'Roboto',monospace; font-size:11px; }

        .ps-badge-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
        .ps-badge { background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.07); border-radius:14px; padding:12px 14px; position:relative; overflow:hidden; }
        .ps-badge-glow { position:absolute; top:0; left:0; right:0; height:2px; opacity:.55; }
        .ps-badge-ico { width:24px; height:24px; margin-bottom:8px; }
        .ps-badge-name { font-family:'Roboto',sans-serif; font-size:12px; font-weight:700; color:#fff; line-height:1.3; margin-bottom:4px; }
        .ps-badge-issuer { font-family:'Roboto',monospace; font-size:9px; color:rgba(255,255,255,.3); letter-spacing:.1em; text-transform:uppercase; }
        .pss-splash { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:0; }
        .splash-icon { animation:splashBounce 0.6s ease-out; }
        .splash-title { animation:fadeInUp 0.6s ease-out 0.2s both; }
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

              {/* ── App Grid Home Screen ── */}
              <div className="home-app-grid" ref={appGridRef}>
                <div className="hag-statusbar">
                  <span className="hag-clock">Now</span>
                  <div className="hag-dots"><div className="hag-dot"/><div className="hag-dot"/><div className="hag-dot"/></div>
                </div>

                {/* LEFT COLUMN: iOS-style widgets */}
                <div className="hag-left-col">
                  <PhotoWidget />
                  <div className="hag-cal-row">
                    <CalendarWidget />
                    <EventsWidget />
                  </div>
                </div>

                {/* RIGHT COLUMN: widget row + app icons */}
                <div className="hag-right-col">
                  <div className="home-widget-row">
                    {WIDGETS.map(widget => (
                      <div key={widget.id} className="home-widget" style={{borderColor: widget.color}}>
                        <div className="home-widget-icon" style={{background:`${widget.color}22`}}>
                          {ICONS[widget.id]("rgba(255,255,255,0.92)")}
                        </div>
                        <div className="home-widget-body">
                          <div className="hw-title">{widget.title}</div>
                          <div className="hw-detail">{widget.detail}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="hag-grid">
                    {SECTIONS.slice(0, 4).map(sec => (
                      <button key={sec.id} className="hag-icon" onClick={() => {
                        setSplashId(sec.id);
                        setTimeout(() => {
                          setActiveId(sec.id);
                          setSplashId(null);
                        }, 600);
                      }} aria-label={`Open ${sec.label}`}>
                        <div className="hag-face" style={{background: `linear-gradient(145deg, ${sec.color}, ${sec.color}bb)`}}>
                          {ICONS[sec.id]("rgba(255,255,255,0.92)")}
                        </div>
                        <span className="hag-lbl">{sec.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="hag-pgdots">
                  <div className="hag-pgdot active"/><div className="hag-pgdot"/>
                </div>
                <div className="hag-dock"><span className="hag-dock-lbl">tap an app</span></div>
              </div>

              {/* Splash Screen */}
              {splashId && (
                <div className={`pss pss-splash${splashId ? " pss-open" : ""}`} style={{background: SECTIONS.find(s=>s.id===splashId)?.color}}>
                  <div style={{display:'flex', alignItems:'center', justifyContent:'center', height:'100%'}}>
                    <div style={{width:'80px', height:'80px'}}>
                      {ICONS[splashId]?.('white')}
                    </div>
                  </div>
                </div>
              )}

              {/* ── Section Screens ── */}
              {SECTIONS.map(sec => (
                <div key={sec.id} className={`pss${activeId === sec.id ? " pss-open" : ""}`}>
                  <div className="pss-hdr">
                    <button className="pss-back" onClick={() => setActiveId(null)} aria-label="Back">‹</button>
                    <div className="pss-badge" style={{background:`linear-gradient(135deg,${sec.color}99,${sec.color}44)`}}>
                      {ICONS[sec.id](sec.color)}
                    </div>
                    <span className="pss-title">{sec.label}</span>
                  </div>

                  <div className="pss-body">
                    <div className="pss-body-inner">
                      {sec.type === "bars" && sec.items.map(s => (
                        <div key={s.name} className="ps-skill">
                          <div className="ps-skill-meta">
                            <span className="ps-skill-name">{s.name}</span>
                            <span className="ps-skill-pct">{s.level}%</span>
                          </div>
                          <div className="ps-skill-track">
                            <div className="ps-skill-fill" style={{width:`${s.level}%`, background:`linear-gradient(to right,${sec.color},${sec.color}66)`}} />
                          </div>
                        </div>
                      ))}

                      {sec.type === "cards" && sec.items.map(p => (
                        <div key={p.title} className="ps-card">
                          <div className="ps-card-title">{p.title}</div>
                          <div className="ps-card-desc">{p.desc}</div>
                          <div className="ps-tags">{p.tags.map(t => <span key={t} className="ps-tag">{t}</span>)}</div>
                        </div>
                      ))}

                      {sec.type === "timeline" && (
                        <div className="ps-tl">
                          {sec.items.map(e => (
                            <div key={e.role} className="ps-tl-item">
                              <div className="ps-tl-dot" style={{borderColor:sec.color, boxShadow:`0 0 6px ${sec.color}55`}} />
                              <div className="ps-tl-role">{e.role}</div>
                              <div className="ps-tl-co">{e.co}</div>
                              <div className="ps-tl-period" style={{color:sec.color}}>{e.period}</div>
                              <div className="ps-tl-desc">{e.desc}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {sec.type === "education" && sec.items.map(e => (
                        <div key={e.degree} className="ps-edu" style={{borderLeft:`3px solid ${sec.color}`}}>
                          <div className="ps-edu-deg">{e.degree}</div>
                          <div className="ps-edu-school">{e.school}</div>
                          <div className="ps-edu-meta">
                            <span className="ps-edu-year">{e.year}</span>
                            {e.gpa && <span className="ps-edu-gpa" style={{color:sec.color}}>GPA {e.gpa}</span>}
                          </div>
                        </div>
                      ))}

                      {sec.type === "badges" && (
                        <div className="ps-badge-grid">
                          {sec.items.map(c => (
                            <div key={c.name} className="ps-badge">
                              <div className="ps-badge-glow" style={{background:`linear-gradient(to right,${sec.color},transparent)`}} />
                              <div className="ps-badge-ico">{ICONS[sec.id](sec.color)}</div>
                              <div className="ps-badge-name">{c.name}</div>
                              <div className="ps-badge-issuer">{c.issuer}</div>
                              <div className="ps-badge-year" style={{color:sec.color}}>{c.year}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {sec.type === "about" && sec.profile && (
                        <div className="ps-about-card">
                          <div className="ps-about-top">
                            <span className="ps-about-badge">{sec.profile.location}</span>
                            <div className="ps-about-actions">
                              <span/><span/><span/>
                            </div>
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
                            {sec.tags.map(t => <span key={t} className="ps-about-tag">{t}</span>)}
                          </div>
                        </div>
                      )}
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