// SpinWheel.jsx
import { useState, useRef } from "react";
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

export default function SpinWheel() {
  const [selectedOffer, setSelectedOffer] = useState("");
  const [isSpinning, setIsSpinning] = useState(false);
  const wheelRef = useRef(null);

  const spinWheel = () => {
    if (isSpinning) return;

    setIsSpinning(true);

    // random offer
    const randomIndex = Math.floor(Math.random() * offers.length);

    // wheel calculation
    const degreePerSlice = 360 / offers.length;

    const extraSpins = 360 * 5;

   const finalRotation =
  extraSpins - (randomIndex * degreePerSlice);

    wheelRef.current.style.transition =
      "transform 5s cubic-bezier(0.17, 0.67, 0.12, 0.99)";

    wheelRef.current.style.transform = `rotate(${finalRotation}deg)`;

    setTimeout(() => {
      setSelectedOffer(offers[randomIndex]);
      setIsSpinning(false);

      // confetti animation
      confetti({
        particleCount: 200,
        spread: 100,
      });
    }, 5000);
  };

  return (
    <div
      className="
      min-h-screen
      bg-gradient-to-br
      from-black
      via-black
      to-yellow-800
      flex
      items-center
      justify-center
      p-5
      "
    >
      <div
        className="
        shadow-2xl
        
        rounded-3xl
        p-6
        md:p-10
        w-full
        max-w-3xl
        text-center
        relative
        overflow-hidden
        "
      >
        {/* Heading */}
        <motion.h1
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="
          text-3xl
          md:text-5xl
          font-extrabold
          text-yellow-600
          mb-8
          h-[80px]
          "
        >
          🎉 Spin & Win Offers
        </motion.h1>

        {/* Pointer */}
        <div
          className="
          absolute
          top-[100px]
          left-1/2
          -translate-x-1/2
          z-20
          "
        >
          <div
            className="
            w-0
            h-0
            border-l-[20px]
            border-r-[20px]
            border-b-[40px]
            border-l-transparent
            border-r-transparent
            border-b-yellow-500
            "
          ></div>
        </div>

        {/* Wheel */}
        <div className="flex justify-center items-center">
          <div
            ref={wheelRef}
            className="
            relative
            w-[320px]
            h-[320px]
            md:w-[450px]
            md:h-[450px]
            rounded-full
            border-[12px]
            border-red-500
            shadow-2xl
            "
            style={{
              background: `
                conic-gradient(
                
                  #ffcc00 45deg 90deg,
                  #00b894 90deg 135deg,
                  #6c5ce7 135deg 180deg,
                  #fd79a8 180deg 225deg,
                  #0984e3 225deg 270deg,
                  #e17055 270deg 315deg,
                  #2d3436 315deg 360deg
                )
              `,
            }}
          >
            {/* Labels */}
        {/* Labels */}
{offers.map((offer, index) => {
    const sliceAngle = 355 / offers.length;
  const rotation = index * sliceAngle;

  return (
    <div
      key={index}
     className="
      absolute
      left-1/2
      top-1/2
      flex
      items-center
      justify-center
      text-center
      text-white
      font-bold
      text-[11px]
      md:text-sm
      leading-tight
      px-2
      "
      style={{
        transform: `
          rotate(${rotation}deg)
          translateY(-150px)
          rotate(-${rotation}deg)
        `,
        transformOrigin: "center",
        marginLeft: "-65px",
        marginTop: "-16px",
      }}
    >
      {offer}
    </div>
  );
})}

            {/* Center Circle */}
            <div
              className="
              absolute
              w-16
              h-16
              bg-yellow-400
              rounded-full
              top-1/2
              left-1/2
              -translate-x-1/2
              -translate-y-1/2
              border-4
              border-white
              shadow-lg
              z-10
              "
            ></div>
          </div>
        </div>

        {/* Button */}
        <div className=" h-[50px] flex items-center justify-center">
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={spinWheel}
          disabled={isSpinning}
          className="
          mt-10
          
          w-[150px]
          bg-red-500
          hover:bg-red-600
          text-white
          px-10
          py-4
          rounded-full
          text-xl
          font-bold
          shadow-lg
          transition-all
          duration-300
          "
        >
          {isSpinning ? "Spinning..." : "Start Spin"}
        </motion.button>
        </div>

        {/* Result */}
        {selectedOffer && !isSpinning && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="
            mt-10
            bg-green-100
            border-2
            border-green-400
            rounded-2xl
            p-6
            "
          >
            <h2
              className="
              text-2xl
              md:text-4xl
              font-extrabold
              text-green-600
              "
            >
              🎊 Congratulations!
            </h2>

            <p
              className="
              mt-4
              text-xl
              md:text-2xl
              font-bold
              text-gray-800
              "
            >
              You got: {selectedOffer}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}