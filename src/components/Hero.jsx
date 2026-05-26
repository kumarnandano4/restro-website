import { useEffect, useState, useRef } from "react";

const slides = [
  {
    image: "https://www.easycookingwithmolly.com/wp-content/uploads/2023/11/air-fryer-whole-tandoori-chicken-3.jpg",
    tag: "Chef's Signature",
    title: "Fresh &",
    titleGold: "Delicious",
    titleEnd: "Food",
    desc: "Experience world-class taste crafted by master chefs — delivered hot, fresh, and unforgettable.",
    button: "Order Now",
    path: "/menu",
  },
  {
    image: "https://www.tamingtwins.com/wp-content/uploads/2024/07/tandoor-chicken-10.jpg",
    tag: "Tandoor Artistry",
    title: "Gourmet",
    titleGold: "Tandoori",
    titleEnd: "Delights",
    desc: "Juicy, flame-kissed and slow-marinated — our tandoor secrets have been perfected over decades.",
    button: "View Menu",
    path: "/menu",
  },
  {
    image: "https://sinfullyspicy.com/wp-content/uploads/2014/07/1200-by-1200-images-2.jpg",
    tag: "Fine Dining",
    title: "A Royal",
    titleGold: "Dining",
    titleEnd: "Experience",
    desc: "Luxury ambiance, impeccable service, and flavours that linger long after the last bite.",
    button: "Book Table",
    path: "/contact",
  },
];

const SMOKE_COUNT = 18;

function SmokeParticle({ id }) {
  const style = {
    position: "absolute",
    left: `${8 + (id * 5.2) % 84}%`,
    bottom: `${10 + (id * 7) % 30}%`,
    width: `${60 + (id * 13) % 80}px`,
    height: `${60 + (id * 13) % 80}px`,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255,255,255,0.055) 0%, transparent 70%)",
    animation: `smokeRise ${7 + (id % 5)}s ease-in ${(id * 0.6) % 5}s infinite`,
    pointerEvents: "none",
    filter: "blur(8px)",
    zIndex: 4,
  };
  return <div style={style} />;
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const timerRef = useRef(null);

  const goTo = (i) => {
    if (transitioning) return;
    setPrev(index);
    setTransitioning(true);
    setTimeout(() => {
      setIndex(i);
      setTransitioning(false);
      setPrev(null);
    }, 900);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setIndex((cur) => {
        const next = (cur + 1) % slides.length;
        setPrev(cur);
        setTransitioning(true);
        setTimeout(() => { setTransitioning(false); setPrev(null); }, 900);
        return next;
      });
    }, 5000);
    return () => clearInterval(timerRef.current);
  }, []);

  const current = slides[index];
  const prevSlide = prev !== null ? slides[prev] : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Cinzel:wght@400;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap');

        .rb-hero * { box-sizing: border-box; }

        .rb-hero {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 560px;
          overflow: hidden;
          background: #1a0505;
          font-family: 'Cormorant Garamond', serif;
        }

        /* BG IMAGES */
        .rb-bg {
          position: absolute; inset: 0;
          background-size: cover; background-position: center;
          transition: opacity 0.9s ease, transform 6s ease;
          transform: scale(1.08);
          will-change: transform, opacity;
        }
        .rb-bg.active { opacity: 1; transform: scale(1.0); }
        .rb-bg.exiting { opacity: 0; transform: scale(1.06); }
        .rb-bg.hidden { opacity: 0; }

        /* LAYERED OVERLAYS */
        .rb-overlay-base {
          position: absolute; inset: 0; z-index: 2;
          background: linear-gradient(
            to top,
            rgba(20,2,2,0.97) 0%,
            rgba(40,5,5,0.75) 30%,
            rgba(0,0,0,0.35) 65%,
            rgba(0,0,0,0.15) 100%
          );
        }
        .rb-overlay-vignette {
          position: absolute; inset: 0; z-index: 3;
          background: radial-gradient(ellipse at center, transparent 40%, rgba(10,2,2,0.65) 100%);
        }
        .rb-overlay-gold {
          position: absolute; inset: 0; z-index: 2;
          background: radial-gradient(ellipse at 50% 80%, rgba(180,110,20,0.18) 0%, transparent 65%);
        }

        /* SMOKE */
        @keyframes smokeRise {
          0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
          15%  { opacity: 1; }
          70%  { opacity: 0.5; }
          100% { transform: translateY(-180px) translateX(30px) scale(2.2); opacity: 0; }
        }

        /* TOP BORDER */
        .rb-gold-bar {
          position: absolute; top: 0; left: 0; right: 0; height: 3px; z-index: 20;
          background: linear-gradient(90deg, transparent 0%, #C9922A 20%, #F0C060 50%, #C9922A 80%, transparent 100%);
        }
        .rb-bottom-bar {
          position: absolute; bottom: 0; left: 0; right: 0; height: 2px; z-index: 20;
          background: linear-gradient(90deg, transparent 0%, #7A4A10 30%, #C9922A 50%, #7A4A10 70%, transparent 100%);
        }

        /* CONTENT */
        .rb-content {
          position: absolute; inset: 0; z-index: 10;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          text-align: center; padding: 2rem 1.5rem;
        }

        /* TAG */
        .rb-tag {
          font-family: 'Cinzel', serif;
          font-size: clamp(9px, 1.8vw, 12px);
          letter-spacing: 5px; text-transform: uppercase;
          color: ;
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 1.2rem;
          animation: fadeDown 0.7s ease forwards;
        }
        .rb-tag::before, .rb-tag::after {
          content: ''; display: block;
          width: clamp(24px, 5vw, 48px); height: 1px;
          background: linear-gradient(90deg, transparent, #C9922A);
        }
        .rb-tag::after { background: linear-gradient(90deg, #C9922A, transparent); }

        /* TITLE */
        .rb-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(36px, 8vw, 88px);
          font-weight: 900;
          line-height: 1.05;
          color: #F5EDD6;
          margin-bottom: 0.6rem;
          text-shadow: 0 4px 30px rgba(0,0,0,0.8), 0 0 80px rgba(180,80,20,0.25);
          animation: fadeUp 0.75s ease forwards;
        }
        .rb-title-gold { color: #E8B84B; }

        /* ORN LINE */
        .rb-ornament {
          color: #C9922A; font-size: clamp(16px, 3vw, 22px);
          letter-spacing: 8px; margin: 0.6rem 0;
          animation: fadeUp 0.85s ease 0.1s forwards; opacity: 0;
        }

        /* DESC */
        .rb-desc {
          font-size: clamp(14px, 2.2vw, 18px);
          font-style: italic; font-weight: 300;
          color: rgba(245,237,214,0.78);
          max-width: 540px; line-height: 1.8;
          margin-bottom: 2.2rem;
          animation: fadeUp 0.9s ease 0.2s forwards; opacity: 0;
        }

        /* BUTTONS */
        .rb-btns {
          display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center;
          animation: fadeUp 1s ease 0.35s forwards; opacity: 0;
        }
        .rb-btn-primary {
          font-family: 'Cinzel', serif;
          font-size: clamp(10px, 1.5vw, 12px); letter-spacing: 2.5px; text-transform: uppercase;
          background: linear-gradient(135deg, #B87820, #C9922A, #E8B84B);
          color: #2A0808; border: none; cursor: pointer;
          padding: clamp(12px, 2vw, 16px) clamp(24px, 4vw, 40px);
          font-weight: 600;
          position: relative; overflow: hidden;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 20px rgba(200,130,20,0.4);
          text-decoration: none; display: inline-block;
        }
        .rb-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(200,130,20,0.6); }
        .rb-btn-primary::after {
          content: ''; position: absolute; top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
          transition: left 0.5s ease;
        }
        .rb-btn-primary:hover::after { left: 150%; }

        .rb-btn-ghost {
          font-family: 'Cinzel', serif;
          font-size: clamp(10px, 1.5vw, 12px); letter-spacing: 2.5px; text-transform: uppercase;
          background: transparent;
          color: #F5EDD6; cursor: pointer;
          padding: clamp(10px, 2vw, 14px) clamp(22px, 4vw, 36px);
          font-weight: 400;
          border: 1px solid rgba(245,237,214,0.4);
          transition: border-color 0.2s, color 0.2s;
          text-decoration: none; display: inline-block;
        }
        .rb-btn-ghost:hover { border-color: #E8B84B; color: #E8B84B; }

        /* DOTS */
        .rb-dots {
          position: absolute; bottom: clamp(24px, 5vw, 40px); left: 50%; transform: translateX(-50%);
          display: flex; gap: 10px; z-index: 15;
        }
        .rb-dot {
          width: 28px; height: 3px; cursor: pointer;
          background: rgba(245,237,214,0.25);
          transition: background 0.3s, width 0.3s;
          border: none; padding: 0;
        }
        .rb-dot.active { background: #C9922A; width: 44px; }

        /* SLIDE NUMBER */
        .rb-counter {
          position: absolute; right: clamp(16px, 4vw, 40px); bottom: clamp(24px, 5vw, 40px);
          z-index: 15; font-family: 'Cinzel', serif; font-size: 11px;
          color: rgba(201,146,42,0.7); letter-spacing: 3px;
        }

        /* SCROLL CUE */
        .rb-scroll {
          position: absolute; bottom: clamp(60px, 10vw, 80px); left: 50%; transform: translateX(-50%);
          z-index: 15; display: flex; flex-direction: column; align-items: center; gap: 6px;
        }
        .rb-scroll span {
          font-family: 'Cinzel', serif; font-size: 9px;
          letter-spacing: 3px; text-transform: uppercase; color: rgba(201,146,42,0.6);
        }
        .rb-scroll-line {
          width: 1px; height: 36px;
          background: linear-gradient(to bottom, rgba(201,146,42,0.6), transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.2); }
        }

        /* CORNER ORNAMENTS */
        .rb-corner {
          position: absolute; z-index: 15; width: clamp(40px, 8vw, 70px); height: clamp(40px, 8vw, 70px);
          border-color: rgba(201,146,42,0.35); border-style: solid;
          pointer-events: none;
        }
        .rb-corner-tl { top: 20px; left: 20px; border-width: 2px 0 0 2px; }
        .rb-corner-tr { top: 20px; right: 20px; border-width: 2px 2px 0 0; }
        .rb-corner-bl { bottom: 20px; left: 20px; border-width: 0 0 2px 2px; }
        .rb-corner-br { bottom: 20px; right: 20px; border-width: 0 2px 2px 0; }

        @media (max-width: 480px) {
          .rb-corner { width: 30px; height: 30px; top: 12px !important; bottom: 12px !important; left: 12px !important; right: 12px !important; }
          .rb-desc { max-width: 95vw; }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="rb-hero">
        {/* GOLD BARS */}
        <div className="rb-gold-bar" />
        <div className="rb-bottom-bar" />

        {/* CORNER ORNAMENTS */}
        <div className="rb-corner rb-corner-tl" />
        <div className="rb-corner rb-corner-tr" />
        <div className="rb-corner rb-corner-bl" />
        <div className="rb-corner rb-corner-br" />

        {/* PREV IMAGE (fade out) */}
        {prevSlide && (
          <div
            className="rb-bg exiting"
            style={{ backgroundImage: `url(${prevSlide.image})` }}
          />
        )}

        {/* CURRENT IMAGE */}
        <div
          className={`rb-bg ${transitioning ? "hidden" : "active"}`}
          style={{ backgroundImage: `url(${current.image})` }}
        />

        {/* OVERLAYS */}
        <div className="rb-overlay-base" />
        <div className="rb-overlay-gold" />
        <div className="rb-overlay-vignette" />

        {/* SMOKE PARTICLES */}
        {Array.from({ length: SMOKE_COUNT }, (_, i) => (
          <SmokeParticle key={i} id={i} />
        ))}

        {/* CONTENT */}
        <div className="rb-content" key={index}>
          <div className="rb-tag">{current.tag}</div>
          <h1 className="rb-title">
            {current.title}{" "}
            <span className="rb-title-gold">{current.titleGold}</span>
            <br />{current.titleEnd}
          </h1>
          <div className="rb-ornament">✦ &nbsp; ✦ &nbsp; ✦</div>
          <p className="rb-desc">{current.desc}</p>
          <div className="rb-btns">
            <a href={current.path} className="rb-btn-primary">{current.button}</a>
            <a href="/menu" className="rb-btn-ghost">Explore Menu</a>
          </div>
        </div>

        {/* SCROLL INDICATOR */}
        <div className="rb-scroll">
          <span>Scroll</span>
          <div className="rb-scroll-line" />
        </div>

        {/* DOTS */}
        <div className="rb-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`rb-dot${i === index ? " active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* COUNTER */}
        <div className="rb-counter">
          0{index + 1} / 0{slides.length}
        </div>
      </div>
    </>
  );
}
