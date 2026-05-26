
import { color } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import React, { useEffect, useRef, useState } from "react";

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
};

const stats = [
  { number: "50+", label: "Tandoori Specials" },
  { number: "100%", label: "Fresh Ingredients" },
  { number: "24/7", label: "Fast Delivery" },
  { number: "4.9★", label: "Customer Rating" },
];

const features = [
  { icon: "🔥", title: "Clay Oven Mastery", desc: "Every dish kissed by our authentic tandoor at 480°C" },
  { icon: "🌿", title: "Hand-picked Spices", desc: "Sourced directly from Indian farms for maximum aroma" },
  { icon: "👨‍🍳", title: "Expert Chefs", desc: "15+ years of culinary mastery in tandoori traditions" },
];

const About = () => {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [aboutRef, aboutInView] = useInView();
  const [statsRef, statsInView] = useInView();
  const [featRef, featInView] = useInView();

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
<>

    <Navbar />

    <div style={{ fontFamily: "'Playfair Display', Georgia, serif", background: "#3D0A0A", color: "#E8B84B", overflowX: "hidden" }}>

      {/* GOOGLE FONT */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .tf-btn-primary {
          display: inline-flex; align-items: center; justify-content: center;
          padding: 14px 36px; border-radius: 50px;
       background: linear-gradient(135deg, #B87820, #C9922A, #E8B84B);
          color: #fff; font-family: 'DM Sans', sans-serif;
          font-size: 15px; font-weight: 600; letter-spacing: 0.5px;
          border: none; cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          text-decoration: none;
        }
        .tf-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(200,130,20,0.6);; }
        .tf-btn-primary:active { transform: scale(0.97); }

        .tf-btn-outline {
          display: inline-flex; align-items: center; justify-content: center;
          padding: 13px 36px; border-radius: 50px;
          background: transparent; color:  #C9922A;
         border: 1.5px solid #C9922A;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px; font-weight: 600; letter-spacing: 0.5px;
          cursor: pointer; transition: all 0.25s;
          text-decoration: none;
        }
        .tf-btn-outline:hover { background: #f97316; color: #fff; transform: translateY(-2px); }

        .stat-card {
          background: #141414; border: 1px solid #222;
          border-radius: 20px; padding: 28px 24px;
          transition: border-color 0.3s, transform 0.3s;
        }
        .stat-card:hover { border-color: #f97316; transform: translateY(-6px); }

        .feat-card {
          background: #111; border: 1px solid #1e1e1e;
          border-radius: 24px; padding: 32px 28px;
          transition: all 0.35s;
        }
        .feat-card:hover { border-color: rgba(249,115,22,0.4); transform: translateY(-4px); background: #141414; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeRight {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(249,115,22,0.4); }
          50% { box-shadow: 0 0 0 14px rgba(249,115,22,0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .animate-fadeUp { animation: fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) forwards; }
        .animate-fadeLeft { animation: fadeLeft 1s cubic-bezier(0.22,1,0.36,1) forwards; }
        .animate-fadeRight { animation: fadeRight 1s cubic-bezier(0.22,1,0.36,1) forwards; }

        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.35s; }
        .delay-4 { animation-delay: 0.5s; }
        .delay-5 { animation-delay: 0.65s; }

        .badge-float { animation: float 3s ease-in-out infinite; }
        .badge-pulse { animation: pulse 2.5s ease-in-out infinite; }

        .divider-line {
          width: 60px; height: 3px;
          background: linear-gradient(90deg, #f97316, #dc2626);
          border-radius: 2px; margin: 16px 0 24px;
        }

        @media (max-width: 768px) {
          .hero-title { font-size: clamp(2.2rem, 9vw, 4.5rem) !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .feat-grid { grid-template-columns: 1fr !important; }
          .btn-group { flex-direction: column; align-items: center; }
          .tf-btn-primary, .tf-btn-outline { width: 100%; max-width: 320px; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }

        .shimmer-text {
          background: linear-gradient(90deg, #f97316 0%, #fbbf24 40%, #f97316 60%, #dc2626 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s linear infinite;
        }
      `}</style>

      {/* ── HERO SECTION ── */}
      <section className="menu-login" style={{
        position: "relative", minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "40px 24px",
      }}>
        {/* BG IMAGE */}
        <div className="menu-login" style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop')",
          backgroundSize: "cover", backgroundPosition: "center",
        }} />
        {/* GRADIENT OVERLAY */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.7) 50%, rgba(10,10,10,1) 100%)",
        }} />

        {/* DECORATIVE ORBS */}
        <div style={{
          position: "absolute", top: "20%", left: "10%",
          width: 300, height: 300, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "25%", right: "8%",
          width: 250, height: 250, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(220,38,38,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ position: "relative", zIndex: 10, maxWidth: 860, textAlign: "center", opacity: heroLoaded ? 1 : 0 }}>
          {/* TAG */}
          <div
            className={heroLoaded ? "animate-fadeUp delay-1" : ""}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              opacity: 0,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12, fontWeight: 600, letterSpacing: "4px",
              textTransform: "uppercase", color: "#f97316",
              marginBottom: 20,
            }}
          >
            <span className="menu-login" style={{ width: 32, height: 1.5, background: "#f97316", display: "inline-block" }} />
            Welcome To Tandoori Flames
            <span style={{ width: 32, height: 1.5, background: "#f97316", display: "inline-block" }} />
          </div>

          {/* HEADING */}
          <h1
            className={`hero-title ${heroLoaded ? "animate-fadeUp delay-2" : ""}`}
            style={{
              opacity: 0,
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              fontWeight: 900, lineHeight: 1.1,
              marginBottom: 24, letterSpacing: "-0.5px",
            }}
          >
            The Home Of
            <br />
            <span className="shimmer-text ">Delicious Tandoori</span>
            <br />
            Experience
          </h1>

          {/* SUB */}
          <p
            className={heroLoaded ? "animate-fadeUp delay-3" : ""}
            style={{
              opacity: 0,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
              lineHeight: 1.8, color: "#a1a1aa",
              maxWidth: 640, margin: "0 auto 40px",
            }}
          >
            Experience premium Indian dining with smoky tandoori flavors, handcrafted recipes,
            luxury ambience, and unforgettable taste prepared by expert chefs using traditional clay ovens.
          </p>

          {/* BUTTONS */}
          <div
            className={`btn-group ${heroLoaded ? "animate-fadeUp delay-4" : ""}`}
            style={{ opacity: 0, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}
          >
            <button className="tf-btn-primary">🔥 Explore Menu</button>
            <button className="tf-btn-outline">Reserve A Table</button>
          </div>

          {/* SCROLL HINT */}
          <div
            className={heroLoaded ? "animate-fadeUp delay-5" : ""}
            style={{ opacity: 0, marginTop: 64, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}
          >
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "3px", color: "#555", textTransform: "uppercase" }}>Scroll</span>
            <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, #f97316, transparent)" }} />
          </div>
        </div>
      </section>

      {/* ── ABOUT SECTION ── */}
      <section style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <div
          ref={aboutRef}
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(40px, 6vw, 80px)",
            alignItems: "center",
          }}
        >
          {/* LEFT: IMAGE */}
          <div
            className={aboutInView ? "animate-fadeLeft" : ""}
            style={{ opacity: 0, position: "relative" }}
          >
            <div style={{
              position: "absolute", inset: -12,
              border: "1px solid rgba(249,115,22,0.2)",
              borderRadius: 36, zIndex: 0,
            }} />
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop"
              alt="Tandoori Flames Restaurant"
              style={{
                position: "relative", zIndex: 1,
                width: "100%", height: "clamp(320px, 45vw, 580px)",
                objectFit: "cover", borderRadius: 28,
                display: "block",
              }}
            />

            {/* BADGE */}
            <div
              className="badge-float badge-pulse"
              style={{
                position: "absolute", bottom: -20, right: -20, zIndex: 2,
                background: "linear-gradient(135deg, #f97316, #dc2626)",
                borderRadius: 24, padding: "24px 28px",
                textAlign: "center", minWidth: 120,
              }}
            >
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.6rem", fontWeight: 900, lineHeight: 1 }}>15+</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, marginTop: 6, opacity: 0.9 }}>Years of Excellence</div>
            </div>

            {/* TOP-LEFT ACCENT */}
            <div style={{
              position: "absolute", top: -20, left: -20, zIndex: 2,
              background: "#141414", border: "1px solid #222",
              borderRadius: 20, padding: "16px 20px",
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <span style={{ fontSize: 24 }}>🏆</span>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#71717a" }}>Rated</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: "#f97316" }}>Best in City</div>
              </div>
            </div>
          </div>

          {/* RIGHT: CONTENT */}
          <div
            className={aboutInView ? "animate-fadeRight" : ""}
            style={{ opacity: 0 }}
          >
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12, fontWeight: 600, letterSpacing: "4px",
              textTransform: "uppercase", color: "#f97316",
            }}>About Us</p>

            <div className="divider-line" />

            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3.4rem)",
              fontWeight: 900, lineHeight: 1.15,
              marginBottom: 24,
            }}>
              Bringing The Real Taste Of{" "}
              <span style={{ color: "#f97316" }}>India's Tandoori Culture</span>
            </h2>

            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 16, lineHeight: 1.85, color: "#71717a", marginBottom: 18,
            }}>
              Tandoori Flames is a premium Indian restaurant known for authentic tandoori cuisine,
              rich flavors, and unforgettable dining experiences. Every dish is prepared with
              handpicked spices, fresh ingredients, and traditional cooking methods passed down for generations.
            </p>

            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 16, lineHeight: 1.85, color: "#71717a", marginBottom: 32,
            }}>
              From Tandoori Chicken to Paneer Tikka, Butter Chicken to Seekh Kebabs — every plate
              is a celebration of India's rich culinary heritage, served in a luxury ambience
              you'll never forget.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button className="tf-btn-primary">Our Story</button>
              <button className="tf-btn-outline">View Menu</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS SECTION ── */}
      <section style={{ padding: "60px 24px 100px", maxWidth: 1200, margin: "0 auto" }}>
        <div
          ref={statsRef}
          className="stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 16,
          }}
        >
          {stats.map((item, i) => (
            <div
              key={i}
              className={`stat-card ${statsInView ? "animate-fadeUp" : ""}`}
              style={{ opacity: 0, animationDelay: `${i * 0.12}s`, textAlign: "center" }}
            >
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                fontWeight: 900, color: "#f97316", marginBottom: 10,
              }}>{item.number}</div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14, color: "#71717a", fontWeight: 400,
              }}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section style={{
        padding: "80px 24px 120px",
        background: "#3D0A0A",
        borderTop: "1px solid #141414",
        borderBottom: "1px solid #141414",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto"}}>
          {/* HEADING */}
          <div style={{ textAlign: "center", marginBottom: 60, }}>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12, fontWeight: 600, letterSpacing: "4px",
              textTransform: "uppercase", color: "#f97316", marginBottom: 12,
            }}>Why Choose Us</p>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 900,
            }}>
              What Makes Us{" "}
              <span style={{ color: "#f97316" }}>Extraordinary</span>
            </h2>
          </div>

          <div
            ref={featRef}
            className="feat-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}
          >
            {features.map((f, i) => (
              <div
                key={i}
                className={`feat-card ${featInView ? "animate-fadeUp" : ""}`}
                style={{ opacity: 0, animationDelay: `${i * 0.15}s` }}
              >
                <div style={{ fontSize: 36, marginBottom: 20 }}>{f.icon}</div>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 22, fontWeight: 700, marginBottom: 12,
                }}>{f.title}</h3>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 15, lineHeight: 1.75, color: "#71717a",
                }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
        <Footer/>

    </div>
    </>
  );
};

export default About;