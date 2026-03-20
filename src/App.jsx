import { useState, useEffect, useRef } from "react";

const COPY = {
  nav: {
    brand: "BMS",
    links: ["For Clients", "For Candidates", "Our Process", "Our Team", "Contact"],
  },
  hero: {
    headline: "35 Years of Placing Leaders Who Change Companies.",
    subheadline: "BMS is a boutique executive search firm specializing in C-suite and board-level placements for Fortune 500, mid-size, and private equity-backed companies across consumer industries.",
    cta: "Start a Conversation",
    founded: "Founded 1989",
  },
  values: [
    { title: "Boutique Means You Get Us", body: "When you engage BMS, you work directly with our senior consultants from day one. No handoffs. No junior associates. No surprises." },
    { title: "A Process Built Over Three Decades", body: "Our proprietary search methodology and candidate assessment process has been refined since 1989. We don't guess. We match." },
    { title: "Diversity Is in Our DNA", body: "BMS was built on the belief that diverse leadership builds stronger companies. It's not a checkbox for us. It's who we are." },
    { title: "Fortune 500 Trust. Boutique Attention.", body: "Our clients range from global Fortune 500 companies to emerging private equity-backed brands. Every one gets the same personal approach." },
  ],
  about: {
    body: "Barton Muhammad Search was founded in 1989 by Tim Barton with one belief — that finding the right leader for the right company takes more than a database search. It takes relationships, discipline, and a process that goes deeper than a resume. Over 35 years later that belief hasn't changed. Our team has.",
    stats: [
      { number: "35+", label: "Years in Business" },
      { number: "500+", label: "Placements Made" },
      { number: "F500", label: "Client Roster" },
    ],
  },
  services: [
    { title: "Executive Search", body: "Board, CEO, President, GM, and C-level placements across Marketing, Sales, Operations, Finance, and HR. We find leaders who fit your culture as precisely as they fit your org chart." },
    { title: "Retained Search", body: "A dedicated engagement with full access to our proprietary methodology, candidate assessment process, and senior consultant team. Built for critical hires where getting it right matters more than getting it fast." },
    { title: "Diversity Search", body: "Purpose-built search engagements focused on identifying diverse executive talent. Not as an afterthought — as the entire point." },
  ],
  testimonials: [
    { quote: "PLACEHOLDER — insert client testimonial here.", name: "Client Name", title: "CEO, Fortune 500 Company" },
    { quote: "PLACEHOLDER — insert client testimonial here.", name: "Client Name", title: "Board Director, PE-Backed Brand" },
    { quote: "PLACEHOLDER — insert client testimonial here.", name: "Client Name", title: "CHRO, Consumer Company" },
  ],
  cta: {
    headline: "Ready to Find Your Next Leader?",
    body: "Tell us about the role. We'll tell you how we'd approach it.",
    button: "Start a Conversation",
  },
  footer: {
    tagline: "Boutique Executive Search Since 1989.",
    links: ["For Clients", "For Candidates", "Our Process", "Our Team", "Contact", "Privacy Policy"],
    copy: "© 2026 Barton Muhammad Search. All rights reserved.",
  },
};

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(10,10,10,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(212,175,55,0.15)" : "none",
      transition: "all 0.4s ease",
      padding: "1.25rem 2.5rem",
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 700, color: "#D4AF37", letterSpacing: "0.08em" }}>
        {COPY.nav.brand}
      </div>
      <ul style={{ display: "flex", gap: "2.5rem", listStyle: "none", margin: 0, padding: 0 }} className="nav-desktop">
        {COPY.nav.links.map(l => (
          <li key={l}>
            <a href="#" style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none", fontSize: "0.8rem", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#D4AF37"}
              onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.75)"}
            >{l}</a>
          </li>
        ))}
      </ul>
      <button onClick={() => setOpen(!open)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: "#fff" }} className="nav-mobile-btn">
        <div style={{ width: 22, height: 2, background: "#D4AF37", marginBottom: 5, transition: "all 0.3s" }} />
        <div style={{ width: 22, height: 2, background: "#D4AF37", marginBottom: 5 }} />
        <div style={{ width: 22, height: 2, background: "#D4AF37" }} />
      </button>
      {open && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "#0a0a0a", zIndex: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2rem" }}>
          <button onClick={() => setOpen(false)} style={{ position: "absolute", top: "1.5rem", right: "2rem", background: "none", border: "none", color: "#D4AF37", fontSize: "1.5rem", cursor: "pointer" }}>✕</button>
          {COPY.nav.links.map(l => (
            <a key={l} href="#" onClick={() => setOpen(false)} style={{ color: "#fff", textDecoration: "none", fontSize: "1.5rem", fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.05em" }}>{l}</a>
          ))}
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  return (
    <section style={{
      minHeight: "100vh", background: "#0a0a0a", display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden", padding: "8rem 2.5rem 4rem",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at 70% 50%, rgba(212,175,55,0.06) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.3), transparent)",
      }} />
      <div style={{ maxWidth: 780, position: "relative", zIndex: 1 }}>
        <div style={{
          display: "inline-block", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase",
          color: "#D4AF37", fontFamily: "'DM Sans', sans-serif", marginBottom: "2rem",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.8s ease",
        }}>
          {COPY.hero.founded} · Executive Search
        </div>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.8rem, 6vw, 5rem)",
          fontWeight: 600, color: "#fff", lineHeight: 1.05, letterSpacing: "-0.02em",
          marginBottom: "1.75rem",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.9s ease 0.15s",
        }}>
          {COPY.hero.headline}
        </h1>
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", color: "rgba(255,255,255,0.6)",
          lineHeight: 1.7, maxWidth: 560, marginBottom: "2.5rem",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.9s ease 0.3s",
        }}>
          {COPY.hero.subheadline}
        </p>
        <div style={{
          display: "flex", gap: "1rem", flexWrap: "wrap",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.9s ease 0.45s",
        }}>
          <button style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", letterSpacing: "0.1em",
            textTransform: "uppercase", background: "#D4AF37", color: "#0a0a0a",
            border: "none", padding: "1rem 2.25rem", cursor: "pointer", fontWeight: 600,
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.background = "#c4a030"; e.target.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.target.style.background = "#D4AF37"; e.target.style.transform = "translateY(0)"; }}
          >{COPY.hero.cta}</button>
          <button style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", letterSpacing: "0.1em",
            textTransform: "uppercase", background: "transparent", color: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(255,255,255,0.2)", padding: "1rem 2.25rem", cursor: "pointer",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.borderColor = "#D4AF37"; e.target.style.color = "#D4AF37"; }}
            onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.2)"; e.target.style.color = "rgba(255,255,255,0.7)"; }}
          >Our Process →</button>
        </div>
      </div>
    </section>
  );
}

function Values() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{ background: "#0f0f0f", padding: "6rem 2.5rem", borderTop: "1px solid rgba(212,175,55,0.1)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: "4rem", opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)", transition: "all 0.7s ease" }}>
          <p style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#D4AF37", fontFamily: "'DM Sans', sans-serif", marginBottom: "1rem" }}>Why BMS</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#fff", fontWeight: 600, lineHeight: 1.1 }}>What Makes Us Different</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1px", background: "rgba(212,175,55,0.1)" }}>
          {COPY.values.map((v, i) => (
            <div key={i} style={{
              background: "#0f0f0f", padding: "2.5rem 2rem",
              opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)",
              transition: `all 0.7s ease ${i * 0.1}s`,
              cursor: "default",
            }}
              onMouseEnter={e => e.currentTarget.style.background = "#141414"}
              onMouseLeave={e => e.currentTarget.style.background = "#0f0f0f"}
            >
              <div style={{ width: 32, height: 2, background: "#D4AF37", marginBottom: "1.5rem" }} />
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", color: "#fff", fontWeight: 600, marginBottom: "1rem", lineHeight: 1.2 }}>{v.title}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{ background: "#0a0a0a", padding: "7rem 2.5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
        <div style={{ opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(-30px)", transition: "all 0.8s ease" }}>
          <p style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#D4AF37", fontFamily: "'DM Sans', sans-serif", marginBottom: "1rem" }}>About BMS</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "#fff", fontWeight: 600, lineHeight: 1.15, marginBottom: "1.75rem" }}>
            Relationships Built Over Three Decades.
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
            {COPY.about.body}
          </p>
          <button style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", letterSpacing: "0.1em",
            textTransform: "uppercase", background: "transparent", color: "#D4AF37",
            border: "1px solid rgba(212,175,55,0.4)", padding: "0.85rem 2rem", cursor: "pointer",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.background = "rgba(212,175,55,0.08)"; e.target.style.borderColor = "#D4AF37"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(212,175,55,0.4)"; }}
          >Meet Our Team →</button>
        </div>
        <div style={{ opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(30px)", transition: "all 0.8s ease 0.2s" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1px", background: "rgba(212,175,55,0.15)" }}>
            {COPY.about.stats.map((s, i) => (
              <div key={i} style={{ background: "#0a0a0a", padding: "2.5rem 1.5rem", textAlign: "center" }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.5rem", color: "#D4AF37", fontWeight: 600, lineHeight: 1 }}>{s.number}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.45)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "0.5rem" }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "1px", background: "rgba(212,175,55,0.15)", padding: "1px" }}>
            <div style={{ background: "#0a0a0a", padding: "2rem 1.5rem" }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, margin: 0, fontStyle: "italic" }}>
                "When you engage BMS, you work with the principals — not a team of associates. That's been true since day one."
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "#D4AF37", marginTop: "0.75rem", letterSpacing: "0.08em" }}>— Tim Barton, Founder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{ background: "#0f0f0f", padding: "7rem 2.5rem", borderTop: "1px solid rgba(212,175,55,0.1)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: "4rem", opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)", transition: "all 0.7s ease" }}>
          <p style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#D4AF37", fontFamily: "'DM Sans', sans-serif", marginBottom: "1rem" }}>What We Do</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#fff", fontWeight: 600, lineHeight: 1.1 }}>How We Work With You</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {COPY.services.map((s, i) => (
            <div key={i} style={{
              border: "1px solid rgba(212,175,55,0.12)", padding: "2.5rem",
              opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)",
              transition: `all 0.7s ease ${i * 0.15}s`,
              cursor: "default", position: "relative", overflow: "hidden",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.4)"; e.currentTarget.style.background = "rgba(212,175,55,0.02)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.12)"; e.currentTarget.style.background = "transparent"; }}
            >
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "3rem", color: "rgba(212,175,55,0.08)", position: "absolute", top: "1rem", right: "1.5rem", fontWeight: 700, lineHeight: 1 }}>0{i + 1}</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", color: "#fff", fontWeight: 600, marginBottom: "1rem" }}>{s.title}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.75, marginBottom: "1.5rem" }}>{s.body}</p>
              <a href="#" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "#D4AF37", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>Learn More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{ background: "#0a0a0a", padding: "7rem 2.5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: "4rem", opacity: inView ? 1 : 0, transition: "all 0.7s ease" }}>
          <p style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#D4AF37", fontFamily: "'DM Sans', sans-serif", marginBottom: "1rem" }}>Client Testimonials</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#fff", fontWeight: 600 }}>What Our Clients Say</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {COPY.testimonials.map((t, i) => (
            <div key={i} style={{
              border: "1px solid rgba(212,175,55,0.12)", padding: "2.5rem",
              opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)",
              transition: `all 0.7s ease ${i * 0.15}s`,
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "3rem", color: "#D4AF37", lineHeight: 0.8, marginBottom: "1.5rem", opacity: 0.4 }}>"</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.75, marginBottom: "1.75rem", fontStyle: "italic" }}>{t.quote}</p>
              <div style={{ borderTop: "1px solid rgba(212,175,55,0.15)", paddingTop: "1.25rem" }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#fff", fontWeight: 500, margin: 0 }}>{t.name}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", margin: "0.25rem 0 0" }}>{t.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{
      background: "#D4AF37", padding: "6rem 2.5rem", textAlign: "center",
      opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)",
      transition: "all 0.8s ease",
    }}>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(10,10,10,0.5)", marginBottom: "1rem" }}>Get Started</p>
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "#0a0a0a", fontWeight: 600, lineHeight: 1.1, marginBottom: "1rem" }}>{COPY.cta.headline}</h2>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "rgba(10,10,10,0.65)", marginBottom: "2.5rem" }}>{COPY.cta.body}</p>
      <button style={{
        fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", letterSpacing: "0.1em",
        textTransform: "uppercase", background: "#0a0a0a", color: "#D4AF37",
        border: "none", padding: "1rem 2.5rem", cursor: "pointer", fontWeight: 600,
        transition: "all 0.2s",
      }}
        onMouseEnter={e => { e.target.style.background = "#1a1a1a"; e.target.style.transform = "translateY(-2px)"; }}
        onMouseLeave={e => { e.target.style.background = "#0a0a0a"; e.target.style.transform = "translateY(0)"; }}
      >{COPY.cta.button}</button>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#060606", padding: "4rem 2.5rem 2rem", borderTop: "1px solid rgba(212,175,55,0.1)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "2rem", marginBottom: "3rem" }}>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 700, color: "#D4AF37", letterSpacing: "0.08em", marginBottom: "0.5rem" }}>BMS</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", maxWidth: 220 }}>{COPY.footer.tagline}</p>
          </div>
          <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            {COPY.footer.links.map(l => (
              <a key={l} href="#" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", textDecoration: "none", letterSpacing: "0.05em", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#D4AF37"}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.4)"}
              >{l}</a>
            ))}
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.25)", margin: 0 }}>{COPY.footer.copy}</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #0a0a0a; }
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
        @media (max-width: 640px) {
          section { padding-left: 1.25rem !important; padding-right: 1.25rem !important; }
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
      <Nav />
      <Hero />
      <Values />
      <About />
      <Services />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}