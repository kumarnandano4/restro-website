// SpinWheel.jsx
import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

const offers = [
  "20% OFF",
  "Free Dessert",
  "Buy 1 Get 1",
  "Free Drink",
  "30% OFF",
  "₹100 OFF",
  "40% OFF",
];

// Slice colors
const sliceColors = [
  "#FF6B6B", "#4ECDC4", "#FFE66D", "#A8E6CF", "#FF8C94", "#C7B9FF", "#FFB347"
];

// Normalize angle to [0, 2PI)
const normalizeAngle = (angle) => {
  angle = angle % (Math.PI * 2);
  if (angle < 0) angle += Math.PI * 2;
  return angle;
};

// Easing function
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export default function SpinWheel() {
  const [selectedOffer, setSelectedOffer] = useState("");
  const [isSpinning, setIsSpinning] = useState(false);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const animationRef = useRef(null);
  const rotationAngle = useRef(0);
  const spinStartTime = useRef(0);
  const spinStartRotation = useRef(0);
  const spinTargetRotation = useRef(0);
  const spinDuration = 3000;
  const selectedOfferRef = useRef("");

  const sliceAngle = (Math.PI * 2) / offers.length;

  // Get slice index under fixed pointer (top = -PI/2)
  const getSliceIndexFromRotation = (rotationRad) => {
    const pointerAngle = -Math.PI / 2;
    let localAngle = normalizeAngle(pointerAngle - rotationRad);
    for (let i = 0; i < offers.length; i++) {
      const start = i * sliceAngle;
      const end = (i + 1) * sliceAngle;
      if (localAngle >= start && localAngle < end) return i;
    }
    return 0;
  };

  // Target rotation to land exactly on a slice (center aligned)
  const getTargetRotationForSlice = (sliceIndex, currentRotationRad) => {
    const pointerAngle = -Math.PI / 2;
    const sliceMid = sliceIndex * sliceAngle + sliceAngle / 2;
    let targetRot = normalizeAngle(pointerAngle - sliceMid);
    let delta = targetRot - currentRotationRad;
    delta = normalizeAngle(delta);
    if (delta < 0.1) delta += Math.PI * 2;
    const extraSpins = 5 + Math.random() * 3;
    const totalDelta = delta + Math.PI * 2 * extraSpins;
    return currentRotationRad + totalDelta;
  };

  // Draw wheel with perfectly centered text inside each slice
  const drawWheel = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 8;
    const angleRad = rotationAngle.current;

    ctx.clearRect(0, 0, width, height);
    
    // Shadow for depth
    ctx.shadowColor = "rgba(0,0,0,0.4)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 4;
    
    // Draw slices
    for (let i = 0; i < offers.length; i++) {
      const start = i * sliceAngle + angleRad;
      const end = (i + 1) * sliceAngle + angleRad;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = sliceColors[i % sliceColors.length];
      ctx.fill();
      ctx.strokeStyle = "white";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    
    ctx.shadowColor = "transparent";
    
    // Draw text inside each slice – perfectly centered and rotated
    ctx.save();
    ctx.translate(centerX, centerY);
    for (let i = 0; i < offers.length; i++) {
      const midAngle = i * sliceAngle + sliceAngle / 2 + angleRad;
      const textRadius = radius * 0.7;
      const x = Math.cos(midAngle) * textRadius;
      const y = Math.sin(midAngle) * textRadius;
      
      // Rotate context so text is upright (no upside-down)
      ctx.save();
      ctx.translate(x, y);
      let textAngle = midAngle;
      if (textAngle % (Math.PI * 2) > Math.PI / 2 && textAngle % (Math.PI * 2) < (3 * Math.PI) / 2) {
        textAngle += Math.PI;
      }
      ctx.rotate(textAngle);
      
      let text = offers[i];
      let fontSize = Math.max(12, Math.min(24, radius / 8));
      ctx.font = `bold ${fontSize}px "Segoe UI", "Poppins", system-ui`;
      ctx.fillStyle = "#1a1a2e";
      ctx.shadowBlur = 0;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      
      // Handle multiline if needed
      if (text.length > 12) {
        const words = text.split(" ");
        if (words.length === 2) {
          ctx.fillText(words[0], 0, -8);
          ctx.fillText(words[1], 0, 8);
        } else {
          ctx.fillText(text, 0, 0);
        }
      } else {
        ctx.fillText(text, 0, 0);
      }
      ctx.restore();
    }
    ctx.restore();
    
    // Inner circle (metallic look)
    const grad = ctx.createLinearGradient(centerX - 20, centerY - 20, centerX + 20, centerY + 20);
    grad.addColorStop(0, "#FFD700");
    grad.addColorStop(0.5, "#FFA500");
    grad.addColorStop(1, "#FF8C00");
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 4;
    ctx.stroke();
    
    ctx.font = `bold ${Math.max(14, radius / 12)}px "Segoe UI", "Poppins", system-ui`;
    ctx.fillStyle = "#fff";
    ctx.fillText("SPIN", centerX - 18, centerY + 8);
    
    // Decorative rings
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.28, 0, Math.PI * 2);
    ctx.strokeStyle = "#FFE55C";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.18, 0, Math.PI * 2);
    ctx.strokeStyle = "#FFF";
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [sliceAngle, offers]);

  // Handle resize and redraw
  useEffect(() => {
    const updateCanvasSize = () => {
      const container = containerRef.current;
      if (!container || !canvasRef.current) return;
      const size = container.clientWidth;
      canvasRef.current.width = size;
      canvasRef.current.height = size;
      drawWheel();
    };
    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);
    return () => window.removeEventListener("resize", updateCanvasSize);
  }, [drawWheel]);

  // Redraw when rotation changes
  useEffect(() => {
    drawWheel();
  }, [rotationAngle.current, drawWheel]);

  // Animation loop
  const animateSpin = (timestamp) => {
    const elapsed = timestamp - spinStartTime.current;
    let t = Math.min(1, elapsed / spinDuration);
    const easeT = easeOutCubic(t);
    const newRotation = spinStartRotation.current + (spinTargetRotation.current - spinStartRotation.current) * easeT;
    rotationAngle.current = newRotation;
    drawWheel();
    
    if (t < 1) {
      animationRef.current = requestAnimationFrame(animateSpin);
    } else {
      rotationAngle.current = normalizeAngle(spinTargetRotation.current);
      drawWheel();
      setIsSpinning(false);
      setSelectedOffer(selectedOfferRef.current);
      
      confetti({
        particleCount: 250,
        spread: 120,
        origin: { y: 0.6 },
        startVelocity: 20,
        colors: ["#FFD700", "#FFA500", "#FF6B6B", "#4ECDC4"]
      });
      setTimeout(() => {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.5 } });
      }, 200);
    }
  };

  const spinWheel = () => {
    if (isSpinning) return;
    const randomIndex = Math.floor(Math.random() * offers.length);
    selectedOfferRef.current = offers[randomIndex];
    setSelectedOffer("");
    setIsSpinning(true);
    
    const targetRot = getTargetRotationForSlice(randomIndex, rotationAngle.current);
    spinStartRotation.current = rotationAngle.current;
    spinTargetRotation.current = targetRot;
    spinStartTime.current = performance.now();
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    animationRef.current = requestAnimationFrame(animateSpin);
  };

  // Initial random rotation
  useEffect(() => {
    rotationAngle.current = Math.random() * Math.PI * 2;
    drawWheel();
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [drawWheel]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#3D0A0A] via-black to-[#3D0A0A] flex items-center justify-center p-4 md:p-6 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#3D0A0A] rounded-full opacity-20 blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-4 md:p-8 w-full max-w-2xl text-center shadow-2xl border border-white/20">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl md:text-5xl font-black bg-gradient-to-r from-yellow-300 via-yellow-500 to-orange-500 bg-clip-text text-transparent mb-4 md:mb-6 drop-shadow-lg"
        >
          🎡 SPIN & WIN 🎁
        </motion.h1>
        <p className="text-white/80 text-sm md:text-base mb-4 font-medium">
          Try your luck! One spin could change your meal ✨
        </p>

        {/* Wheel + Pointer */}
        <div className="relative flex justify-center items-center mb-6">
          <div className="absolute inset-0 rounded-full bg-yellow-500/20 blur-2xl"></div>
          <div ref={containerRef} className="relative w-full max-w-[450px] aspect-square">
            <canvas
              ref={canvasRef}
              className="w-full h-full rounded-full shadow-2xl transition-all duration-300"
              style={{ filter: "drop-shadow(0 20px 25px rgba(0,0,0,0.5))" }}
            />
          </div>
          {/* Luxurious pointer */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="relative">
              <div className="w-0 h-0 border-l-[24px] border-r-[24px] border-t-[40px] border-l-transparent border-r-transparent border-t-yellow-400 drop-shadow-lg"></div>
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#3D0A0A] rounded-full shadow-inner"></div>
            </div>
          </div>
        </div>

        {/* Spin Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          onClick={spinWheel}
          disabled={isSpinning}
          className={`relative mt-2 px-8 py-4 md:px-12 md:py-5 rounded-full text-xl md:text-2xl font-extrabold uppercase tracking-wider transition-all duration-200 shadow-xl ${
            isSpinning
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-gradient-to-r from-[#3D0A0A] to-orange-600 hover:from-red-700 hover:to-orange-700 cursor-pointer"
          } text-white border-b-4 border-red-800 active:border-b-0`}
        >
          {isSpinning ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              SPINNING...
            </span>
          ) : (
            "🔥 SPIN NOW 🔥"
          )}
        </motion.button>

        {/* Result Box */}
        {selectedOffer && !isSpinning && (
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="mt-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 shadow-2xl border-2 border-yellow-300"
          >
            <h2 className="text-2xl md:text-4xl font-black text-white drop-shadow-md flex items-center justify-center gap-2">
              🎉 CONGRATULATIONS! 🎉
            </h2>
            <p className="mt-3 text-xl md:text-3xl font-bold bg-white/20 inline-block px-6 py-2 rounded-full text-yellow-100">
              You got: {selectedOffer}
            </p>
            <p className="text-white/80 text-sm mt-3">Show this at the counter to claim your reward!</p>
          </motion.div>
        )}
        
        <div className="mt-6 text-white/40 text-xs font-mono">
          * Luck is on your side. Spin responsibly!
        </div>
      </div>
    </div>
  );
}