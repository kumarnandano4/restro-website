import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const slides = [
  {
    image:
      "https://www.easycookingwithmolly.com/wp-content/uploads/2023/11/air-fryer-whole-tandoori-chicken-3.jpg",
    title: "Fresh & Delicious Food",
    desc: "Experience world-class taste delivered hot & fresh to your door.",
    button: "Order Now",
     path: "/menu",
  },
  {
    image:
      "https://www.tamingtwins.com/wp-content/uploads/2024/07/tandoor-chicken-10.jpg",
    title: "Gourmet Tandoori Delights",
    desc: "Juicy, Buttery and loaded Chicken  made by top chefs.",
    button: "View Menu",
     path: "/menu",
  },
  
  {
    image:
      "https://sinfullyspicy.com/wp-content/uploads/2014/07/1200-by-1200-images-2.jpg",
    title: "Fine Dining Experience",
    desc: "Luxury dining experience with unforgettable taste.",
    button: "Book Table",
      path: "/contact",
  },
];

const Hero = () => {
  const [index, setIndex] = useState(0);
const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const current = slides[index];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">

      {/* BACKGROUND IMAGE (Parallax Zoom Effect) */}
      <div
        key={index}
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out scale-110"
        style={{
          backgroundImage: `url(${current.image})`,
        }}
      />

      {/* DARK OVERLAY GRADIENT (Restaurant feel) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30"></div>

      {/* FLOATING LIGHT EFFECT */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,rgba(255,140,0,0.4),transparent_60%)]"></div>

      {/* CONTENT */}
      <div className="relative z-10 h-[80%] flex flex-col items-center justify-center text-center px-6">

        {/* TITLE */}
        <h1
          key={current.title}
          className="text-2xl md:text-6xl  text-white tracking-wide animate-fadeInUp" style={{  fontFamily: "Poppins, sans-serif"}}  >
          {current.title}
        </h1>

        {/* DESCRIPTION */}
        <p
          key={current.desc}
          className="mt-5 text-zinc-200 max-w-[600px] text-lg animate-fadeInUp font-['Poppins'] "
        >
          {current.desc}
        </p>

        {/* BUTTON */}
        <div className="h-[50px] flex items-center w-[100px]">

        <button 
         onClick={() => navigate(current.path)}
        className="mt-7 bg-gradient-to-r from-orange-500 to-red-500 px-7 py-3 rounded-full text-white font-semibold hover:scale-105 transition-transform duration-300 shadow-lg font-['Poppins'] w-[100px] h-[]">
          {current.button}
        </button>
        </div>

      </div>

      {/* ANIMATION STYLE */}
      <style>{`
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease forwards;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0px);
          }
        }
      `}</style>

    </div>
  );
};

export default Hero;