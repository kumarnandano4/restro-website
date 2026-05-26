import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { increaseQuantity, decreaseQuantity, removeFromCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

/* ─── CUSTOM KEYFRAMES ────────────────────────────────────────────── */
const keyframes = `
  @keyframes smokeRise {
    0%   { transform: translateY(0) scale(1); opacity: 0; }
    15%  { opacity: 0.6; }
    100% { transform: translateY(-140px) scale(2); opacity: 0; }
  }
  @keyframes shimmer {
    0% { left: -100%; }
    100% { left: 150%; }
  }
  @keyframes goldPulse {
    0%, 100% { box-shadow: 0 0 30px rgba(232,184,75,0.3); }
    50%       { box-shadow: 0 0 60px rgba(232,184,75,0.6); }
  }
`;

/* ─── SVG DECORATIONS ──────────────────────────────────────────────── */
const CrownSVG = ({ size = 64 }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 80 50" fill="none">
    <path d="M5 45 L15 15 L30 35 L40 5 L50 35 L65 15 L75 45 Z" fill="url(#cg1)" />
    <circle cx="5" cy="46" r="3.5" fill="#D4AF37" />
    <circle cx="40" cy="5" r="3.5" fill="#D4AF37" />
    <circle cx="75" cy="46" r="3.5" fill="#D4AF37" />
    <defs>
      <linearGradient id="cg1" x1="0" y1="0" x2="80" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E8B84B" />
        <stop offset="100%" stopColor="#7A4A10" />
      </linearGradient>
    </defs>
  </svg>
);

const DividerSVG = () => (
  <svg viewBox="0 0 320 20" fill="none" className="w-full max-w-xs mx-auto">
    <line x1="0" y1="10" x2="125" y2="10" stroke="url(#dg1)" strokeWidth="1" />
    <polygon points="140,4 155,10 140,16" fill="#C9922A" />
    <polygon points="155,4 170,10 155,16" fill="#E8B84B" opacity="0.5" />
    <polygon points="170,4 155,10 170,16" fill="#C9922A" />
    <line x1="185" y1="10" x2="320" y2="10" stroke="url(#dg2)" strokeWidth="1" />
    <defs>
      <linearGradient id="dg1" x1="0" y1="0" x2="125" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#C9922A" stopOpacity="0" />
        <stop offset="100%" stopColor="#C9922A" />
      </linearGradient>
      <linearGradient id="dg2" x1="0" y1="0" x2="135" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#C9922A" />
        <stop offset="100%" stopColor="#C9922A" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

const StarRow = ({ count = 5, size = 12 }) => (
  <div className="flex gap-1">
    {[...Array(count)].map((_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="#C9922A">
        <path d="M12 2l2.9 7.5H22.4l-5.6 4.7 2.1 7.3L12 17.3l-6.9 4.2 2.1-7.3L1.6 9.5H9.1Z" />
      </svg>
    ))}
  </div>
);

const ForkKnifeSVG = () => (
  <svg viewBox="0 0 40 60" fill="none" width="18" height="28">
    <line x1="8" y1="4" x2="8" y2="28" stroke="#C9922A" strokeWidth="2" strokeLinecap="round" />
    <line x1="15" y1="4" x2="15" y2="28" stroke="#C9922A" strokeWidth="2" strokeLinecap="round" />
    <path d="M8 4 Q11.5 2 15 4" stroke="#C9922A" strokeWidth="1.5" fill="none" />
    <line x1="11" y1="28" x2="11" y2="56" stroke="#C9922A" strokeWidth="2" strokeLinecap="round" />
    <line x1="28" y1="4" x2="28" y2="20" stroke="#C9922A" strokeWidth="2" strokeLinecap="round" />
    <path d="M28 20 Q29 28 32 30 L32 56" stroke="#C9922A" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

const ShieldSVG = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L3 6v6c0 5 4.02 9.7 9 11 4.98-1.3 9-6 9-11V6L12 2Z" fill="url(#sg1)" />
    <path d="M8.5 12.5l2 2 5-5" stroke="#2A0808" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <defs>
      <linearGradient id="sg1" x1="3" y1="2" x2="21" y2="23" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E8B84B" />
        <stop offset="100%" stopColor="#7A4A10" />
      </linearGradient>
    </defs>
  </svg>
);

/* ─── SMOKE PARTICLES ──────────────────────────────────────────────── */
function SmokeParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-gradient-radial from-amber-800/10 to-transparent blur-xl"
          style={{
            left: `${10 + (i * 9.3) % 80}%`,
            bottom: `${5 + (i * 6) % 20}%`,
            width: `${50 + (i * 15) % 70}px`,
            height: `${50 + (i * 15) % 70}px`,
            animation: `smokeRise ${8 + (i % 4)}s ease-in ${(i * 0.8) % 6}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ─── ANIMATED PAYMENT FIELDS ─────────────────────────────────────── */
const CardFields = () => (
  <motion.div
    key="card"
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: "auto" }}
    exit={{ opacity: 0, height: 0 }}
    transition={{ duration: 0.38 }}
    className="overflow-hidden mt-4 flex flex-col gap-3"
  >
    <input className="w-full bg-[#0d0202] border border-[#3a1a1a] rounded-none px-4 py-3 text-[#F5EDD6] font-serif text-sm focus:border-[#C9922A] focus:ring-0 focus:outline-none transition-all" placeholder="Card Number  ····  ····  ····  ····" />
    <div className="grid grid-cols-2 gap-3">
      <input className="w-full bg-[#0d0202] border border-[#3a1a1a] rounded-none px-4 py-3 text-[#F5EDD6] font-serif text-sm focus:border-[#C9922A] focus:ring-0 focus:outline-none" placeholder="MM / YY" />
      <input className="w-full bg-[#0d0202] border border-[#3a1a1a] rounded-none px-4 py-3 text-[#F5EDD6] font-serif text-sm focus:border-[#C9922A] focus:ring-0 focus:outline-none" type="password" placeholder="CVV" />
    </div>
    <input className="w-full bg-[#0d0202] border border-[#3a1a1a] rounded-none px-4 py-3 text-[#F5EDD6] font-serif text-sm focus:border-[#C9922A] focus:ring-0 focus:outline-none" placeholder="Name on Card" />
  </motion.div>
);

const UpiField = () => (
  <motion.div
    key="upi"
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: "auto" }}
    exit={{ opacity: 0, height: 0 }}
    transition={{ duration: 0.35 }}
    className="overflow-hidden mt-4"
  >
    <input className="w-full bg-[#0d0202] border border-[#3a1a1a] rounded-none px-4 py-3 text-[#F5EDD6] font-serif text-sm focus:border-[#C9922A] focus:ring-0 focus:outline-none" placeholder="Enter UPI ID (e.g. name@okicici)" />
  </motion.div>
);

const GiftField = () => (
  <motion.div
    key="gift"
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: "auto" }}
    exit={{ opacity: 0, height: 0 }}
    transition={{ duration: 0.35 }}
    className="overflow-hidden mt-4"
  >
    <input className="w-full bg-[#0d0202] border border-[#3a1a1a] rounded-none px-4 py-3 text-[#F5EDD6] font-serif text-sm focus:border-[#C9922A] focus:ring-0 focus:outline-none" placeholder="Enter Voucher / Gift Card Code" />
  </motion.div>
);

/* ─── PAYMENT OPTION COMPONENT ────────────────────────────────────── */
function PayOpt({ icon, label, sub, value, sel, onSel }) {
  const active = sel === value;
  return (
    <motion.div
      className={`border ${active ? 'border-[#C9922A] bg-gradient-to-br from-[#B87820]/20 to-[#E8B84B]/10 shadow-[0_0_20px_rgba(201,146,42,0.12)]' : 'border-[#3a1a1a] bg-[#0d0202]'} cursor-pointer transition-all duration-300 relative`}
      onClick={() => onSel(value)}
      whileTap={{ scale: 0.985 }}
    >
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <span className="text-2xl">{icon}</span>
          <div>
            <p className="font-serif font-semibold text-[11px] tracking-[2.5px] uppercase text-[#F5EDD6]">{label}</p>
            <p className="font-serif italic text-xs text-[#F5EDD6]/40 mt-0.5">{sub}</p>
          </div>
        </div>
        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${active ? 'border-[#C9922A]' : 'border-[#3a1a1a]'}`}>
          {active && <div className="w-2 h-2 rounded-full bg-gradient-to-br from-[#E8B84B] to-[#B87820]" />}
        </div>
      </div>
      {active && <div className="absolute top-0 left-0 bottom-0 w-0.5 bg-gradient-to-b from-[#E8B84B] to-[#B87820]" />}
    </motion.div>
  );
}

/* ─── LOADING DOTS ───────────────────────────────────────────────── */
function LoadingDots() {
  return (
    <span className="flex gap-1.5 items-center">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-[#2A0808]"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </span>
  );
}

/* ─── BILL ITEM ───────────────────────────────────────────────────── */
function BillItem({ name, note, qty, price, unitPrice, image, itemId, dispatch, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.45 }}
      className="flex gap-3 items-center"
    >
      {image && (
        <img src={image} alt={name} className="w-12 h-12 object-cover flex-shrink-0 border border-[#C9922A]/20" />
      )}
      <div className="flex-1 min-w-0">
        <p className="font-display text-sm font-bold text-[#F5EDD6] truncate">{name}</p>
        {note && <p className="font-serif italic text-xs text-[#F5EDD6]/40 mt-0.5">{note}</p>}
        <p className="font-serif text-[8px] tracking-[1.5px] text-[#C9922A]/50 mt-1">₹{unitPrice} / EACH</p>
        {dispatch && (
          <div className="flex items-center gap-2 mt-1.5">
            <button
              onClick={() => dispatch(decreaseQuantity(itemId))}
              className="w-5 h-5 rounded-full bg-[#C9922A]/20 border border-[#C9922A]/50 text-[#C9922A] text-xs flex items-center justify-center cursor-pointer hover:bg-[#C9922A]/30 transition"
            >
              −
            </button>
            <span className="font-serif text-xs text-[#F5EDD6] w-4 text-center">{qty}</span>
            <button
              onClick={() => dispatch(increaseQuantity(itemId))}
              className="w-5 h-5 rounded-full bg-[#C9922A]/20 border border-[#C9922A]/50 text-[#C9922A] text-xs flex items-center justify-center cursor-pointer hover:bg-[#C9922A]/30 transition"
            >
              +
            </button>
            <button
              onClick={() => dispatch(removeFromCart(itemId))}
              className="ml-1 font-serif text-[7px] tracking-[1.5px] uppercase text-rose-700/60 bg-transparent border-none cursor-pointer"
            >
              Remove
            </button>
          </div>
        )}
      </div>
      <p className="font-display font-bold text-sm text-[#E8B84B] whitespace-nowrap flex-shrink-0">₹{price}</p>
    </motion.div>
  );
}

/* ─── TIP BUTTON ─────────────────────────────────────────────────── */
function TipBtn({ label, sel, onSel }) {
  return (
    <button
      className={`font-serif text-[10px] tracking-[2px] border py-2 px-2 transition-all text-center ${
        sel ? 'border-[#C9922A] text-[#E8B84B] bg-[#B87820]/10' : 'border-[#3a1a1a] text-[#F5EDD6]/40 bg-[#0d0202] hover:border-[#C9922A]/40 hover:text-[#C9922A]'
      }`}
      onClick={onSel}
    >
      {label}
    </button>
  );
}

/* ─── MAIN COMPONENT ─────────────────────────────────────────────── */
export default function RestaurantCheckout() {
  const [payMethod, setPayMethod] = useState("card");
  const [tip, setTip] = useState(null);
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const subtotal = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);
  const totalItems = cartItems.reduce((t, i) => t + i.quantity, 0);
  const serviceCharge = Math.round(subtotal * 0.05);
  const gst = Math.round(subtotal * 0.18);
  const tipAmount = tip && tip !== "Skip" ? Math.round(subtotal * parseInt(tip) / 100) : 0;
  const grandTotal = subtotal + serviceCharge + gst + tipAmount;
  const fmt = (n) => n.toLocaleString("en-IN");

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPaid(true);
    }, 2400);
  };

  return (
    <>
    <Navbar/>
    
      <style>{keyframes}</style>
      <div className="   bg-gradient-to-b from-[#1a0505] to-[#0d0202] text-[#F5EDD6] font-serif relative overflow-x-hidden">
        {/* Fixed Gold Bars */}
        <div className="fixed top-0 left-0 right-0 h-0.5 z-50 bg-gradient-to-r from-transparent via-[#C9922A] to-transparent" />
        <div className="fixed bottom-0 left-0 right-0 h-px z-50 bg-gradient-to-r from-transparent via-[#C9922A]/60 to-transparent" />

        {/* Corner Ornaments - Hidden on mobile, visible on desktop */}
        <div className="hidden lg:block fixed top-6 left-6 w-10 h-10 border-l-2 border-t-2 border-[#C9922A]/30 z-40 pointer-events-none" />
        <div className="hidden lg:block fixed top-6 right-6 w-10 h-10 border-r-2 border-t-2 border-[#C9922A]/30 z-40 pointer-events-none" />
        <div className="hidden lg:block fixed bottom-6 left-6 w-10 h-10 border-l-2 border-b-2 border-[#C9922A]/30 z-40 pointer-events-none" />
        <div className="hidden lg:block fixed bottom-6 right-6 w-10 h-10 border-r-2 border-b-2 border-[#C9922A]/30 z-40 pointer-events-none" />

        {/* Grain Texture */}
       
        {/* Ambient Glows */}
        

        {/* Main Content Container */}
        <div className="relative z-10  mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          {/* Header Section - Responsive */}
          <motion.div
            initial={{ opacity: 0, y: -28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-12 md:mb-16"
          >
            
          <div className=" h-[70px] flex justify-center items-center">
            <h1 className="font-display font-black text-3xl sm:text-3xl md:text-4xl lg:text-4xl leading-tight md:leading-[1.05] mb-5 text-center">
              <span className="text-[#F5EDD6]">Settle Your </span>
              <span className="text-[#E8B84B]">Bill</span>
            </h1>
            </div>


          <div className="w-full text-center">
            <p className="font-serif italic text-sm md:text-base lg:text-lg text-[#F5EDD6]/70  mx-auto mt-6 px-4">
              Thank you for dining with us. Please review your order and complete payment below.
            </p>
             </div>
          </motion.div>

          {/* Table Badge - Responsive */}
        <div className="h-[36px]"></div>

          {/* Main Grid: Left + Right - Responsive Layout */}
          <div className="w-full  flex justify-center ">

         
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px] gap-3 lg:gap-4 xl:gap-4 w-[95%]">
            {/* LEFT COLUMN - Guest Details, Payment, Special Requests */}
            <div className="space-y-6 md:space-y-8">
              {/* Guest Details Card */}
              <motion.div
                className="bg-gradient-to-br from-[#160e0e] to-[#1a0505] border border-[#E8B84B] p-5 md:p-6 lg:p-8 relative overflow-hidden"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}

              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9922A] to-transparent" />
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-5 bg-[#C9922A]" />
                  <p className="font-serif text-[10px] md:text-[11px] tracking-[4px] uppercase text-[#C9922A]/70">
                    Guest Details
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    className="md:w-[50%] bg-[#0d0202] border border-[#3a1a1a] rounded-none px-4 py-3 text-[#F5EDD6] font-serif text-sm focus:border-[#C9922A] focus:ring-0 focus:outline-none transition-all"
                    placeholder="  Full Name"
                  />
                  <input
                    className="md:w-[50%] bg-[#0d0202] border border-[#3a1a1a] rounded-none px-4 py-3 text-[#F5EDD6] font-serif text-sm focus:border-[#C9922A] focus:ring-0 focus:outline-none transition-all"
                    placeholder="  Contact Number"
                    type="tel"
                  />
                  <input
                    className="md:w-[25%] bg-[#0d0202] border border-[#3a1a1a] rounded-none px-4 py-3 text-[#F5EDD6] font-serif text-sm focus:border-[#C9922A] focus:ring-0 focus:outline-none transition-all sm:col-span-2"
                    placeholder="  Email Address"
                    type="email"
                  />
                  <div className="h-10px"></div>
                </div>
              </motion.div>
              <div className="h-[20px]"></div>

              {/* Payment Method Card */}
              <motion.div
                className="bg-gradient-to-br from-[#200808] to-[#1a0505] border border-[#E8B84B] p-5 md:p-6 lg:p-8 relative overflow-hidden"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 }}
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9922A] to-transparent" />
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-1 h-5 bg-[#C9922A]" />
                  <p className="font-serif text-[10px] md:text-[11px] tracking-[4px] uppercase text-[#C9922A]/70">
                    Payment Method
                  </p>
                </div>
                <div className="space-y-8">
                  <PayOpt
                    icon="💳"
                    label="Credit / Debit Card"
                    sub="Visa · Mastercard · Amex accepted"
                    value="card"
                    sel={payMethod}
                    onSel={setPayMethod}
                  />
                  <PayOpt
                    icon="📱"
                    label="UPI Payment"
                    sub="GPay · PhonePe · Paytm · BHIM"
                    value="upi"
                    sel={payMethod}
                    onSel={setPayMethod}
                  />
                  <PayOpt
                    icon="💵"
                    label="Cash at Table"
                    sub="Pay directly to your server"
                    value="cash"
                    sel={payMethod}
                    onSel={setPayMethod}
                  />
                  <PayOpt
                    icon="🎁"
                    label="Gift Card / Voucher"
                    sub="Redeem your dining voucher"
                    value="gift"
                    sel={payMethod}
                    onSel={setPayMethod}
                  />
                </div>
                <AnimatePresence mode="wait">
                  {payMethod === "card" && <CardFields key="card" />}
                  {payMethod === "upi" && <UpiField key="upi" />}
                  {payMethod === "gift" && <GiftField key="gift" />}
                </AnimatePresence>
              </motion.div>

              {/* Special Requests Card */}
          
            </div>
            

            {/* RIGHT COLUMN - Bill Summary (Sticky) */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="lg:sticky lg:top-24"
              >
                <div className="bg-gradient-to-br from-[#200808] to-[#1a0505] border border-[#3a1a1a] overflow-hidden h-[360px] flex flex-col gap-5 ">
                  {/* Gold Header */}
                  <div className="bg-gradient-to-r from-[#7A4A10] via-[#C9922A] to-[#B87820] px-5 py-4 flex items-center gap-5">
                    <span className="text-xl md:text-2xl">🧾</span>
                    <div className="flex-1">
                     
                      <p className="font-display font-bold text-sm md:text-base text-[#2A0808]">
                        Bill Summary
                      </p>
                    </div>
                    <div className="text-right">
                      <StarRow count={5} size={10} />
                      <p className="font-serif text-[7px] md:text-[8px] tracking-[2px] text-[#2A0808]/60 mt-1">
                        {totalItems} ITEM{totalItems !== 1 ? "S" : ""}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 md:p-6">
                    {/* Empty Cart State */}
                    {cartItems.length === 0 && (
                      <div className="text-center py-8 md:py-12">
                        <p className="font-serif italic text-[#F5EDD6]/40 text-sm md:text-base">
                          Your cart is empty.
                        </p>
                        <button
                          onClick={() => navigate("/menu")}
                          className="mt-4 font-serif text-[9px] md:text-[10px] tracking-[2px] uppercase text-[#C9922A] bg-transparent border border-[#C9922A]/40 px-6 py-2.5 cursor-pointer hover:bg-[#C9922A]/10 transition"
                        >
                          Browse Menu
                        </button>
                      </div>
                    )}

                    {/* Cart Items */}
                    <div className="space-y-4 pb-5">
                      {cartItems.map((item, i) => (
                        <BillItem
                          key={item.id}
                          name={item.name}
                          note={item.description || ""}
                          qty={item.quantity}
                          price={fmt(item.price * item.quantity)}
                          unitPrice={fmt(item.price)}
                          image={item.image}
                          itemId={item.id}
                          dispatch={dispatch}
                          delay={0.25 + i * 0.1}
                        />
                      ))}
                    </div>

                    <div className="h-px bg-gradient-to-r from-transparent via-[#C9922A]/30 to-transparent my-4" />

                    {/* Price Breakdown */}
                    <div className="space-y-3 pb-5 ">
                      {[
                        { l: "Subtotal", v: `₹${fmt(subtotal)}` },
                        { l: "Service Charge (5%)", v: `₹${fmt(serviceCharge)}` },
                        { l: "GST & Taxes (18%)", v: `₹${fmt(gst)}` },
                        ...(tipAmount > 0 ? [{ l: `Gratuity (${tip})`, v: `₹${fmt(tipAmount)}` }] : []),
                      ].map(({ l, v }) => (
                        <div key={l} className="flex justify-between text-sm md:text-base">
                          <span className="text-[#F5EDD6]/50 italic">{l}</span>
                          <span className="text-[#F5EDD6]/70">{v}</span>
                        </div>
                      ))}
                    </div>

                    <div className="h-[10px] bg-gradient-to-r from-transparent via-[#C9922A]/30 to-transparent my-4" />

                    {/* Total Amount */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="flex justify-between items-center pb-5 flex-wrap gap-5"
                    >
                      <div>
                        <p className="font-serif text-[8px] tracking-[3px] text-[#C9922A]/50 uppercase mb-1.5">
                          Total Amount
                        </p>
                        <p className="font-display font-black text-3xl md:text-4xl bg-gradient-to-r from-[#E8B84B] to-[#F5EDD6] bg-clip-text text-transparent">
                          ₹{fmt(grandTotal)}
                        </p>
                      </div>
                      <div className="text-right">
                        <StarRow count={5} size={11} />
                        <p className="font-serif text-[8px] tracking-[2px] text-[#C9922A]/50 mt-1.5">
                          FINE DINING
                        </p>
                      </div>
                    </motion.div>

                    <div className="h-px bg-gradient-to-r from-transparent via-[#C9922A]/30 to-transparent my-4" />

                    {/* Tip Selector */}
                    <div className="pb-5">
                      <div className="flex justify-between items-center mb-3 flex-wrap gap-2">
                        
                        {tipAmount > 0 && (
                          <p className="font-serif text-[9px] text-[#C9922A]">+₹{fmt(tipAmount)}</p>
                        )}
                      </div>
                    
                    </div>

                    {/* Pay Button */}
                    <motion.button
                      className="w-full font-serif text-[11px] tracking-[3px] uppercase bg-gradient-to-r from-[#B87820] via-[#C9922A] to-[#E8B84B] text-[#2A0808] py-4 md:py-5 font-semibold relative overflow-hidden cursor-pointer transition-all hover:translate-y-[-2px] hover:shadow-[0_10px_40px_rgba(200,130,20,0.55)] disabled:opacity-80 disabled:cursor-not-allowed h-[30px]"
                      onClick={handlePay}
                      disabled={loading || paid}
                      whileHover={!loading && !paid ? { scale: 1.01 } : {}}
                      whileTap={!loading && !paid ? { scale: 0.98 } : {}}
                    >
                      {!paid && !loading && (
                        <div className="absolute top-0 left-[-100%] w-[60%] h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2.4s_ease-in-out_infinite]" />
                      )}
                      <AnimatePresence mode="wait">
                        {paid ? (
                          <motion.span
                            key="done"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center justify-center gap-2"
                          >
                            ✦ PAYMENT CONFIRMED ✦
                          </motion.span>
                        ) : loading ? (
                          <motion.span key="load" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <LoadingDots />
                          </motion.span>
                        ) : (
                          <motion.span key="pay" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            CONFIRM PAYMENT · ₹{fmt(grandTotal)}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>

                    {/* Security Badge */}
                  

                    {/* Card Logos */}
                    
                  </div>
                </div>

                {/* Guarantee Bar */}
               
              </motion.div>
            </div>
          </div>
           </div>

          {/* Footer Ornament */}
        
        </div>

        {/* Success Modal */}
        <AnimatePresence>
          {paid && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPaid(false)}
              className="fixed inset-0 z-[200] bg-[#0d0202]/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
            >
              <motion.div
                initial={{ scale: 0.65, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 240, damping: 22 }}
                className="text-center max-w-md w-full border border-[#C9922A]/40 bg-[#1a0505] py-8 md:py-12 px-6 md:px-8 relative animate-[goldPulse_2s_ease-in-out_infinite]"
              >
                {/* Modal Corner Ornaments */}
                <div className="absolute top-3 left-3 w-6 h-6 md:w-7 md:h-7 border-l-2 border-t-2 border-[#C9922A]/40" />
                <div className="absolute top-3 right-3 w-6 h-6 md:w-7 md:h-7 border-r-2 border-t-2 border-[#C9922A]/40" />
                <div className="absolute bottom-3 left-3 w-6 h-6 md:w-7 md:h-7 border-l-2 border-b-2 border-[#C9922A]/40" />
                <div className="absolute bottom-3 right-3 w-6 h-6 md:w-7 md:h-7 border-r-2 border-b-2 border-[#C9922A]/40" />

                <motion.div
                  animate={{ rotate: [0, -8, 8, -4, 4, 0], scale: [1, 1.18, 1] }}
                  transition={{ duration: 0.8 }}
                  className="text-4xl md:text-5xl mb-4 md:mb-5"
                >
                  🎉
                </motion.div>
                <div className="flex justify-center mb-4">
                  <CrownSVG size={50} />
                </div>
                <h2 className="font-display font-black text-2xl md:text-3xl text-[#E8B84B] mb-3">
                  Thank You!
                </h2>
                <DividerSVG />
                <p className="font-serif italic text-sm md:text-base text-[#F5EDD6]/70 mb-2">
                  Payment of <strong className="text-[#E8B84B]">₹{fmt(grandTotal)}</strong> confirmed.
                </p>
                <p className="font-serif italic text-xs md:text-sm text-[#F5EDD6]/40 mb-5 md:mb-6">
                  We hope you enjoyed a magnificent evening at The Grand Table.
                </p>
                <div className="flex justify-center gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                    >
                      <svg width="16" height="16" md="18" height="18" viewBox="0 0 24 24" fill="#C9922A">
                        <path d="M12 2l2.9 7.5H22.4l-5.6 4.7 2.1 7.3L12 17.3l-6.9 4.2 2.1-7.3L1.6 9.5H9.1Z" />
                      </svg>
                    </motion.div>
                  ))}
                </div>
                <p className="font-serif text-[7px] md:text-[8px] tracking-[3px] text-[#C9922A]/40 uppercase">
                  Tap anywhere to close
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}