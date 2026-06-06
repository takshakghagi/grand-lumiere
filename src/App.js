import { useState, useEffect, useRef } from "react";

const H = {
  black: "#0A0806",
  dark: "#12100E",
  charcoal: "#1C1916",
  warm: "#2A2520",
  gold: "#C9A96E",
  lightGold: "#E8D5A3",
  dimGold: "#8B6F3E",
  cream: "#FAF7F2",
  offWhite: "#F5F0E8",
  mist: "#B0A898",
  white: "#FFFFFF",
  rose: "#8B3A3A",
};

const navItems = ["Home", "Rooms", "Dining", "Amenities", "Gallery", "Contact"];

const rooms = [
  { name: "Deluxe Room", size: "38 sqm", guests: 2, price: "₹8,500", tag: "Most Popular", img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&h=500&fit=crop", features: ["King Bed", "City View", "Free WiFi", "Mini Bar"] },
  { name: "Premier Suite", size: "65 sqm", guests: 2, price: "₹14,000", tag: "Best Value", img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=700&h=500&fit=crop", features: ["King Bed", "Living Room", "Bathtub", "Butler Service"] },
  { name: "Royal Penthouse", size: "120 sqm", guests: 4, price: "₹28,000", tag: "Luxury", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&h=500&fit=crop", features: ["2 Bedrooms", "Private Terrace", "Jacuzzi", "Personal Chef"] },
  { name: "Garden Villa", size: "95 sqm", guests: 3, price: "₹22,000", tag: "Private", img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=700&h=500&fit=crop", features: ["Pool Access", "Garden View", "Outdoor Shower", "Kitchenette"] },
];

const dining = [
  { name: "The Grand Brasserie", cuisine: "Contemporary Indian", timing: "7am – 11pm", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop", desc: "A celebration of India's finest culinary traditions reimagined for the modern palate." },
  { name: "Ember & Stone", cuisine: "Wood-fired International", timing: "12pm – 3pm · 7pm – 11pm", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop", desc: "Open flame cooking, premium cuts, artisan wines — a carnivore's paradise." },
  { name: "Zaffron Rooftop Bar", cuisine: "Cocktails & Small Plates", timing: "5pm – 1am", img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&h=400&fit=crop", desc: "Panoramic city views, handcrafted cocktails, and small plates under the stars." },
];

const amenities = [
  { icon: "🏊", name: "Infinity Pool", desc: "Temperature-controlled rooftop pool with panoramic city views" },
  { icon: "💆", name: "Lumière Spa", desc: "Award-winning treatments using rare botanical extracts" },
  { icon: "🏋️", name: "Fitness Centre", desc: "State-of-art gym with personal trainers, 24/7 access" },
  { icon: "🎭", name: "Event Spaces", desc: "7 versatile ballrooms for weddings, galas & corporate events" },
  { icon: "🚘", name: "Valet Parking", desc: "Complimentary valet with EV charging stations" },
  { icon: "✈️", name: "Airport Transfer", desc: "Luxury fleet transfers in premium sedans & SUVs" },
];

const gallery = [
  { img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop", label: "Grand Lobby", size: "large" },
  { img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=500&h=600&fit=crop", label: "Premier Suite", size: "tall" },
  { img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500&h=300&fit=crop", label: "Garden Villa", size: "small" },
  { img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&h=300&fit=crop", label: "Grand Brasserie", size: "small" },
  { img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&h=600&fit=crop", label: "Lumière Spa", size: "tall" },
  { img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&h=400&fit=crop", label: "Zaffron Rooftop", size: "wide" },
];

const testimonials = [
  { name: "Aryan Kapoor", country: "Mumbai", rating: 5, text: "The Grand Lumière redefined luxury for me. Every detail was perfect — from the thread count to the temperature of my morning coffee.", room: "Royal Penthouse" },
  { name: "Priya & Rohan Singh", country: "Delhi", rating: 5, text: "We celebrated our anniversary here and it was beyond magical. The staff remembered every preference without being asked.", room: "Premier Suite" },
  { name: "Dr. Neha Malhotra", country: "Bangalore", rating: 5, text: "Business travel will never be the same after staying here. The meetings went well — the evenings at Zaffron went even better.", room: "Deluxe Room" },
];

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Reveal({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(48px)", transition: `opacity 0.9s ease ${delay}s, transform 0.9s ease ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

export default function HotelWebsite() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  const [activeTesti, setActiveTesti] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Adults");
  const [bookingRoom, setBookingRoom] = useState(null);
  const [bookForm, setBookForm] = useState({ name: "", email: "", phone: "" });
  const [bookDone, setBookDone] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTesti(p => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMenuOpen(false);
  };

  const navSolid = scrollY > 80;
  const px = (mousePos.x / (window.innerWidth || 1) - 0.5) * 18;
  const py = (mousePos.y / (window.innerHeight || 1) - 0.5) * 12;

  return (
    <div style={{ background: H.black, color: H.cream, fontFamily: "'Cormorant Garamond', Georgia, serif", minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=Outfit:wght@200;300;400;500;600;700&display=swap" rel="stylesheet" />

      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; }
        ::-webkit-scrollbar { width:3px; }
        ::-webkit-scrollbar-track { background:${H.black}; }
        ::-webkit-scrollbar-thumb { background:linear-gradient(${H.gold},${H.dimGold}); border-radius:2px; }

        @keyframes fadeUp { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes glow { 0%,100%{box-shadow:0 0 20px rgba(201,169,110,0.2)} 50%{box-shadow:0 0 50px rgba(201,169,110,0.5)} }
        @keyframes slideUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes rotateSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

        .nav-btn { background:none; border:none; font-family:'Outfit',sans-serif; font-size:12px; font-weight:600; letter-spacing:3px; text-transform:uppercase; color:rgba(250,247,242,0.65); cursor:pointer; padding:8px 0; transition:all 0.3s; position:relative; }
        .nav-btn::after { content:''; position:absolute; bottom:-3px; left:50%; width:0; height:1px; background:linear-gradient(90deg,${H.gold},${H.lightGold}); transition:all 0.3s; transform:translateX(-50%); }
        .nav-btn:hover::after,.nav-btn.active::after { width:100%; }
        .nav-btn:hover,.nav-btn.active { color:${H.gold}; }

        .btn-gold { background:linear-gradient(135deg,${H.gold},${H.lightGold},${H.gold}); background-size:200%; color:${H.black}; border:none; padding:16px 44px; font-family:'Outfit',sans-serif; font-size:12px; font-weight:700; letter-spacing:3px; text-transform:uppercase; cursor:pointer; transition:all 0.4s; animation:shimmer 3s linear infinite; }
        .btn-gold:hover { transform:translateY(-3px); box-shadow:0 16px 44px rgba(201,169,110,0.45); }

        .btn-outline { background:transparent; color:${H.gold}; border:1px solid rgba(201,169,110,0.5); padding:14px 40px; font-family:'Outfit',sans-serif; font-size:12px; font-weight:600; letter-spacing:3px; text-transform:uppercase; cursor:pointer; transition:all 0.4s; }
        .btn-outline:hover { background:rgba(201,169,110,0.08); border-color:${H.gold}; transform:translateY(-2px); }

        .btn-dark { background:${H.charcoal}; color:${H.cream}; border:1px solid rgba(201,169,110,0.2); padding:14px 36px; font-family:'Outfit',sans-serif; font-size:12px; font-weight:600; letter-spacing:3px; text-transform:uppercase; cursor:pointer; transition:all 0.3s; }
        .btn-dark:hover { border-color:${H.gold}; color:${H.gold}; }

        .gold-tag { font-family:'Outfit',sans-serif; font-size:11px; font-weight:700; letter-spacing:5px; text-transform:uppercase; color:${H.gold}; display:block; margin-bottom:12px; }
        .section-h { font-size:clamp(38px,5.5vw,70px); font-weight:400; line-height:1.05; color:${H.cream}; }
        .gold-rule { display:block; width:56px; height:1px; background:linear-gradient(90deg,${H.gold},transparent); margin:18px 0 32px; }

        .room-card { background:${H.charcoal}; border:1px solid rgba(201,169,110,0.1); overflow:hidden; transition:all 0.5s; cursor:pointer; }
        .room-card:hover { border-color:rgba(201,169,110,0.4); transform:translateY(-10px); box-shadow:0 32px 80px rgba(0,0,0,0.5); }
        .room-card img { width:100%; height:260px; object-fit:cover; transition:transform 0.7s; display:block; }
        .room-card:hover img { transform:scale(1.08); }

        .dining-card { position:relative; overflow:hidden; cursor:pointer; }
        .dining-card img { width:100%; height:380px; object-fit:cover; transition:transform 0.7s; display:block; filter:brightness(0.55); }
        .dining-card:hover img { transform:scale(1.08); filter:brightness(0.7); }
        .dining-overlay { position:absolute; inset:0; padding:32px; display:flex; flex-direction:column; justify-content:flex-end; background:linear-gradient(transparent 20%,rgba(10,8,6,0.92)); }

        .amenity-card { background:${H.charcoal}; border:1px solid rgba(201,169,110,0.08); padding:36px 28px; transition:all 0.4s; }
        .amenity-card:hover { border-color:rgba(201,169,110,0.3); background:${H.warm}; transform:translateY(-6px); }

        .input-dark { width:100%; background:rgba(255,255,255,0.04); border:1px solid rgba(201,169,110,0.2); color:${H.cream}; padding:14px 18px; font-family:'Outfit',sans-serif; font-size:14px; outline:none; transition:all 0.3s; }
        .input-dark:focus { border-color:${H.gold}; background:rgba(201,169,110,0.04); }
        .input-dark::placeholder { color:rgba(176,168,152,0.5); }
        .input-dark option { background:${H.dark}; }

        .modal-overlay { position:fixed; inset:0; background:rgba(10,8,6,0.92); backdrop-filter:blur(12px); z-index:2000; display:flex; align-items:center; justify-content:center; padding:20px; animation:fadeIn 0.3s ease; }

        @media(max-width:900px) {
          .desktop-nav{display:none!important}
          .mob-btn{display:flex!important}
          .hero-grid{grid-template-columns:1fr!important;min-height:auto!important}
          .hero-right{display:none!important}
          .rooms-grid{grid-template-columns:1fr 1fr!important}
          .dining-grid{grid-template-columns:1fr!important}
          .amenities-grid{grid-template-columns:1fr 1fr!important}
          .footer-grid{grid-template-columns:1fr 1fr!important;gap:32px!important}
          .footer-brand{grid-column:1/-1}
          .footer-bottom{flex-direction:column!important;text-align:center!important;gap:16px!important}
          .search-bar{flex-direction:column!important;gap:12px!important;padding:24px!important}
          .testi-inner{padding:36px 24px!important}
        }
        @media(max-width:600px) {
          .rooms-grid{grid-template-columns:1fr!important}
          .amenities-grid{grid-template-columns:1fr!important}
          .footer-grid{grid-template-columns:1fr!important}
          .gallery-grid{grid-template-columns:1fr!important}
          .section-h{font-size:36px!important}
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:999, background: navSolid ? "rgba(10,8,6,0.97)" : "transparent", backdropFilter: navSolid ? "blur(24px)" : "none", borderBottom: navSolid ? "1px solid rgba(201,169,110,0.12)" : "none", transition:"all 0.5s", padding:"0 5%" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", height:84 }}>

          {/* Logo */}
          <div onClick={() => scrollTo("Home")} style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:16 }}>
            <div style={{ width:44, height:44, border:`1px solid ${H.gold}`, display:"flex", alignItems:"center", justifyContent:"center", animation:"glow 4s ease infinite" }}>
              <span style={{ fontFamily:"'Cormorant Garamond'", fontSize:20, color:H.gold, fontStyle:"italic", fontWeight:600 }}>GL</span>
            </div>
            <div>
              <div style={{ fontFamily:"'Cormorant Garamond'", fontSize:22, fontWeight:600, color:H.cream, letterSpacing:3, lineHeight:1 }}>GRAND LUMIÈRE</div>
              <div style={{ fontFamily:"'Outfit'", fontSize:9, fontWeight:500, letterSpacing:5, color:H.gold, textTransform:"uppercase", marginTop:2 }}>Five Star · Pune</div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display:"flex", gap:36, alignItems:"center" }}>
            {navItems.map(n => <button key={n} className={`nav-btn ${activeNav===n?"active":""}`} onClick={() => scrollTo(n)}>{n}</button>)}
            <button className="btn-gold" style={{ padding:"12px 28px", fontSize:11 }} onClick={() => scrollTo("Contact")}>Reserve Now</button>
          </div>

          {/* Mobile */}
          <button className="mob-btn" style={{ display:"none", alignItems:"center", justifyContent:"center", width:44, height:44, background:"none", border:`1px solid rgba(201,169,110,0.3)`, color:H.gold, fontSize:20, cursor:"pointer" }} onClick={() => setMenuOpen(p=>!p)}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <div style={{ background:"rgba(10,8,6,0.98)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(201,169,110,0.1)", padding:"24px 0 32px" }}>
            {navItems.map((n,i) => (
              <button key={n} className="nav-btn" style={{ display:"block", padding:"14px 5%", width:"100%", textAlign:"left", fontSize:15, borderBottom:"1px solid rgba(201,169,110,0.06)", animation:`fadeUp 0.3s ease ${i*0.06}s both` }} onClick={() => scrollTo(n)}>{n}</button>
            ))}
            <div style={{ padding:"20px 5% 0" }}>
              <button className="btn-gold" style={{ width:"100%" }} onClick={() => scrollTo("Contact")}>Reserve Now</button>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="Home" style={{ minHeight:"100vh", position:"relative", display:"flex", alignItems:"center", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0 }}>
          <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1800&h=1100&fit=crop" alt="Hotel" style={{ width:"100%", height:"100%", objectFit:"cover", transform:`translate(${px*0.12}px,${py*0.08}px) scale(1.06)`, transition:"transform 0.15s" }} />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg, rgba(10,8,6,0.85) 45%, rgba(10,8,6,0.4))" }} />
        </div>

        {/* Decorative rings */}
        <div style={{ position:"absolute", right:"8%", top:"20%", width:320, height:320, borderRadius:"50%", border:"1px solid rgba(201,169,110,0.1)", pointerEvents:"none", animation:"rotateSlow 30s linear infinite" }} />
        <div style={{ position:"absolute", right:"10%", top:"22%", width:240, height:240, borderRadius:"50%", border:"1px solid rgba(201,169,110,0.06)", pointerEvents:"none" }} />

        <div style={{ position:"relative", zIndex:1, padding:"130px 5% 100px", maxWidth:780 }}>
          <div style={{ animation:"fadeUp 0.6s ease both" }}>
            <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20 }}>
              <div style={{ height:1, width:40, background:H.gold }} />
              <span style={{ fontFamily:"'Outfit'", fontSize:11, fontWeight:700, letterSpacing:5, color:H.gold, textTransform:"uppercase" }}>Five Star Luxury · Pune</span>
            </div>
          </div>

          <h1 style={{ fontFamily:"'Cormorant Garamond'", fontSize:"clamp(56px,9vw,110px)", fontWeight:300, lineHeight:0.95, color:H.cream, animation:"fadeUp 0.7s ease 0.12s both" }}>
            Where <em style={{ color:H.gold, fontStyle:"italic" }}>luxury</em><br />
            meets<br />
            <em style={{ fontStyle:"italic" }}>legacy</em>
          </h1>

          <p style={{ fontFamily:"'Outfit'", color:"rgba(250,247,242,0.6)", fontSize:17, lineHeight:1.9, maxWidth:480, margin:"28px 0 48px", fontWeight:300, animation:"fadeUp 0.7s ease 0.22s both" }}>
            Pune's most celebrated five-star address. Where every moment is crafted to perfection, and every stay becomes a treasured memory.
          </p>

          <div style={{ display:"flex", gap:16, flexWrap:"wrap", animation:"fadeUp 0.7s ease 0.32s both" }}>
            <button className="btn-gold" onClick={() => scrollTo("Rooms")}>Explore Rooms</button>
            <button className="btn-outline" onClick={() => scrollTo("Contact")}>Reserve Now</button>
          </div>

          {/* Stats */}
          <div style={{ display:"flex", gap:48, marginTop:72, flexWrap:"wrap", animation:"fadeUp 0.7s ease 0.45s both" }}>
            {[["5★","Rating"],["120+","Rooms"],["3","Restaurants"],["15 Yrs","Excellence"]].map(([v,l]) => (
              <div key={l} style={{ borderLeft:`2px solid rgba(201,169,110,0.4)`, paddingLeft:16 }}>
                <div style={{ fontFamily:"'Cormorant Garamond'", fontSize:36, fontWeight:600, color:H.gold, lineHeight:1, fontStyle:"italic" }}>{v}</div>
                <div style={{ fontFamily:"'Outfit'", fontSize:11, fontWeight:600, letterSpacing:3, color:H.mist, textTransform:"uppercase", marginTop:4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position:"absolute", bottom:40, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
          <span style={{ fontFamily:"'Outfit'", fontSize:10, fontWeight:600, letterSpacing:4, color:H.mist, textTransform:"uppercase" }}>Scroll</span>
          <div style={{ width:1, height:50, background:`linear-gradient(180deg,${H.gold},transparent)` }} />
        </div>
      </section>

      {/* ── SEARCH BAR ── */}
      <div style={{ background:H.charcoal, borderTop:`1px solid rgba(201,169,110,0.15)`, borderBottom:`1px solid rgba(201,169,110,0.15)`, padding:"0 5%" }}>
        <div className="search-bar" style={{ display:"flex", gap:0, alignItems:"stretch", maxWidth:1100, margin:"0 auto" }}>
          {[
            { label:"Check In", type:"date", val:checkIn, set:setCheckIn },
            { label:"Check Out", type:"date", val:checkOut, set:setCheckOut },
          ].map((f,i) => (
            <div key={i} style={{ flex:1, borderRight:`1px solid rgba(201,169,110,0.12)`, padding:"20px 24px" }}>
              <div style={{ fontFamily:"'Outfit'", fontSize:10, fontWeight:700, letterSpacing:3, color:H.gold, textTransform:"uppercase", marginBottom:6 }}>{f.label}</div>
              <input type={f.type} value={f.val} onChange={e=>f.set(e.target.value)} className="input-dark" style={{ padding:"8px 0", background:"transparent", border:"none", fontSize:16, color:H.cream }} />
            </div>
          ))}
          <div style={{ flex:1, borderRight:`1px solid rgba(201,169,110,0.12)`, padding:"20px 24px" }}>
            <div style={{ fontFamily:"'Outfit'", fontSize:10, fontWeight:700, letterSpacing:3, color:H.gold, textTransform:"uppercase", marginBottom:6 }}>Guests</div>
            <select value={guests} onChange={e=>setGuests(e.target.value)} className="input-dark" style={{ padding:"8px 0", background:"transparent", border:"none", fontSize:16, color:H.cream }}>
              {["1 Adult","2 Adults","2 Adults · 1 Child","3 Adults","Family (4+)"].map(o=><option key={o} style={{ background:H.dark }}>{o}</option>)}
            </select>
          </div>
          <div style={{ display:"flex", alignItems:"center", padding:"20px 24px" }}>
            <button className="btn-gold" style={{ whiteSpace:"nowrap" }} onClick={() => scrollTo("Rooms")}>Check Availability</button>
          </div>
        </div>
      </div>

      {/* ── ROOMS ── */}
      <section id="Rooms" style={{ padding:"110px 5%", background:H.dark }}>
        <Reveal>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:60, flexWrap:"wrap", gap:20 }}>
            <div>
              <span className="gold-tag">✦ Accommodations ✦</span>
              <h2 className="section-h">Our <em style={{ fontStyle:"italic" }}>Rooms & Suites</em></h2>
              <span className="gold-rule" />
            </div>
            <button className="btn-outline" onClick={() => scrollTo("Contact")}>View All Rooms</button>
          </div>
        </Reveal>

        <div className="rooms-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
          {rooms.map((r,i) => (
            <Reveal key={i} delay={i*0.1}>
              <div className="room-card" style={{ height:"100%" }}>
                <div style={{ position:"relative", overflow:"hidden" }}>
                  <img src={r.img} alt={r.name} />
                  <div style={{ position:"absolute", top:16, left:16, background:H.gold, color:H.black, fontSize:10, fontWeight:800, letterSpacing:2, padding:"5px 14px", fontFamily:"'Outfit'" }}>{r.tag}</div>
                </div>
                <div style={{ padding:"24px" }}>
                  <h3 style={{ fontFamily:"'Cormorant Garamond'", fontSize:22, fontWeight:600, color:H.cream, marginBottom:8, lineHeight:1.2 }}>{r.name}</h3>
                  <div style={{ display:"flex", gap:16, marginBottom:14 }}>
                    <span style={{ fontFamily:"'Outfit'", fontSize:12, color:H.mist }}>📐 {r.size}</span>
                    <span style={{ fontFamily:"'Outfit'", fontSize:12, color:H.mist }}>👥 {r.guests} Guests</span>
                  </div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:20 }}>
                    {r.features.map(f => (
                      <span key={f} style={{ fontFamily:"'Outfit'", fontSize:11, color:H.mist, background:"rgba(201,169,110,0.08)", border:"1px solid rgba(201,169,110,0.12)", padding:"4px 10px" }}>{f}</span>
                    ))}
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div>
                      <div style={{ fontFamily:"'Cormorant Garamond'", fontSize:28, fontWeight:600, color:H.gold, fontStyle:"italic" }}>{r.price}</div>
                      <div style={{ fontFamily:"'Outfit'", fontSize:11, color:H.mist }}>per night</div>
                    </div>
                    <button className="btn-dark" style={{ padding:"10px 20px", fontSize:11 }} onClick={() => setBookingRoom(r)}>Book →</button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── DINING ── */}
      <section id="Dining" style={{ padding:"110px 5%", background:H.black }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:64 }}>
            <span className="gold-tag">✦ Culinary Excellence ✦</span>
            <h2 className="section-h">Fine <em style={{ fontStyle:"italic" }}>Dining</em></h2>
            <span className="gold-rule" style={{ margin:"18px auto" }} />
          </div>
        </Reveal>

        <div className="dining-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
          {dining.map((d,i) => (
            <Reveal key={i} delay={i*0.12}>
              <div className="dining-card">
                <img src={d.img} alt={d.name} />
                <div className="dining-overlay">
                  <span style={{ fontFamily:"'Outfit'", fontSize:10, fontWeight:700, letterSpacing:4, color:H.gold, textTransform:"uppercase", marginBottom:8 }}>{d.cuisine}</span>
                  <h3 style={{ fontFamily:"'Cormorant Garamond'", fontSize:26, fontWeight:600, color:H.cream, marginBottom:10, lineHeight:1.2 }}>{d.name}</h3>
                  <p style={{ fontFamily:"'Outfit'", color:"rgba(250,247,242,0.6)", fontSize:13, lineHeight:1.7, marginBottom:14, fontWeight:300 }}>{d.desc}</p>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontFamily:"'Outfit'", fontSize:11, color:H.gold }}>⏰ {d.timing}</span>
                    <button className="btn-outline" style={{ padding:"8px 18px", fontSize:10 }}>Reserve Table</button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── AMENITIES ── */}
      <section id="Amenities" style={{ padding:"110px 5%", background:H.charcoal }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:64 }}>
            <span className="gold-tag">✦ World Class Facilities ✦</span>
            <h2 className="section-h">Hotel <em style={{ fontStyle:"italic" }}>Amenities</em></h2>
            <span className="gold-rule" style={{ margin:"18px auto" }} />
          </div>
        </Reveal>

        <div className="amenities-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20, marginBottom:80 }}>
          {amenities.map((a,i) => (
            <Reveal key={i} delay={i*0.08}>
              <div className="amenity-card">
                <div style={{ fontSize:42, marginBottom:20 }}>{a.icon}</div>
                <h3 style={{ fontFamily:"'Cormorant Garamond'", fontSize:22, fontWeight:600, color:H.cream, marginBottom:10 }}>{a.name}</h3>
                <p style={{ fontFamily:"'Outfit'", color:H.mist, fontSize:14, lineHeight:1.7, fontWeight:300 }}>{a.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Pool Feature */}
        <Reveal>
          <div style={{ position:"relative", overflow:"hidden", borderRadius:0 }}>
            <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1400&h=500&fit=crop" alt="Pool" style={{ width:"100%", height:420, objectFit:"cover", display:"block", filter:"brightness(0.45)" }} />
            <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", textAlign:"center", padding:"40px" }}>
              <span className="gold-tag">✦ Rooftop Experience ✦</span>
              <h2 style={{ fontFamily:"'Cormorant Garamond'", fontSize:"clamp(32px,5vw,64px)", fontWeight:300, color:H.cream, fontStyle:"italic", marginBottom:20 }}>Infinity Pool & Sky Lounge</h2>
              <p style={{ fontFamily:"'Outfit'", color:"rgba(250,247,242,0.6)", fontSize:16, maxWidth:500, lineHeight:1.8, fontWeight:300, marginBottom:32 }}>Temperature-controlled waters, panoramic city views — the perfect escape above the clouds.</p>
              <button className="btn-gold">Explore More</button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── GALLERY ── */}
      <section id="Gallery" style={{ padding:"110px 5%", background:H.dark }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <span className="gold-tag">✦ Visual Story ✦</span>
            <h2 className="section-h">Our <em style={{ fontStyle:"italic" }}>Gallery</em></h2>
            <span className="gold-rule" style={{ margin:"18px auto" }} />
          </div>
        </Reveal>

        <div className="gallery-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gridTemplateRows:"280px 280px", gap:12 }}>
          {gallery.map((g,i) => (
            <Reveal key={i} delay={i*0.07} style={{ gridColumn: i===0||i===5 ? "span 2" : "span 1" }}>
              <div style={{ position:"relative", overflow:"hidden", height:"100%", cursor:"pointer" }}>
                <img src={g.img} alt={g.label} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block", filter:"brightness(0.65)", transition:"all 0.6s" }}
                  onMouseEnter={e=>{e.target.style.transform="scale(1.07)";e.target.style.filter="brightness(0.85)";}}
                  onMouseLeave={e=>{e.target.style.transform="scale(1)";e.target.style.filter="brightness(0.65)";}} />
                <div style={{ position:"absolute", bottom:20, left:20 }}>
                  <div style={{ fontFamily:"'Cormorant Garamond'", fontSize:18, fontWeight:600, color:H.cream, fontStyle:"italic" }}>{g.label}</div>
                  <div style={{ width:28, height:1, background:H.gold, marginTop:6 }} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding:"110px 5%", background:H.black }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <span className="gold-tag">✦ Guest Stories ✦</span>
            <h2 className="section-h">What Our <em style={{ fontStyle:"italic" }}>Guests Say</em></h2>
            <span className="gold-rule" style={{ margin:"18px auto" }} />
          </div>
        </Reveal>

        <div style={{ maxWidth:800, margin:"0 auto" }}>
          {testimonials.map((t,i) => (
            <div key={i} style={{ display: i===activeTesti ? "block" : "none" }}>
              <div className="testi-inner" style={{ background:H.charcoal, border:"1px solid rgba(201,169,110,0.15)", borderTop:`3px solid ${H.gold}`, padding:"56px 64px", animation:"slideUp 0.5s ease" }}>
                <div style={{ marginBottom:24 }}>{"★".repeat(t.rating).split("").map((s,j)=><span key={j} style={{ color:H.gold, fontSize:22 }}>{s}</span>)}</div>
                <p style={{ fontFamily:"'Cormorant Garamond'", fontSize:24, color:H.cream, lineHeight:1.75, fontStyle:"italic", marginBottom:36 }}>"{t.text}"</p>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:16 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:16 }}>
                    <div style={{ width:52, height:52, background:`linear-gradient(135deg,${H.gold},${H.dimGold})`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Cormorant Garamond'", fontWeight:700, fontSize:18, color:H.black, borderRadius:"50%" }}>{t.name[0]}</div>
                    <div>
                      <div style={{ fontFamily:"'Outfit'", fontWeight:700, fontSize:16, color:H.cream }}>{t.name}</div>
                      <div style={{ fontFamily:"'Outfit'", fontSize:12, color:H.mist, fontWeight:300 }}>{t.country}</div>
                    </div>
                  </div>
                  <div style={{ fontFamily:"'Outfit'", fontSize:11, color:H.gold, background:"rgba(201,169,110,0.08)", border:"1px solid rgba(201,169,110,0.2)", padding:"6px 16px", letterSpacing:1 }}>{t.room}</div>
                </div>
              </div>
            </div>
          ))}
          <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:24 }}>
            {testimonials.map((_,i) => (
              <button key={i} onClick={()=>setActiveTesti(i)} style={{ width: i===activeTesti?32:10, height:10, background: i===activeTesti?H.gold:"rgba(201,169,110,0.2)", border:"none", cursor:"pointer", borderRadius:5, transition:"all 0.3s" }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT / RESERVE ── */}
      <section id="Contact" style={{ padding:"110px 5%", background:H.charcoal }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1.2fr", gap:80, alignItems:"start", maxWidth:1100, margin:"0 auto" }} className="booking-grid">
          <Reveal>
            <span className="gold-tag">✦ Reserve Your Stay ✦</span>
            <h2 className="section-h">Begin Your <em style={{ fontStyle:"italic" }}>Journey</em></h2>
            <span className="gold-rule" />
            <p style={{ fontFamily:"'Outfit'", color:H.mist, fontSize:16, lineHeight:1.9, fontWeight:300, marginBottom:40 }}>
              Experience Pune's most celebrated luxury address. Our reservations team is available 24/7 to craft your perfect stay.
            </p>
            {[["📍","Address","Grand Lumière, Koregaon Park, Pune 411001"],["📞","Phone","+91 20 6600 7700"],["✉️","Email","reservations@grandlumiere.com"],["🕐","Hours","24 Hours · 7 Days a Week"]].map(([icon,label,val]) => (
              <div key={label} style={{ display:"flex", gap:16, marginBottom:22, padding:"16px 20px", background:"rgba(201,169,110,0.04)", borderLeft:`2px solid rgba(201,169,110,0.3)` }}>
                <span style={{ fontSize:20 }}>{icon}</span>
                <div>
                  <div style={{ fontFamily:"'Outfit'", fontSize:11, fontWeight:700, letterSpacing:2, color:H.gold, textTransform:"uppercase", marginBottom:3 }}>{label}</div>
                  <div style={{ fontFamily:"'Outfit'", color:H.mist, fontSize:14, fontWeight:300 }}>{val}</div>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.15}>
            <div style={{ background:H.dark, border:"1px solid rgba(201,169,110,0.15)", padding:"48px 40px" }}>
              <h3 style={{ fontFamily:"'Cormorant Garamond'", fontSize:28, color:H.cream, marginBottom:28, fontStyle:"italic", fontWeight:600 }}>Make a Reservation</h3>
              <div style={{ display:"grid", gap:14 }}>
                <input className="input-dark" placeholder="Full Name *" />
                <input className="input-dark" type="email" placeholder="Email Address *" />
                <input className="input-dark" placeholder="Phone Number *" />
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                  <div>
                    <div style={{ fontFamily:"'Outfit'", fontSize:10, fontWeight:700, letterSpacing:2, color:H.gold, textTransform:"uppercase", marginBottom:8 }}>Check In</div>
                    <input type="date" className="input-dark" />
                  </div>
                  <div>
                    <div style={{ fontFamily:"'Outfit'", fontSize:10, fontWeight:700, letterSpacing:2, color:H.gold, textTransform:"uppercase", marginBottom:8 }}>Check Out</div>
                    <input type="date" className="input-dark" />
                  </div>
                </div>
                <select className="input-dark">
                  {["Select Room Type","Deluxe Room","Premier Suite","Royal Penthouse","Garden Villa"].map(o=><option key={o} style={{ background:H.dark }}>{o}</option>)}
                </select>
                <textarea className="input-dark" placeholder="Special requests or occasion..." rows={3} style={{ resize:"none" }} />
                <button className="btn-gold" style={{ marginTop:4 }}>Confirm Reservation ✦</button>
              </div>
              <p style={{ fontFamily:"'Outfit'", color:"rgba(176,168,152,0.4)", fontSize:12, marginTop:16, textAlign:"center", letterSpacing:0.5 }}>Our team will confirm within 2 hours · Flexible cancellation</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ background:H.warm, borderTop:"1px solid rgba(201,169,110,0.12)", borderBottom:"1px solid rgba(201,169,110,0.12)", padding:"14px 0", overflow:"hidden" }}>
        <div style={{ display:"flex" }}>
          <div style={{ display:"flex", gap:0, animation:"marquee 25s linear infinite", whiteSpace:"nowrap" }}>
            {[...Array(4)].map((_,k) =>
              ["✦ Five Star Luxury","✦ World Class Dining","✦ Award Winning Spa","✦ Rooftop Infinity Pool","✦ Pune's Finest Address","✦ 500+ 5-Star Reviews"].map((t,i) => (
                <span key={`${k}-${i}`} style={{ fontFamily:"'Outfit'", fontSize:12, fontWeight:600, letterSpacing:3, color:H.mist, textTransform:"uppercase", padding:"0 32px" }}>{t}</span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{ background:H.black, borderTop:"1px solid rgba(201,169,110,0.1)", padding:"72px 5% 36px" }}>
        <div className="footer-grid" style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:48, marginBottom:56 }}>
          <div className="footer-brand">
            <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
              <div style={{ width:40, height:40, border:`1px solid ${H.gold}`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span style={{ fontFamily:"'Cormorant Garamond'", fontSize:18, color:H.gold, fontStyle:"italic" }}>GL</span>
              </div>
              <div>
                <div style={{ fontFamily:"'Cormorant Garamond'", fontSize:20, fontWeight:600, color:H.cream, letterSpacing:3 }}>GRAND LUMIÈRE</div>
                <div style={{ fontFamily:"'Outfit'", fontSize:9, fontWeight:600, letterSpacing:4, color:H.gold, textTransform:"uppercase" }}>Five Star · Pune</div>
              </div>
            </div>
            <p style={{ fontFamily:"'Outfit'", color:"rgba(250,247,242,0.3)", fontSize:13, lineHeight:1.9, maxWidth:280, fontWeight:300, marginBottom:24 }}>Pune's most iconic luxury address. Where timeless elegance meets contemporary excellence.</p>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {["📸","▶️","💼","🐦"].map((icon,i) => (
                <div key={i} style={{ width:36, height:36, border:"1px solid rgba(201,169,110,0.2)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:14, transition:"all 0.3s" }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor=H.gold;}} onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(201,169,110,0.2)";}}>
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {[
            { title:"Navigate", links:["Home","Rooms & Suites","Fine Dining","Amenities","Gallery","Contact"] },
            { title:"Services", links:["Airport Transfer","Spa & Wellness","Event Spaces","Concierge","Valet Parking"] },
            { title:"Contact", links:["Koregaon Park, Pune","+91 20 6600 7700","reservations@grandlumiere.com","Check-in: 2PM","Check-out: 12PM"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontFamily:"'Outfit'", fontSize:11, fontWeight:700, letterSpacing:4, color:H.gold, textTransform:"uppercase", marginBottom:22 }}>{col.title}</div>
              {col.links.map(link => (
                <div key={link} style={{ fontFamily:"'Outfit'", color:"rgba(250,247,242,0.3)", fontSize:13, marginBottom:12, cursor:"pointer", transition:"color 0.3s", fontWeight:300, lineHeight:1.4 }}
                  onMouseEnter={e=>e.target.style.color=H.lightGold} onMouseLeave={e=>e.target.style.color="rgba(250,247,242,0.3)"}>{link}</div>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-bottom" style={{ borderTop:"1px solid rgba(201,169,110,0.08)", paddingTop:28, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
          <div style={{ fontFamily:"'Outfit'", color:"rgba(250,247,242,0.2)", fontSize:12 }}>© 2025 Grand Lumière Hotel. All rights reserved.</div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontFamily:"'Outfit'", color:"rgba(250,247,242,0.2)", fontSize:10, fontWeight:600, letterSpacing:3, textTransform:"uppercase" }}>Designed & Developed by</div>
            <div style={{ fontFamily:"'Cormorant Garamond'", fontSize:22, fontStyle:"italic", fontWeight:600, color:H.gold }}>Takshak Ghagi</div>
            <div style={{ fontFamily:"'Outfit'", color:"rgba(250,247,242,0.2)", fontSize:10, fontWeight:600, letterSpacing:3, textTransform:"uppercase" }}>TG Tech Solution</div>
          </div>
          <div style={{ fontFamily:"'Outfit'", color:"rgba(250,247,242,0.2)", fontSize:12 }}>Koregaon Park, Pune 411001</div>
        </div>
      </footer>

      {/* ── BOOKING MODAL ── */}
      {bookingRoom && (
        <div className="modal-overlay" onClick={e => e.target===e.currentTarget && setBookingRoom(null)}>
          <div style={{ background:H.charcoal, border:"1px solid rgba(201,169,110,0.2)", padding:"48px 40px", maxWidth:520, width:"100%", animation:"slideUp 0.4s ease", maxHeight:"90vh", overflowY:"auto" }}>
            {bookDone ? (
              <div style={{ textAlign:"center", padding:"24px 0" }}>
                <div style={{ fontSize:56, marginBottom:16 }}>🏨</div>
                <h3 style={{ fontFamily:"'Cormorant Garamond'", fontSize:34, color:H.cream, fontStyle:"italic", marginBottom:12 }}>Reservation Confirmed!</h3>
                <p style={{ fontFamily:"'Outfit'", color:H.mist, fontSize:15, lineHeight:1.8, marginBottom:28 }}>Thank you! Our team will contact you within 2 hours to confirm your stay at <strong style={{ color:H.gold }}>{bookingRoom.name}</strong>.</p>
                <button className="btn-gold" onClick={() => { setBookingRoom(null); setBookDone(false); setBookForm({ name:"",email:"",phone:"" }); }}>Close</button>
              </div>
            ) : (
              <>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:28 }}>
                  <div>
                    <div style={{ fontFamily:"'Outfit'", fontSize:10, fontWeight:700, letterSpacing:3, color:H.gold, textTransform:"uppercase", marginBottom:6 }}>Booking</div>
                    <h3 style={{ fontFamily:"'Cormorant Garamond'", fontSize:28, color:H.cream, fontStyle:"italic" }}>{bookingRoom.name}</h3>
                    <div style={{ fontFamily:"'Cormorant Garamond'", fontSize:22, color:H.gold, fontStyle:"italic", marginTop:4 }}>{bookingRoom.price} <span style={{ fontFamily:"'Outfit'", fontSize:12, color:H.mist }}>/ night</span></div>
                  </div>
                  <button onClick={() => setBookingRoom(null)} style={{ background:"none", border:"1px solid rgba(201,169,110,0.2)", color:H.mist, width:36, height:36, cursor:"pointer", fontSize:16 }}>✕</button>
                </div>
                <div style={{ display:"grid", gap:14 }}>
                  <input className="input-dark" placeholder="Full Name *" value={bookForm.name} onChange={e=>setBookForm(p=>({...p,name:e.target.value}))} />
                  <input className="input-dark" type="email" placeholder="Email Address *" value={bookForm.email} onChange={e=>setBookForm(p=>({...p,email:e.target.value}))} />
                  <input className="input-dark" placeholder="Phone Number *" value={bookForm.phone} onChange={e=>setBookForm(p=>({...p,phone:e.target.value}))} />
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                    <input type="date" className="input-dark" />
                    <input type="date" className="input-dark" />
                  </div>
                  <button className="btn-gold" style={{ marginTop:4 }} onClick={() => bookForm.name&&bookForm.email&&bookForm.phone&&setBookDone(true)}>Confirm Booking ✦</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}