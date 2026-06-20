import { useState, useEffect, useCallback, useRef } from "react";

/* ── LIVE SCORES BACKEND ────────────────────────────────────────
   TheSportsDB free public API. Key "3" is TheSportsDB's official
   published test/dev key — no signup required, works from any
   browser via CORS. https://www.thesportsdb.com/free_sports_api
──────────────────────────────────────────────────────────────── */
const TSDB_KEY = "3";
const TSDB_BASE = `https://www.thesportsdb.com/api/v1/json/${TSDB_KEY}`;

/* ── GOOGLE ADSENSE ──────────────────────────────────────────────
   Real publisher ID. No slot ID was supplied, so manual ad units
   fall back to a labelled placeholder until one is added below.
──────────────────────────────────────────────────────────────── */
const ADSENSE_CLIENT = "ca-pub-9387445023303588";
const ADSENSE_SLOT    = "XXXXXXXXXX"; // ← add your ad-unit slot ID here

function useAdSense() {
  useEffect(() => {
    if (document.getElementById("adsbygoogle-js")) return;
    const s = document.createElement("script");
    s.id = "adsbygoogle-js";
    s.async = true;
    s.crossOrigin = "anonymous";
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
    document.head.appendChild(s);
  }, []);
}

function AdUnit({ slot = ADSENSE_SLOT, style = {} }) {
  const ref = useRef(null);
  const hasSlot = slot && slot !== "XXXXXXXXXX";

  useEffect(() => {
    if (!hasSlot) return;
    try {
      if (ref.current && ref.current.offsetWidth > 0) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch { /* AdSense script not ready yet */ }
  }, [hasSlot]);

  if (!hasSlot) {
    return (
      <div style={{
        background:"#0a1c2e", border:"1px dashed #1d3a55", borderRadius:8,
        display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
        padding:"10px", minHeight:64, ...style,
      }}>
        <span style={{ fontSize:9, color:"#3d6580", fontWeight:700, letterSpacing:"1px" }}>GOOGLE ADSENSE</span>
        <span style={{ fontSize:9, color:"#5c8aa8", marginTop:3 }}>Add an ad-unit slot ID to activate</span>
      </div>
    );
  }
  return (
    <div style={{ overflow:"hidden", ...style }}>
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display:"block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}

const C = {
  bg:"#030c14",panel:"#061523",card:"#091e30",cardH:"#0c2438",
  b:"#133248",green:"#00e676",gd:"#00e67620",gold:"#f5c518",
  yd:"#f5c51820",red:"#ff2d55",rd:"#ff2d5522",sky:"#38bdf8",
  txt:"#dff0fb",sub:"#5c8aa8",dim:"#071220",
};

/* ── VERIFIED RESULTS (Jun 11 – Jun 18, 2026) ─────────────────── */
const RESULTS = [
  {id:1, dt:0,date:"Jun 11",time:"15:00",gr:"A",h:"Mexico",       hf:"🇲🇽",a:"South Africa", af:"🇿🇦",hg:2,ag:0,st:"FT",venue:"Estadio Azteca, Mexico City"},
  {id:2, dt:0,date:"Jun 11",time:"22:00",gr:"A",h:"South Korea",  hf:"🇰🇷",a:"Czechia",       af:"🇨🇿",hg:2,ag:1,st:"FT",venue:"Estadio Akron, Guadalajara"},
  {id:3, dt:1,date:"Jun 12",time:"15:00",gr:"B",h:"Canada",       hf:"🇨🇦",a:"Bosnia-Herz.", af:"🇧🇦",hg:1,ag:1,st:"FT",venue:"BMO Field, Toronto"},
  {id:4, dt:1,date:"Jun 12",time:"21:00",gr:"D",h:"USA",          hf:"🇺🇸",a:"Paraguay",      af:"🇵🇾",hg:4,ag:1,st:"FT",venue:"SoFi Stadium, Los Angeles"},
  {id:5, dt:2,date:"Jun 13",time:"15:00",gr:"B",h:"Qatar",        hf:"🇶🇦",a:"Switzerland",   af:"🇨🇭",hg:1,ag:1,st:"FT",venue:"Levi's Stadium, Santa Clara"},
  {id:6, dt:2,date:"Jun 13",time:"18:00",gr:"C",h:"Brazil",       hf:"🇧🇷",a:"Morocco",       af:"🇲🇦",hg:1,ag:1,st:"FT",venue:"MetLife Stadium, New Jersey"},
  {id:7, dt:2,date:"Jun 13",time:"21:00",gr:"C",h:"Haiti",        hf:"🇭🇹",a:"Scotland",      af:"SCO",hg:0,ag:1,st:"FT",venue:"Gillette Stadium, Boston"},
  {id:8, dt:3,date:"Jun 14",time:"12:00",gr:"D",h:"Australia",    hf:"🇦🇺",a:"Türkiye",       af:"🇹🇷",hg:2,ag:0,st:"FT",venue:"BC Place, Vancouver"},
  {id:9, dt:3,date:"Jun 14",time:"15:00",gr:"E",h:"Germany",      hf:"🇩🇪",a:"Curaçao",       af:"🇨🇼",hg:7,ag:1,st:"FT",venue:"AT&T Stadium, Dallas"},
  {id:10,dt:3,date:"Jun 14",time:"18:00",gr:"F",h:"Netherlands",  hf:"🇳🇱",a:"Japan",         af:"🇯🇵",hg:2,ag:2,st:"FT",venue:"Lincoln Financial, Philadelphia"},
  {id:11,dt:3,date:"Jun 14",time:"18:00",gr:"E",h:"Ivory Coast",  hf:"🇨🇮",a:"Ecuador",       af:"🇪🇨",hg:1,ag:0,st:"FT",venue:"Lincoln Financial, Philadelphia"},
  {id:12,dt:3,date:"Jun 14",time:"22:00",gr:"F",h:"Sweden",       hf:"🇸🇪",a:"Tunisia",       af:"🇹🇳",hg:5,ag:1,st:"FT",venue:"Estadio Akron, Guadalajara"},
  {id:13,dt:4,date:"Jun 15",time:"12:00",gr:"H",h:"Spain",        hf:"🇪🇸",a:"Cape Verde",    af:"🇨🇻",hg:0,ag:0,st:"FT",venue:"Mercedes-Benz Stadium, Atlanta"},
  {id:14,dt:4,date:"Jun 15",time:"15:00",gr:"G",h:"Belgium",      hf:"🇧🇪",a:"Egypt",         af:"🇪🇬",hg:1,ag:1,st:"FT",venue:"Lumen Field, Seattle"},
  {id:15,dt:4,date:"Jun 15",time:"18:00",gr:"H",h:"Saudi Arabia", hf:"🇸🇦",a:"Uruguay",       af:"🇺🇾",hg:1,ag:1,st:"FT",venue:"Hard Rock Stadium, Miami"},
  {id:16,dt:4,date:"Jun 15",time:"21:00",gr:"G",h:"Iran",         hf:"🇮🇷",a:"New Zealand",   af:"🇳🇿",hg:2,ag:2,st:"FT",venue:"SoFi Stadium, Los Angeles"},
  {id:17,dt:5,date:"Jun 16",time:"15:00",gr:"I",h:"France",       hf:"🇫🇷",a:"Senegal",       af:"🇸🇳",hg:3,ag:1,st:"FT",venue:"MetLife Stadium, New Jersey"},
  {id:18,dt:5,date:"Jun 16",time:"18:00",gr:"I",h:"Norway",       hf:"🇳🇴",a:"Iraq",          af:"🇮🇶",hg:4,ag:1,st:"FT",venue:"Gillette Stadium, Boston"},
  {id:19,dt:5,date:"Jun 16",time:"21:00",gr:"J",h:"Argentina",    hf:"🇦🇷",a:"Algeria",       af:"🇩🇿",hg:3,ag:0,st:"FT",venue:"Arrowhead Stadium, Kansas City"},
  {id:20,dt:5,date:"Jun 16",time:"23:00",gr:"J",h:"Austria",      hf:"🇦🇹",a:"Jordan",        af:"🇯🇴",hg:2,ag:0,st:"FT",venue:"Levi's Stadium, Santa Clara"},
  {id:21,dt:6,date:"Jun 17",time:"18:00",gr:"K",h:"Portugal",     hf:"🇵🇹",a:"DR Congo",      af:"🇨🇩",hg:1,ag:1,st:"FT",venue:"NRG Stadium, Houston"},
  {id:22,dt:6,date:"Jun 17",time:"21:00",gr:"K",h:"Colombia",     hf:"🇨🇴",a:"Uzbekistan",    af:"🇺🇿",hg:3,ag:1,st:"FT",venue:"Estadio Azteca, Mexico City"},
  {id:23,dt:6,date:"Jun 17",time:"21:00",gr:"L",h:"England",      hf:"CRO",a:"Croatia",       af:"🇭🇷",hg:4,ag:2,st:"FT",venue:"AT&T Stadium, Dallas"},
  {id:24,dt:6,date:"Jun 17",time:"21:00",gr:"L",h:"Ghana",        hf:"🇬🇭",a:"Panama",        af:"🇵🇦",hg:1,ag:0,st:"FT",venue:"BMO Field, Toronto"},
  {id:25,dt:7,date:"Jun 18",time:"12:00",gr:"A",h:"Czechia",      hf:"🇨🇿",a:"South Africa",  af:"🇿🇦",hg:1,ag:1,st:"FT",venue:"Mercedes-Benz Stadium, Atlanta"},
  {id:26,dt:7,date:"Jun 18",time:"15:00",gr:"B",h:"Switzerland",  hf:"🇨🇭",a:"Bosnia-Herz.", af:"🇧🇦",hg:4,ag:1,st:"FT",venue:"Lumen Field, Seattle"},
  {id:27,dt:7,date:"Jun 18",time:"18:00",gr:"B",h:"Canada",       hf:"🇨🇦",a:"Qatar",         af:"🇶🇦",hg:2,ag:1,st:"FT",venue:"BC Place, Vancouver"},
  {id:28,dt:7,date:"Jun 18",time:"21:00",gr:"A",h:"Mexico",       hf:"🇲🇽",a:"South Korea",   af:"🇰🇷",hg:1,ag:1,st:"FT",venue:"Estadio Akron, Guadalajara"},
];

/* ── TODAY (Jun 19) — overlaid with live data when available ──── */
const TODAY = [
  {id:29,dt:8,date:"Jun 19",time:"15:00",gr:"D",h:"USA",      hf:"🇺🇸",a:"Australia",af:"🇦🇺",hg:null,ag:null,st:"NS",venue:"Lumen Field, Seattle"},
  {id:30,dt:8,date:"Jun 19",time:"18:00",gr:"C",h:"Scotland", hf:"MRC",a:"Morocco",  af:"🇲🇦",hg:null,ag:null,st:"NS",venue:"Gillette Stadium, Boston"},
  {id:31,dt:8,date:"Jun 19",time:"21:00",gr:"C",h:"Brazil",   hf:"🇧🇷",a:"Haiti",    af:"🇭🇹",hg:null,ag:null,st:"NS",venue:"Lincoln Financial, Philadelphia"},
  {id:32,dt:8,date:"Jun 19",time:"23:00",gr:"D",h:"Türkiye",  hf:"🇹🇷",a:"Paraguay", af:"🇵🇾",hg:null,ag:null,st:"NS",venue:"Levi's Stadium, Santa Clara"},
];

/* ── UPCOMING (Jun 20+) ─────────────────────────────────────────── */
const UPCOMING = [
  {id:33,dt:9, date:"Jun 20",time:"13:00",gr:"F",h:"Netherlands",hf:"🇳🇱",a:"Sweden",      af:"🇸🇪",venue:"NRG Stadium, Houston"},
  {id:34,dt:9, date:"Jun 20",time:"16:00",gr:"E",h:"Germany",    hf:"🇩🇪",a:"Ivory Coast", af:"🇨🇮",venue:"BMO Field, Toronto"},
  {id:35,dt:9, date:"Jun 20",time:"20:00",gr:"E",h:"Ecuador",    hf:"🇪🇨",a:"Curaçao",     af:"🇨🇼",venue:"Arrowhead Stadium, Kansas City"},
  {id:36,dt:9, date:"Jun 20",time:"23:00",gr:"F",h:"Tunisia",    hf:"🇹🇳",a:"Japan",       af:"🇯🇵",venue:"Estadio Akron, Guadalajara"},
  {id:37,dt:10,date:"Jun 21",time:"12:00",gr:"H",h:"Spain",      hf:"🇪🇸",a:"Saudi Arabia",af:"🇸🇦",venue:"Mercedes-Benz Stadium, Atlanta"},
  {id:38,dt:10,date:"Jun 21",time:"15:00",gr:"G",h:"Belgium",    hf:"🇧🇪",a:"Iran",        af:"🇮🇷",venue:"SoFi Stadium, Los Angeles"},
  {id:39,dt:10,date:"Jun 21",time:"18:00",gr:"H",h:"Uruguay",    hf:"🇺🇾",a:"Cape Verde",  af:"🇨🇻",venue:"Hard Rock Stadium, Miami"},
  {id:40,dt:10,date:"Jun 21",time:"21:00",gr:"G",h:"New Zealand",hf:"🇳🇿",a:"Egypt",       af:"🇪🇬",venue:"BC Place, Vancouver"},
];

const ALL = [...RESULTS, ...TODAY, ...UPCOMING];

/* ── STANDINGS (computed from verified results through Jun 18) ── */
const STND = {
  A:[{f:"🇲🇽",n:"Mexico",      p:2,w:1,d:1,l:0,gf:3,ga:1,gd:2, pts:4},
     {f:"🇰🇷",n:"South Korea", p:2,w:1,d:1,l:0,gf:3,ga:2,gd:1, pts:4},
     {f:"🇨🇿",n:"Czechia",     p:2,w:0,d:1,l:1,gf:2,ga:3,gd:-1,pts:1},
     {f:"🇿🇦",n:"South Africa",p:2,w:0,d:1,l:1,gf:1,ga:3,gd:-2,pts:1}],
  B:[{f:"🇨🇭",n:"Switzerland", p:2,w:1,d:1,l:0,gf:5,ga:2,gd:3, pts:4},
     {f:"🇨🇦",n:"Canada",      p:2,w:1,d:1,l:0,gf:3,ga:2,gd:1, pts:4},
     {f:"🇶🇦",n:"Qatar",       p:2,w:0,d:1,l:1,gf:2,ga:3,gd:-1,pts:1},
     {f:"🇧🇦",n:"Bosnia-Herz.",p:2,w:0,d:1,l:1,gf:2,ga:5,gd:-3,pts:1}],
  C:[{f:"SCO",n:"Scotland",    p:1,w:1,d:0,l:0,gf:1,ga:0,gd:1, pts:3},
     {f:"🇧🇷",n:"Brazil",      p:1,w:0,d:1,l:0,gf:1,ga:1,gd:0, pts:1},
     {f:"🇲🇦",n:"Morocco",     p:1,w:0,d:1,l:0,gf:1,ga:1,gd:0, pts:1},
     {f:"🇭🇹",n:"Haiti",       p:1,w:0,d:0,l:1,gf:0,ga:1,gd:-1,pts:0}],
  D:[{f:"🇺🇸",n:"USA",         p:1,w:1,d:0,l:0,gf:4,ga:1,gd:3, pts:3},
     {f:"🇦🇺",n:"Australia",   p:1,w:1,d:0,l:0,gf:2,ga:0,gd:2, pts:3},
     {f:"🇹🇷",n:"Türkiye",     p:1,w:0,d:0,l:1,gf:0,ga:2,gd:-2,pts:0},
     {f:"🇵🇾",n:"Paraguay",    p:1,w:0,d:0,l:1,gf:1,ga:4,gd:-3,pts:0}],
  E:[{f:"🇩🇪",n:"Germany",     p:1,w:1,d:0,l:0,gf:7,ga:1,gd:6, pts:3},
     {f:"🇨🇮",n:"Ivory Coast", p:1,w:1,d:0,l:0,gf:1,ga:0,gd:1, pts:3},
     {f:"🇪🇨",n:"Ecuador",     p:1,w:0,d:0,l:1,gf:0,ga:1,gd:-1,pts:0},
     {f:"🇨🇼",n:"Curaçao",     p:1,w:0,d:0,l:1,gf:1,ga:7,gd:-6,pts:0}],
  F:[{f:"🇸🇪",n:"Sweden",      p:1,w:1,d:0,l:0,gf:5,ga:1,gd:4, pts:3},
     {f:"🇳🇱",n:"Netherlands", p:1,w:0,d:1,l:0,gf:2,ga:2,gd:0, pts:1},
     {f:"🇯🇵",n:"Japan",       p:1,w:0,d:1,l:0,gf:2,ga:2,gd:0, pts:1},
     {f:"🇹🇳",n:"Tunisia",     p:1,w:0,d:0,l:1,gf:1,ga:5,gd:-4,pts:0}],
  G:[{f:"🇧🇪",n:"Belgium",     p:1,w:0,d:1,l:0,gf:1,ga:1,gd:0, pts:1},
     {f:"🇪🇬",n:"Egypt",       p:1,w:0,d:1,l:0,gf:1,ga:1,gd:0, pts:1},
     {f:"🇮🇷",n:"Iran",        p:1,w:0,d:1,l:0,gf:2,ga:2,gd:0, pts:1},
     {f:"🇳🇿",n:"New Zealand", p:1,w:0,d:1,l:0,gf:2,ga:2,gd:0, pts:1}],
  H:[{f:"🇪🇸",n:"Spain",       p:1,w:0,d:1,l:0,gf:0,ga:0,gd:0, pts:1},
     {f:"🇨🇻",n:"Cape Verde",  p:1,w:0,d:1,l:0,gf:0,ga:0,gd:0, pts:1},
     {f:"🇸🇦",n:"Saudi Arabia",p:1,w:0,d:1,l:0,gf:1,ga:1,gd:0, pts:1},
     {f:"🇺🇾",n:"Uruguay",     p:1,w:0,d:1,l:0,gf:1,ga:1,gd:0, pts:1}],
  I:[{f:"🇫🇷",n:"France",      p:1,w:1,d:0,l:0,gf:3,ga:1,gd:2, pts:3},
     {f:"🇳🇴",n:"Norway",      p:1,w:1,d:0,l:0,gf:4,ga:1,gd:3, pts:3},
     {f:"🇸🇳",n:"Senegal",     p:1,w:0,d:0,l:1,gf:1,ga:3,gd:-2,pts:0},
     {f:"🇮🇶",n:"Iraq",        p:1,w:0,d:0,l:1,gf:1,ga:4,gd:-3,pts:0}],
  J:[{f:"🇦🇷",n:"Argentina",   p:1,w:1,d:0,l:0,gf:3,ga:0,gd:3, pts:3},
     {f:"🇦🇹",n:"Austria",     p:1,w:1,d:0,l:0,gf:2,ga:0,gd:2, pts:3},
     {f:"🇩🇿",n:"Algeria",     p:1,w:0,d:0,l:1,gf:0,ga:3,gd:-3,pts:0},
     {f:"🇯🇴",n:"Jordan",      p:1,w:0,d:0,l:1,gf:0,ga:2,gd:-2,pts:0}],
  K:[{f:"🇨🇴",n:"Colombia",    p:1,w:1,d:0,l:0,gf:3,ga:1,gd:2, pts:3},
     {f:"🇵🇹",n:"Portugal",    p:1,w:0,d:1,l:0,gf:1,ga:1,gd:0, pts:1},
     {f:"🇨🇩",n:"DR Congo",    p:1,w:0,d:1,l:0,gf:1,ga:1,gd:0, pts:1},
     {f:"🇺🇿",n:"Uzbekistan",  p:1,w:0,d:0,l:1,gf:1,ga:3,gd:-2,pts:0}],
  L:[{f:"ENG",n:"England",     p:1,w:1,d:0,l:0,gf:4,ga:2,gd:2, pts:3},
     {f:"🇬🇭",n:"Ghana",       p:1,w:1,d:0,l:0,gf:1,ga:0,gd:1, pts:3},
     {f:"🇭🇷",n:"Croatia",     p:1,w:0,d:0,l:1,gf:2,ga:4,gd:-2,pts:0},
     {f:"🇵🇦",n:"Panama",      p:1,w:0,d:0,l:1,gf:0,ga:1,gd:-1,pts:0}],
};

const NEWS_FB = [
  {h:"England 4-2 Croatia: Kane brace powers historic World Cup start",  s:"Harry Kane scores twice as the Three Lions beat Croatia 4-2 in Dallas.",                       src:"ESPN",       ago:"1d ago"},
  {h:"Canada 2-1 Qatar: first ever World Cup win for the hosts' neighbour",s:"Jonathan David's late winner gives Canada their first World Cup victory in history.",          src:"Yahoo Sports",ago:"20h ago"},
  {h:"Mexico 1-1 South Korea: hosts held in Guadalajara thriller",        s:"Mexico drop points for the first time as South Korea fight back from behind.",                 src:"AFP",        ago:"19h ago"},
  {h:"Switzerland 4-1 Bosnia: Manzambi double seals Group B top spot",    s:"Johan Manzambi's brace caps a dominant Swiss display to lead Group B after two rounds.",       src:"UEFA.com",   ago:"1d ago"},
  {h:"USA vs Australia: Group D top spot on the line in Seattle today",  s:"Pulisic and Balogun start as the USMNT face the Socceroos in a winner-takes-all clash.",       src:"ESPN",       ago:"2h ago"},
  {h:"Brazil vs Haiti tonight: Vinicius starts for title favourites",     s:"Brazil face Haiti in Philadelphia, needing a win to keep pace with leaders Scotland.",         src:"BBC Sport",  ago:"3h ago"},
  {h:"Colombia 3-1 Uzbekistan: James Rodriguez stars at Estadio Azteca",  s:"Colombia's tournament favourites deliver an emphatic display in Mexico City.",                 src:"Reuters",    ago:"2d ago"},
  {h:"Portugal 1-1 DR Congo: Wissa header stuns Ronaldo's side",         s:"Yoane Wissa's header earns DR Congo a stunning draw in Houston.",                              src:"FIFA.com",   ago:"2d ago"},
];

const SCR_FB = [
  {n:"Cristiano Ronaldo", t:"Portugal",  f:"🇵🇹", g:135},
  {n:"Lionel Messi",      t:"Argentina", f:"🇦🇷", g:109},
  {n:"Harry Kane",        t:"England",   f:"ENG",  g:72},
  {n:"Mohamed Salah",     t:"Egypt",     f:"🇪🇬", g:52},
  {n:"Kylian Mbappé",     t:"France",    f:"🇫🇷", g:52},
  {n:"Sadio Mané",        t:"Senegal",   f:"🇸🇳", g:38},
  {n:"Erling Haaland",    t:"Norway",    f:"🇳🇴", g:34},
  {n:"Hirving Lozano",    t:"Mexico",    f:"🇲🇽", g:35},
  {n:"Julián Álvarez",    t:"Argentina", f:"🇦🇷", g:26},
  {n:"Vinicius Jr.",      t:"Brazil",    f:"🇧🇷", g:18},
  {n:"Bukayo Saka",       t:"England",   f:"ENG",  g:18},
  {n:"Lamine Yamal",      t:"Spain",     f:"🇪🇸", g:9},
];

/* ═══════════════════════════════════════════════
   HOOKS
═══════════════════════════════════════════════ */
function useClock() {
  const [t, setT] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000); return () => clearInterval(i); }, []);
  return t;
}

/* Normalize team names so static data lines up with TheSportsDB names */
function normTeam(name) {
  if (!name) return "";
  return name.toLowerCase()
    .replace(/republic of ireland/g, "ireland")
    .replace(/usa|united states/g, "usa")
    .replace(/[^a-z0-9]/g, "");
}

/* TheSportsDB free API: today's soccer fixtures, filtered to World Cup.
   Public test key "3" — documented free dev key, no signup needed. */
function useLiveScores() {
  const [liveMap, setLiveMap] = useState({});
  const [conn, setConn]       = useState("connecting");
  const [ts, setTs]           = useState(null);

  const poll = useCallback(async () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const r = await fetch(`${TSDB_BASE}/eventsday.php?d=${today}&s=Soccer`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = await r.json();
      const events = Array.isArray(data?.events) ? data.events : [];
      const wc = events.filter(e => (e.strLeague || "").toLowerCase().includes("world cup"));

      const map = {};
      let anyLive = false;
      wc.forEach(e => {
        const hKey = normTeam(e.strHomeTeam);
        const aKey = normTeam(e.strAwayTeam);
        const status = (e.strStatus || e.strProgress || "").toUpperCase();
        let st = "NS", min = null;
        if (status.includes("FT") || status.includes("FINISHED") || status.includes("MATCH FINISHED")) st = "FT";
        else if (status.includes("HT") || status.includes("HALF TIME")) st = "HT";
        else if (/^\d+/.test(status) || status.includes("1H") || status.includes("2H") || status.includes("LIVE")) {
          st = "LIVE"; const m = status.match(/\d+/); min = m ? m[0] : null; anyLive = true;
        }
        map[`${hKey}|${aKey}`] = {
          hg: e.intHomeScore !== null && e.intHomeScore !== undefined ? Number(e.intHomeScore) : null,
          ag: e.intAwayScore !== null && e.intAwayScore !== undefined ? Number(e.intAwayScore) : null,
          st, min,
        };
      });

      setLiveMap(map);
      setTs(new Date());
      setConn(anyLive ? "live" : "ok");
    } catch {
      setConn("err");
    }
  }, []);

  useEffect(() => { poll(); const i = setInterval(poll, 60000); return () => clearInterval(i); }, [poll]);
  return { liveMap, conn, ts, refresh: poll };
}

/* Static pre-tournament career scorers — no reliable free API exposes
   live WC-2026-only goal tallies, so this stays clearly labelled. */
function useScorers() {
  return { list: SCR_FB, live: false };
}

/* Live news, served via /api/news — a Vercel serverless function that
   holds the real ANTHROPIC_API_KEY server-side (see api/news.js). */
function useNews() {
  const [items, setItems]     = useState(NEWS_FB);
  const [loading, setLoading] = useState(true);
  const [ai, setAi]           = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await fetch("/api/news");
      if (!r.ok) throw new Error(String(r.status));
      const data = await r.json();
      if (Array.isArray(data.items) && data.items.length >= 3) {
        setItems(data.items.slice(0, 8));
        setAi(!!data.ai);
      }
    } catch { /* keep fallback */ }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); const i = setInterval(load, 300000); return () => clearInterval(i); }, [load]);
  return { items, loading, ai, refresh: load };
}

/* AI match prediction, served via /api/predict — same secure pattern. */
function usePred() {
  const [pred, setPred] = useState(null);
  const [busy, setBusy] = useState(false);
  const [sel, setSel]   = useState(null);
  const [err, setErr]   = useState(null);

  const run = useCallback(async (fix) => {
    setSel(fix); setPred(null); setErr(null); setBusy(true);
    try {
      const r = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gr: fix.gr, h: fix.h, a: fix.a, date: fix.date, venue: fix.venue }),
      });
      if (!r.ok) {
        const errBody = await r.json().catch(() => ({}));
        throw new Error(errBody.error || `HTTP ${r.status}`);
      }
      const data = await r.json();
      setPred(data);
    } catch (e) { setErr(e.message); }
    finally { setBusy(false); }
  }, []);

  return { pred, busy, sel, err, run };
}

/* ═══════════════════════════════════════════════
   ATOMS
═══════════════════════════════════════════════ */
function Dot({ color = C.red, sz = 7, pulse = false }) {
  return <span style={{ display:"inline-block", width:sz, height:sz, borderRadius:"50%", background:color, flexShrink:0, animation: pulse ? "_bl 1.1s ease infinite" : "none" }} />;
}
function Chip({ label, color = C.sub, bg = C.dim, fs = 9 }) {
  return <span style={{ background:bg, color, fontSize:fs, fontWeight:700, padding:"2px 7px", borderRadius:4, letterSpacing:0.3, whiteSpace:"nowrap" }}>{label}</span>;
}
function StChip({ st, min }) {
  if (!st || st === "NS") return <Chip label="UPCOMING" />;
  if (st === "FT")         return <Chip label="FT" color={C.green} bg={C.gd} />;
  if (st === "HT")         return <Chip label="HT" color={C.gold} bg={C.yd} />;
  if (st === "LIVE")
    return (
      <span style={{ display:"flex", alignItems:"center", gap:4, background:C.rd, padding:"2px 8px", borderRadius:4 }}>
        <Dot pulse sz={5} />
        <span style={{ color:C.red, fontSize:9, fontWeight:800 }}>{min ? `${min} min` : "LIVE"}</span>
      </span>
    );
  return <Chip label={st} />;
}
function Bone({ h = 64 }) {
  return <div style={{ height:h, borderRadius:8, background:`linear-gradient(90deg,${C.b} 25%,${C.cardH} 50%,${C.b} 75%)`, backgroundSize:"200% 100%", animation:"_sh 1.5s ease infinite" }} />;
}

/* ── Live Scorecard banner — shown when any match is in progress ── */
function LiveScorecard({ liveMap }) {
  const liveEntries = Object.entries(liveMap).filter(([, v]) => v.st === "LIVE");
  if (liveEntries.length === 0) return null;

  return (
    <div style={{
      background: "linear-gradient(90deg,#1a0008,#2a0010,#1a0008)",
      border: `1px solid ${C.red}55`, borderRadius: 12,
      padding: "10px 14px", marginBottom: 12,
      display: "flex", alignItems: "center", gap: 14, overflowX: "auto",
    }}>
      <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
        <Dot pulse sz={8} />
        <span style={{ color:C.red, fontSize:11, fontWeight:800, letterSpacing:"1px" }}>LIVE NOW</span>
      </div>
      {liveEntries.map(([key, v]) => {
        const [h, a] = key.split("|");
        return (
          <div key={key} style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0, background:"#000a", padding:"4px 10px", borderRadius:8 }}>
            <span style={{ color:C.txt, fontSize:11, fontWeight:600 }}>{h} {v.hg}–{v.ag} {a}</span>
            <span style={{ color:C.red, fontSize:9, fontWeight:700 }}>{v.min ? `${v.min}'` : "LIVE"}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ── Match Card ─────────────────────────────────────────────────── */
function MCard({ m, live = {}, onPick, picked }) {
  const hg = live.hg !== undefined && live.hg !== null ? live.hg : m.hg;
  const ag = live.ag !== undefined && live.ag !== null ? live.ag : m.ag;
  const st = live.st && live.st !== "NS" ? live.st : m.st;
  const min = live.min;
  const scored = hg !== null && hg !== undefined;
  const isLive = st === "LIVE";
  const isFT   = st === "FT";
  const hW = isFT && hg > ag, aW = isFT && ag > hg;

  return (
    <div onClick={() => onPick({ ...m, hg, ag, st, min })} style={{
      background: picked ? C.cardH : C.card,
      border: `1px solid ${picked ? C.green : isLive ? C.red + "66" : C.b}`,
      borderRadius: 10, padding: "12px 11px", cursor: "pointer",
      boxShadow: isLive ? `0 0 20px ${C.red}25` : "none",
      transition: "border .15s,background .15s", position: "relative",
    }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:9 }}>
        <span style={{ color:C.sub, fontSize:9 }}>Grp {m.gr} · {m.date} · {m.time} ET</span>
        <StChip st={st} min={min} />
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:4 }}>
        <div style={{ flex:1, textAlign:"center" }}>
          <div style={{ fontSize:26, lineHeight:1 }}>{m.hf}</div>
          <div style={{ color: hW ? C.txt : C.sub, fontSize:10.5, fontWeight: hW ? 700 : 400, marginTop:4, lineHeight:1.3 }}>{m.h}</div>
        </div>
        <div style={{ minWidth:68, textAlign:"center", background:C.bg, borderRadius:8, padding:"7px 3px" }}>
          {scored
            ? <div style={{ color: isLive ? C.red : C.txt, fontSize:22, fontWeight:800, fontVariantNumeric:"tabular-nums", letterSpacing:-1, lineHeight:1 }}>
                {hg}<span style={{ color:C.b, margin:"0 2px", fontSize:15 }}>–</span>{ag}
              </div>
            : isFT ? <div style={{ color:C.sub, fontSize:10, fontWeight:600 }}>FT</div> : <div style={{ color:C.sub, fontSize:14, fontWeight:600 }}>vs</div>}
        </div>
        <div style={{ flex:1, textAlign:"center" }}>
          <div style={{ fontSize:26, lineHeight:1 }}>{m.af}</div>
          <div style={{ color: aW ? C.txt : C.sub, fontSize:10.5, fontWeight: aW ? 700 : 400, marginTop:4, lineHeight:1.3 }}>{m.a}</div>
        </div>
      </div>
      <div style={{ textAlign:"center", color:C.sub, fontSize:8.5, marginTop:7, opacity:0.55 }}>📍 {m.venue}</div>
      {picked && <div style={{ position:"absolute", top:5, right:5, background:C.green, color:"#000", fontSize:8, fontWeight:800, padding:"1px 5px", borderRadius:3 }}>AI</div>}
    </div>
  );
}

/* ── Standings Table ────────────────────────────────────────────── */
function StTable({ grp }) {
  const rows = STND[grp] || [];
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 18px 18px 18px 22px 26px", padding:"3px 5px 5px", borderBottom:`1px solid ${C.b}`, marginBottom:3 }}>
        {["TEAM","P","W","D","GD","PTS"].map((h, i) => <span key={i} style={{ color:C.sub, fontSize:8.5, textAlign: i ? "center" : "left" }}>{h}</span>)}
      </div>
      {rows.map((r, i) => (
        <div key={r.n} style={{
          display:"grid", gridTemplateColumns:"1fr 18px 18px 18px 22px 26px",
          padding:"6px 5px", borderRadius:5, marginBottom:2, alignItems:"center",
          background: i === 0 ? "#001f12" : i === 1 ? "#011208" : "transparent",
          borderLeft: `2px solid ${i < 2 ? C.green : "transparent"}`,
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:5 }}>
            <span style={{ fontSize:13 }}>{r.f}</span>
            <span style={{ color:C.txt, fontSize:10, fontWeight: i < 2 ? 600 : 400 }}>{r.n}</span>
          </div>
          <span style={{ color:C.sub, textAlign:"center", fontSize:10, fontVariantNumeric:"tabular-nums" }}>{r.p}</span>
          <span style={{ color: r.w > 0 ? C.green : C.sub, textAlign:"center", fontSize:10, fontVariantNumeric:"tabular-nums" }}>{r.w}</span>
          <span style={{ color: r.d > 0 ? C.gold : C.sub, textAlign:"center", fontSize:10, fontVariantNumeric:"tabular-nums" }}>{r.d}</span>
          <span style={{ color: r.gd > 0 ? C.green : r.gd < 0 ? C.red : C.sub, textAlign:"center", fontSize:9, fontVariantNumeric:"tabular-nums" }}>{r.gd > 0 ? `+${r.gd}` : r.gd}</span>
          <span style={{ color: i === 0 ? C.gold : i === 1 ? C.green : C.sub, fontWeight:800, fontSize:13, textAlign:"center", fontVariantNumeric:"tabular-nums" }}>{r.pts}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Left Panel ─────────────────────────────────────────────────── */
function Left() {
  const [g, setG] = useState("A");
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", overflow:"hidden" }}>
      <div style={{ padding:"10px 10px 8px", borderBottom:`1px solid ${C.b}`, flexShrink:0 }}>
        <div style={{ color:C.sub, fontSize:8, letterSpacing:"2px", fontWeight:700, marginBottom:9 }}>GROUP STANDINGS</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
          {"ABCDEFGHIJKL".split("").map(x => (
            <button key={x} onClick={() => setG(x)} style={{ background: g === x ? C.green : C.dim, color: g === x ? "#000" : C.sub, border:`1px solid ${g === x ? C.green : C.b}`, borderRadius:4, width:22, height:22, fontSize:10, fontWeight:700, cursor:"pointer" }}>{x}</button>
          ))}
        </div>
      </div>
      <div style={{ flex:1, overflowY:"auto", padding:"10px 8px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
          <span style={{ color:C.gold, fontSize:10, fontWeight:800, letterSpacing:"1px" }}>GROUP {g}</span>
          <span style={{ flex:1, height:1, background:C.b }} />
        </div>
        <StTable grp={g} />
        <div style={{ marginTop:12, display:"flex", flexDirection:"column", gap:4 }}>
          {[{ col: C.green, t: "Top 2 per group → Round of 32" }, { col: C.green + "70", t: "Best 8 third-place → may qualify" }].map(({ col, t }) => (
            <div key={t} style={{ display:"flex", alignItems:"center", gap:7, padding:"5px 7px", background:C.dim, borderRadius:5 }}>
              <span style={{ width:8, height:8, borderRadius:2, background:col, flexShrink:0 }} />
              <span style={{ color:C.sub, fontSize:8.5 }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Centre Panel ───────────────────────────────────────────────── */
function Centre({ liveMap, conn, ts, refresh, onPick, selId }) {
  const [tab, setTab] = useState("today");
  const tabs = [
    { id:"today",    label:"Today · Jun 19", items: TODAY },
    { id:"results",  label:"Results",         items: [...RESULTS].reverse() },
    { id:"upcoming", label:"Upcoming",         items: UPCOMING },
    { id:"all",      label:"All",              items: ALL },
  ];
  const shown = tabs.find(t => t.id === tab)?.items || [];
  const cc = { connecting:C.gold, live:C.red, ok:C.green, err:C.sub }[conn] || C.sub;
  const cl = { connecting:"CONNECTING", live:"LIVE", ok:"CONNECTED", err:"USING SAVED DATA" }[conn] || "";

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", overflow:"hidden" }}>
      <div style={{ background:C.panel, borderBottom:`1px solid ${C.b}`, display:"flex", alignItems:"center", padding:"0 14px", height:46, flexShrink:0 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ background:"none", border:"none", cursor:"pointer", height:"100%", borderBottom: tab === t.id ? `2px solid ${C.green}` : "2px solid transparent", color: tab === t.id ? C.txt : C.sub, padding:"0 10px", fontSize:11, fontWeight: tab === t.id ? 700 : 400, display:"flex", alignItems:"center", gap:5, transition:"color .15s" }}>
            {t.label}
            <span style={{ background: tab === t.id ? C.green : C.dim, color: tab === t.id ? "#000" : C.sub, borderRadius:8, fontSize:9, fontWeight:700, padding:"1px 5px" }}>{t.items.length}</span>
          </button>
        ))}
        <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:7 }}>
          <Dot color={cc} sz={6} pulse={conn === "live"} />
          <span style={{ color:cc, fontSize:9, fontWeight:700 }}>{cl}</span>
          {ts && <span style={{ color:C.sub, fontSize:9 }}>· {ts.toLocaleTimeString("en-US", { hour:"2-digit", minute:"2-digit", hour12:false })}</span>}
          <button onClick={refresh} style={{ background:C.dim, border:`1px solid ${C.b}`, borderRadius:5, color:C.sub, padding:"3px 9px", fontSize:10, cursor:"pointer" }}>↻</button>
        </div>
      </div>
      <div style={{ flex:1, overflowY:"auto", padding:14 }}>
        <LiveScorecard liveMap={liveMap} />
        {shown.length === 0
          ? <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"60%", gap:10 }}><span style={{ fontSize:40 }}>📅</span><span style={{ color:C.sub, fontSize:13 }}>No fixtures</span></div>
          : <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(212px, 1fr))", gap:11 }}>
              {shown.map(m => {
                const key = `${normTeam(m.h)}|${normTeam(m.a)}`;
                return <MCard key={m.id} m={m} live={liveMap[key] || {}} onPick={onPick} picked={selId === m.id} />;
              })}
            </div>}
        <AdUnit style={{ marginTop:16 }} />
      </div>
    </div>
  );
}

/* ── News Panel ─────────────────────────────────────────────────── */
function NewsP({ items, loading, ai, refresh }) {
  return (
    <div style={{ padding:12, overflowY:"auto", height:"100%" }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
        <div style={{ display:"flex", alignItems:"center", gap:7 }}>
          <span style={{ color:C.txt, fontSize:11, fontWeight:700 }}>LIVE NEWS</span>
          {ai ? <Chip label="AI · LIVE" color={C.green} bg={C.gd} fs={8} /> : <Chip label="CACHED" fs={8} />}
        </div>
        <button onClick={refresh} style={{ background:"none", border:"none", color:C.sub, cursor:"pointer", fontSize:17, lineHeight:1 }}>↻</button>
      </div>
      {loading
        ? <div style={{ display:"flex", flexDirection:"column", gap:8 }}>{[0,1,2,3,4].map(i => <Bone key={i} h={82} />)}</div>
        : <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {items.map((x, i) => (
              <div key={i}>
                <div style={{ background:C.card, border:`1px solid ${C.b}`, borderRadius:8, padding:"10px 12px" }}>
                  <div style={{ color:C.txt, fontSize:12, fontWeight:600, lineHeight:1.4, marginBottom:5 }}>{x.h || x.headline}</div>
                  <div style={{ color:C.sub, fontSize:11, lineHeight:1.5, marginBottom:6 }}>{x.s || x.summary}</div>
                  <div style={{ display:"flex", justifyContent:"space-between" }}>
                    <span style={{ color:C.sky, fontSize:10, fontWeight:500 }}>{x.src || x.source}</span>
                    <span style={{ color:C.sub, fontSize:10 }}>{x.ago}</span>
                  </div>
                </div>
                {i === 3 && <AdUnit style={{ marginTop:8 }} />}
              </div>
            ))}
          </div>}
    </div>
  );
}

/* ── Predictor Panel ────────────────────────────────────────────── */
function PredP({ pred, busy, sel, err, onRetry }) {
  if (!sel) return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100%", gap:14, padding:24, textAlign:"center" }}>
      <div style={{ fontSize:46 }}>🔮</div>
      <div style={{ color:C.txt, fontSize:13, fontWeight:600 }}>AI Match Predictor</div>
      <div style={{ color:C.sub, fontSize:11, lineHeight:1.7, maxWidth:200 }}>Click any fixture to get a Claude-powered prediction with score, scorers and win probability.</div>
    </div>
  );
  if (busy) return (
    <div style={{ padding:16 }}>
      <div style={{ textAlign:"center", marginBottom:16 }}>
        <div style={{ fontSize:26, marginBottom:7 }}>{sel.hf} ⚡ {sel.af}</div>
        <div style={{ color:C.sub, fontSize:12 }}>Analysing {sel.h} vs {sel.a}…</div>
      </div>
      <div style={{ height:3, background:C.dim, borderRadius:3, overflow:"hidden", marginBottom:16 }}>
        <div style={{ height:"100%", background:C.green, borderRadius:3, animation:"_pr 2s ease infinite" }} />
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}><Bone h={100} /><Bone h={54} /><Bone h={54} /><Bone h={70} /></div>
    </div>
  );
  if (err) return (
    <div style={{ padding:20, textAlign:"center" }}>
      <div style={{ color:C.red, fontSize:12, marginBottom:14 }}>⚠ {err}</div>
      <button onClick={() => onRetry(sel)} style={{ background:C.green, color:"#000", border:"none", borderRadius:7, padding:"8px 20px", fontSize:12, fontWeight:700, cursor:"pointer" }}>Retry</button>
    </div>
  );
  if (!pred) return null;

  const tot = ((pred.winProbHome || 0) + (pred.winProbDraw || 0) + (pred.winProbAway || 0)) || 100;
  const hp = Math.round(pred.winProbHome / tot * 100);
  const dp = Math.round(pred.winProbDraw / tot * 100);
  const ap = 100 - hp - dp;
  const rc = pred.result === "home_win" ? C.green : pred.result === "away_win" ? C.sky : C.gold;

  return (
    <div style={{ padding:12, overflowY:"auto" }}>
      <div style={{ background:"linear-gradient(145deg,#031624,#052035)", border:`1px solid ${C.green}45`, borderRadius:12, padding:"15px 14px", marginBottom:12, textAlign:"center" }}>
        <div style={{ color:C.sub, fontSize:8, letterSpacing:"2px", fontWeight:700, marginBottom:12 }}>AI PREDICTION · GROUP {sel.gr}</div>
        <div style={{ display:"flex", justifyContent:"space-evenly", alignItems:"center" }}>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:30, lineHeight:1 }}>{sel.hf}</div>
            <div style={{ color:C.txt, fontSize:11, fontWeight:700, marginTop:5 }}>{sel.h}</div>
          </div>
          <div style={{ background:C.bg, border:`1px solid ${rc}`, borderRadius:10, padding:"10px 14px" }}>
            <div style={{ color:rc, fontSize:28, fontWeight:900, fontVariantNumeric:"tabular-nums", lineHeight:1 }}>{pred.homeScore}<span style={{ color:C.b, margin:"0 5px", fontSize:18 }}>–</span>{pred.awayScore}</div>
            <div style={{ color:C.sub, fontSize:8, marginTop:3, letterSpacing:"1px" }}>PREDICTED</div>
          </div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:30, lineHeight:1 }}>{sel.af}</div>
            <div style={{ color:C.txt, fontSize:11, fontWeight:700, marginTop:5 }}>{sel.a}</div>
          </div>
        </div>
      </div>
      <div style={{ marginBottom:14 }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
          <span style={{ color:C.green, fontSize:11, fontWeight:700 }}>{sel.h} {hp}%</span>
          <span style={{ color:C.gold, fontSize:10, fontWeight:600 }}>Draw {dp}%</span>
          <span style={{ color:C.sky, fontSize:11, fontWeight:700 }}>{ap}% {sel.a}</span>
        </div>
        <div style={{ display:"flex", height:10, borderRadius:5, overflow:"hidden", gap:1 }}>
          <div style={{ width:`${hp}%`, background:C.green, transition:"width .7s" }} />
          <div style={{ width:`${dp}%`, background:C.gold }} />
          <div style={{ width:`${ap}%`, background:C.sky }} />
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:12 }}>
        {[{ label:"Home Top Scorer", d: pred.homeTopScorer, f: sel.hf }, { label:"Away Top Scorer", d: pred.awayTopScorer, f: sel.af }].map(({ label, d, f }) => (
          <div key={label} style={{ background:C.card, border:`1px solid ${C.b}`, borderRadius:8, padding:"9px 10px" }}>
            <div style={{ color:C.sub, fontSize:8.5, marginBottom:4 }}>{label}</div>
            <div style={{ color:C.txt, fontSize:11, fontWeight:600, lineHeight:1.3 }}>{f} {d?.name || "—"}</div>
            <div style={{ color:C.gold, fontSize:11, marginTop:4 }}>⚽ {d?.predictedGoals ?? 0} goal{(d?.predictedGoals ?? 0) !== 1 ? "s" : ""}</div>
          </div>
        ))}
      </div>
      <div style={{ background:C.dim, borderLeft:`3px solid ${C.gold}`, borderRadius:"0 8px 8px 0", padding:"10px 12px", marginBottom:10 }}>
        <div style={{ color:C.gold, fontSize:8, fontWeight:700, letterSpacing:"1px", marginBottom:4 }}>CLAUDE INSIGHT</div>
        <div style={{ color:C.txt, fontSize:11, lineHeight:1.65, fontStyle:"italic" }}>{pred.keyInsight}</div>
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ color:C.sub, fontSize:9 }}>Confidence: <span style={{ color:C.green, fontWeight:700 }}>{pred.confidence}%</span></span>
        <button onClick={() => onRetry(sel)} style={{ background:C.dim, border:`1px solid ${C.b}`, borderRadius:6, color:C.sub, padding:"4px 10px", fontSize:10, cursor:"pointer" }}>↻ Re-run</button>
      </div>
    </div>
  );
}

/* ── Scorers Panel ──────────────────────────────────────────────── */
function ScorersP({ list, live }) {
  const max = list[0]?.g || 1;
  return (
    <div style={{ padding:12, overflowY:"auto" }}>
      <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:12 }}>
        <span style={{ color:C.txt, fontSize:11, fontWeight:700 }}>{live ? "WC 2026 SCORERS" : "CAREER INT GOALS"}</span>
        {live ? <Chip label="LIVE · WC 2026" color={C.green} bg={C.gd} fs={8} /> : <Chip label="PRE-TOURNAMENT REF" color={C.gold} bg={C.yd} fs={8} />}
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
        {list.map((s, i) => {
          const pct = (s.g / max) * 100;
          const rc = i === 0 ? C.gold : i < 3 ? C.green : C.sub;
          return (
            <div key={s.n} style={{ padding:"8px 8px 7px", background: i < 3 ? C.dim : "transparent", borderRadius:6, borderLeft:`2px solid ${i < 3 ? rc : "transparent"}` }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
                <span style={{ color:rc, fontSize:11, width:17, textAlign:"center", fontWeight:700 }}>{i + 1}</span>
                <span style={{ fontSize:16 }}>{s.f}</span>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ color:C.txt, fontSize:11, fontWeight:600, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{s.n}</div>
                  <div style={{ color:C.sub, fontSize:9, marginTop:1 }}>{s.t}</div>
                </div>
                <div><span style={{ color:rc, fontSize:16, fontWeight:800, fontVariantNumeric:"tabular-nums" }}>{s.g}</span><span style={{ color:C.sub, fontSize:9 }}>{live ? " gl" : " g"}</span></div>
              </div>
              <div style={{ height:3, background:C.b, borderRadius:3, overflow:"hidden" }}>
                <div style={{ height:"100%", width:`${pct}%`, background:rc, borderRadius:3, transition:"width .6s" }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Right Panel ────────────────────────────────────────────────── */
function Right({ newsH, predH, scorersH, selFix, onPick }) {
  const [tab, setTab] = useState("news");
  const prev = useRef(null);
  useEffect(() => { if (selFix && selFix.id !== prev.current?.id) { prev.current = selFix; setTab("predict"); } }, [selFix]);
  const TABS = [{ id:"news", l:"News" }, { id:"predict", l:"Predict" }, { id:"scorers", l:"Scorers" }];
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", overflow:"hidden" }}>
      <div style={{ display:"flex", borderBottom:`1px solid ${C.b}`, flexShrink:0, height:46 }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ flex:1, background:"none", border:"none", cursor:"pointer", borderBottom: tab === t.id ? `2px solid ${C.green}` : "2px solid transparent", color: tab === t.id ? C.txt : C.sub, fontSize:11, fontWeight: tab === t.id ? 700 : 400, transition:"color .15s" }}>{t.l}</button>
        ))}
      </div>
      <div style={{ flex:1, overflow:"hidden" }}>
        {tab === "news"    && <NewsP items={newsH.items} loading={newsH.loading} ai={newsH.ai} refresh={newsH.refresh} />}
        {tab === "predict" && <PredP pred={predH.pred} busy={predH.busy} sel={predH.sel} err={predH.err} onRetry={onPick} />}
        {tab === "scorers" && <ScorersP list={scorersH.list} live={scorersH.live} />}
      </div>
    </div>
  );
}

/* ── Ticker ─────────────────────────────────────────────────────── */
function Ticker({ items }) {
  const heads = (items.length ? items : NEWS_FB).map(x => x.h || x.headline || "");
  const d = [...heads, ...heads];
  return (
    <div style={{ flex:1, overflow:"hidden", display:"flex", alignItems:"center" }}>
      <div style={{ display:"flex", gap:28, whiteSpace:"nowrap", animation:"_tk 90s linear infinite" }}>
        {d.map((h, i) => <span key={i} style={{ color:C.sub, fontSize:11 }}>{h}<span style={{ color:C.b, margin:"0 9px", fontSize:8 }}>◆</span></span>)}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════════ */
export default function App() {
  useAdSense();
  const clock    = useClock();
  const liveH    = useLiveScores();
  const scorersH = useScorers();
  const newsH    = useNews();
  const predH    = usePred();
  const [selId, setSelId] = useState(null);

  const onPick = useCallback((m) => { setSelId(m.id); predH.run(m); }, [predH]);
  const selFix = selId ? (ALL.find(m => m.id === selId) || predH.sel) : null;
  const cc = { connecting:C.gold, live:C.red, ok:C.green, err:C.sub }[liveH.conn] || C.sub;
  const cl = { connecting:"CONNECTING", live:"LIVE", ok:"CONNECTED", err:"SAVED DATA" }[liveH.conn] || "";

  return (
    <div style={{ width:"100vw", height:"100vh", background:C.bg, color:C.txt, overflow:"hidden", display:"flex", flexDirection:"column", fontFamily:"'Inter',system-ui,sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        @keyframes _bl{0%,100%{opacity:1}50%{opacity:.1}}
        @keyframes _tk{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes _sh{0%{background-position:-200% 0}100%{background-position:200% 0}}
        @keyframes _pr{0%{width:6%}65%{width:78%}100%{width:100%}}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:${C.b};border-radius:4px}
        button{font-family:inherit}
      `}</style>

      <header style={{ height:52, flexShrink:0, background:`linear-gradient(90deg,${C.panel} 0%,#081d2c 50%,${C.panel} 100%)`, borderBottom:`1px solid ${C.b}`, display:"flex", alignItems:"center", padding:"0 16px", gap:12 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
          <div style={{ position:"relative" }}>
            <span style={{ fontSize:26 }}>⚽</span>
            <span style={{ position:"absolute", top:-2, right:-4, width:8, height:8, borderRadius:"50%", background:C.red, border:`1.5px solid ${C.bg}`, animation:"_bl 1s ease infinite" }} />
          </div>
          <div>
            <div style={{ fontSize:14, fontWeight:900, letterSpacing:"-.5px", lineHeight:1.1 }}>World Cup 2026</div>
            <div style={{ fontSize:8, color:C.sub, letterSpacing:"2px", fontWeight:500 }}>USA · CANADA · MEXICO · 48 TEAMS</div>
          </div>
        </div>
        <div style={{ width:1, height:28, background:C.b, flexShrink:0 }} />
        <div style={{ display:"flex", alignItems:"center", gap:5, flexShrink:0 }}>
          <Dot color={cc} sz={6} pulse={liveH.conn === "live"} />
          <span style={{ color:cc, fontSize:9, fontWeight:800, letterSpacing:".5px" }}>{cl}</span>
        </div>
        <Ticker items={newsH.items} />
        <div style={{ flexShrink:0, textAlign:"right" }}>
          <div style={{ fontSize:15, fontWeight:700, fontVariantNumeric:"tabular-nums", letterSpacing:"-.3px" }}>{clock.toLocaleTimeString("en-US", { hour12:false })}</div>
          <div style={{ fontSize:9, color:C.sub, marginTop:1 }}>{clock.toLocaleDateString("en-US", { weekday:"short", month:"short", day:"numeric", year:"numeric" })}</div>
        </div>
      </header>

      <div style={{ flex:1, display:"grid", gridTemplateColumns:"245px 1fr 310px", overflow:"hidden" }}>
        <div style={{ background:C.panel, borderRight:`1px solid ${C.b}`, overflow:"hidden" }}><Left /></div>
        <div style={{ overflow:"hidden", background:C.bg }}>
          <Centre liveMap={liveH.liveMap} conn={liveH.conn} ts={liveH.ts} refresh={liveH.refresh} onPick={onPick} selId={selId} />
        </div>
        <div style={{ background:C.panel, borderLeft:`1px solid ${C.b}`, overflow:"hidden" }}>
          <Right newsH={newsH} predH={predH} scorersH={scorersH} selFix={selFix} onPick={onPick} />
        </div>
      </div>
    </div>
  );
}
