import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import "animate.css";
import Footer from "../components/Footer";

/* ── fade-up variant for framer-motion ── */
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

/* ── contact info cards ── */
const contactInfo = [
  {
    icon: "📍",
    title: "Visit Us",
    lines: ["123, Tandoori Lane, Connaught Place", "New Delhi – 110001, India"],
  },
  {
    icon: "📞",
    title: "Call Us",
    lines: ["+91 98765 43210", "+91 11 4567 8900"],
  },
  {
    icon: "📧",
    title: "Email Us",
    lines: ["hello@tandooriflames.in",],
  },
  {
    icon: "🕐",
    title: "Opening Hours",
    lines: ["Mon – Fri: 11am – 11pm", "Sat – Sun: 10am – Midnight"],
  },
];

/* ── social links ── */
const socials = [
  { label: "Instagram", href: "#", icon: "📸" },
  { label: "Facebook",  href: "#", icon: "💬" },
  { label: "WhatsApp",  href: "#", icon: "💚" },
  { label: "YouTube",   href: "#", icon: "▶️" },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", guests: "", date: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1800);
  };

  return (
    <>
      <Navbar />

      {/* Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

        .tf-input {
          width: 100%;
          background: #111;
          border: 1px solid #2a2a2a;
          border-radius: 14px;
          padding: 14px 18px;
          color: #fff;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.25s, box-shadow 0.25s;
        }
        .tf-input:focus {
          border-color: #f97316;
          box-shadow: 0 0 0 3px rgba(249,115,22,0.15);
        }
        .tf-input::placeholder { color: #555; }

        .tf-label {
          display: block;
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #71717a;
          margin-bottom: 8px;
        }

        @keyframes spin360 {
          to { transform: rotate(360deg); }
        }
        .spinner {
          width: 20px; height: 20px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin360 0.7s linear infinite;
        }

        select.tf-input option { background: #111; }
      `}</style>

      <div
        className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >

        {/* ══════════════════════════════
            HERO BANNER
        ══════════════════════════════ */}
        <section className="relative flex items-center justify-center text-center overflow-hidden h-screen"
          style={{ minHeight: "52vh", paddingTop: "10px", paddingBottom: "90px" }}
        >
          {/* BG */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1600&auto=format&fit=crop')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-[#0a0a0a]" />

          {/* Orange glow orb */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle,rgba(249,115,22,0.18) 0%,transparent 70%)" }} />

          <div className="relative z-10 px-4 sm:px-8">
            {/* Tag — animate.css */}
            <p className="animate__animated animate__fadeInDown animate__delay-1s
              text-orange-500 uppercase tracking-[4px] text-[10px] sm:text-xs font-semibold mb-4
              inline-flex items-center gap-2"
            >
              <span className="inline-block w-6 h-px bg-orange-500" />
              Get In Touch
              <span className="inline-block w-6 h-px bg-orange-500" />
            </p>

            <h1
              className="animate__animated animate__fadeInUp animate__delay-1s
                font-black leading-[1.08] mb-5
                text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              We'd Love To
              <br />
              <span style={{
                background: "linear-gradient(90deg,#f97316,#fbbf24,#f97316,#dc2626)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Hear From You
              </span>
            </h1>

            <p className="animate__animated animate__fadeInUp animate__delay-2s
              text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto"
            >
              Reserve a table, ask a question, or just say hello — our team is always ready to serve you with warmth.
            </p>
          </div>
        </section>

        {/* ══════════════════════════════
            CONTACT INFO CARDS
        ══════════════════════════════ */}
        <div className=" flex justify-center md:h-[200px] items-center   ">

        <section className="px-4 sm:px-8 md:px-16 py-12 max-w-7xl mx-auto ">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((card, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={i}
                whileHover={{ y: -6, borderColor: "rgba(249,115,22,0.6)" }}
                className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-5 sm:p-6 gap-3 cursor-default transition-colors duration-300"
              >



                <div className=" w-[300px] h-[150px] rounded-2xl  flex flex-col items-center justify-content   text-5xl ">
                <div className=" h-[40px] flex items-center ">
                <p className="text-orange-500 text-[11px] font-semibold tracking-[3px] uppercase  ">
                  {card.title}
                </p>
                 </div>
                <div>
                  {card.lines.map((line, j) => (
                    <p key={j} className="text-zinc-300 text-sm leading-relaxed">{line}</p>
                  ))}
                </div>
                
                  </div>




              </motion.div>
            ))}
          </div>
        </section>
        </div>

        {/* ══════════════════════════════
            MAIN CONTENT — FORM + MAP
        ══════════════════════════════ */}
        <div >

        </div>
        <section className="px-4 sm:px-8 md:px-16 pb-20  mx-auto h-screen  md:flex items-center justify-center" >
          <div className=" ">
          <div className="md:w-[90%] flex justify-center items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-8 ">

            {/* ── LEFT: BOOKING FORM ── */}

            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="bg-[#111] border border-[#1e1e1e] rounded-3xl p-6 sm:p-8 md:p-10"
            >

            

              {/* Form heading */}
              <div className="h-[40px] flex items-center ">
              <p className="text-orange-500 text-[10px] sm:text-xs font-semibold tracking-[4px] uppercase mb-2  w-50 flex justify-center  ">
                Book A Table
              </p>
              </div>

              <div className="w-12 h-[3px] rounded-sm bg-gradient-to-r from-orange-500 to-red-600 mb-5" />
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight mb-8"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Make A Reservation
              </h2>

              {submitted ? (
                /* ── SUCCESS STATE ── */
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center text-center py-16 gap-4"
                >
                  <div className="text-6xl animate__animated animate__bounceIn">🎉</div>
                  <h3
                    className="text-2xl font-black text-orange-500"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >Reservation Received!</h3>
                  <p className="text-zinc-400 text-sm max-w-xs leading-relaxed">
                    Thank you! We'll confirm your table within 30 minutes. See you soon at Tandoori Flames!
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name:"",email:"",phone:"",guests:"",date:"",message:"" }); }}
                    className="mt-4 px-8 py-3 w-25 rounded-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-sm font-semibold transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(249,115,22,0.4)]"
                  >
                    Book Again
                  </button>
                  
                </motion.div>

              ) : (
                /* ── FORM ── */
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                  {/* Row 1: Name + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="tf-label">Your Name</label>
                      <input
                        className="tf-input"
                        name="name" type="text" placeholder="Rahul Sharma"
                        value={form.name} onChange={handleChange} required
                      />
                    </div>
                    <div>
                      <label className="tf-label">Phone Number</label>
                      <input
                        className="tf-input"
                        name="phone" type="tel" placeholder="+91 98765 43210"
                        value={form.phone} onChange={handleChange} required
                      />
                    </div>
                  </div>

                  {/* Row 2: Email */}
                  <div>
                    <label className="tf-label">Email Address</label>
                    <input
                      className="tf-input"
                      name="email" type="email" placeholder="rahul@email.com"
                      value={form.email} onChange={handleChange} required
                    />
                  </div>

                  {/* Row 3: Guests + Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="tf-label">Number of Guests</label>
                      <select
                        className="tf-input"
                        name="guests" value={form.guests} onChange={handleChange} required
                      >
                        <option value="" disabled>Select guests</option>
                        {[1,2,3,4,5,6,7,8,"9+"].map(n => (
                          <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="tf-label">Date & Time</label>
                      <input
                        className="tf-input"
                        name="date" type="datetime-local"
                        value={form.date} onChange={handleChange} required
                        style={{ colorScheme: "dark" }}
                      />
                    </div>
                  </div>

                  {/* Row 4: Message */}
                  <div>
                    <label className="tf-label">Special Request</label>
                    <textarea
                      className="tf-input resize-none"
                      name="message" rows={4}
                      placeholder="Any dietary restrictions, occasion details, seating preference..."
                      value={form.message} onChange={handleChange}
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    disabled={loading}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold text-sm tracking-wide border-none cursor-pointer transition-all duration-200 hover:shadow-[0_12px_32px_rgba(249,115,22,0.4)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {loading ? (
                      <>
                        <div className="spinner" />
                        Sending…
                      </>
                    ) : (
                      "🔥 Confirm Reservation"
                    )}
                  </motion.button>

                </form>
              )}
            </motion.div>

            {/* ── RIGHT: MAP + SOCIAL + QUICK CONTACT ── */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="flex flex-col gap-6"
            >

              {/* MAP */}
              <div className="rounded-3xl overflow-hidden border border-[#1e1e1e]" > 
                <iframe
                  title="Tandoori Flames Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0!2d77.2167!3d28.6304!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM3JzQ5LjQiTiA3N8KwMTMnMDAuMSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  width="100%" height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen="" loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* QUICK CALL / WHATSAPP BUTTONS */}
              <div className="grid grid-cols-2 gap-3">
                <motion.a
                  href="tel:+919876543210"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#111] border border-[#2a2a2a] text-white text-sm font-semibold transition-colors hover:border-orange-500"
                >
                  📞 Call Now
                </motion.a>
                <motion.a
                  href="https://wa.me/919876543210"
                  target="_blank" rel="noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#111] border border-[#2a2a2a] text-white text-sm font-semibold transition-colors hover:border-green-500"
                >
                  💚 WhatsApp
                </motion.a>
              </div>

              {/* SOCIAL SECTION */}
              <div className="bg-[#111] border border-[#1e1e1e] rounded-3xl p-6 sm:p-8">
                <p className="text-orange-500 text-[10px] font-semibold tracking-[4px] uppercase mb-2">Follow Us</p>
                <div className="w-10 h-[3px] bg-gradient-to-r from-orange-500 to-red-600 rounded-sm mb-5" />
                <h3
                  className="text-xl sm:text-2xl font-black mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >Stay Connected</h3>
                <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                  Follow us for daily specials, behind-the-scenes tandoor action, and exclusive offers.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {socials.map((s, i) => (
                    <motion.a
                      key={i}
                      href={s.href}
                      whileHover={{ y: -3, borderColor: "rgba(249,115,22,0.6)" }}
                      whileTap={{ scale: 0.96 }}
                      className="flex items-center gap-2.5 px-4 py-3 bg-[#161616] border border-[#222] rounded-xl text-sm font-medium text-zinc-300 transition-colors"
                    >
                      <span className="text-lg">{s.icon}</span>
                      {s.label}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* TIMING HIGHLIGHT */}
              <motion.div
                whileHover={{ borderColor: "rgba(249,115,22,0.5)" }}
                className="bg-gradient-to-br from-orange-500/10 to-red-600/5 border border-orange-500/20 rounded-3xl p-6 flex items-center gap-5 transition-colors duration-300"
              >
                <div className="text-4xl shrink-0">🔥</div>
                <div>
                  <p className="text-orange-400 text-xs font-semibold tracking-[3px] uppercase mb-1">Open Today</p>
                  <p className="text-white font-semibold text-base" style={{ fontFamily: "'Playfair Display', serif" }}>
                    11:00 AM – 11:00 PM
                  </p>
                  <p className="text-zinc-500 text-xs mt-1">Last order at 10:30 PM · Dine-in & Takeaway</p>
                </div>
              </motion.div>

            </motion.div>
          </div>
          </div>
             </div>
        </section>

      </div>
        <Footer/>
    </>
  );
};

export default Contact;