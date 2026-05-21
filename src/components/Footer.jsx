// Footer.jsx

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";


import { div } from "framer-motion/client";

const Footer = () => {
  return (
  
    <footer
      className="
      w-full
      bg-black
      border-t
      border-zinc-800
      mt-20
      text-white
      "
    >
      {/* TOP SECTION */}

<div className="  md:h-[300px]  flex flex-col justify-center ">
  

      <div
        className="
     
     
        mx-auto
        px-10
        py-14
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-12
        "
      >
        {/* LOGO + ABOUT */}

        <div>
         

         


          {/* SOCIAL ICONS */}

          <div className="flex items-center justify-center gap-4 mt-6  h-[70px] md:h-0">
            <div
              className="
              w-10
              h-10
              rounded-full
              bg-blue-900
              flex
              items-center
              justify-center
              hover:bg-orange-500
              duration-300
              cursor-pointer
              "
            >
              <FaFacebookF />
            </div>

            <div
              className="
              w-10
              h-10
              rounded-full
              bg-orange-500
              flex
              items-center
              justify-center
              hover:bg-pink-500
              duration-300
              cursor-pointer
              "
            >
              <FaInstagram />
            </div>

            <div
              className="
              w-10
              h-10
              rounded-full
              bg-green-600
              flex
              items-center
              justify-center
              hover:bg-green-500
              duration-300
              cursor-pointer
              "
            >
              <FaWhatsapp />
            </div>

            <div
              className="
              w-10
              h-10
              rounded-full
              bg-red-500
              flex
              items-center
              justify-center
              hover:bg-red-500
              duration-300
              cursor-pointer
              "
            >
              <FaYoutube />
            </div>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className=" w-full">

        <div className="w-[150px]  flex flex-col justify-center items-center">
          <h1
            className="
            text-xl
            font-bold
            mb-6
            text-orange-500
            "
          >
            Quick Links
          </h1>

          <div
            className="
            flex
            flex-col
            gap-1
            text-zinc-400
            "
          >
            <p className="hover:text-orange-500 duration-300 cursor-pointer">
              Home
            </p>

            <p className="hover:text-orange-500 duration-300 cursor-pointer">
              Menu
            </p>

            <p className="hover:text-orange-500 duration-300 cursor-pointer">
              Offers
            </p>

            <p className="hover:text-orange-500 duration-300 cursor-pointer">
              About Us
            </p>

            <p className="hover:text-orange-500 duration-300 cursor-pointer">
              Contact
            </p>
          </div>
        </div>
        </div>

        {/* OPENING HOURS */}

        
        {/* CONTACT INFO */}

<div className="w-[250px]  flex flex-col justify-center items-center ">


        <div className=" w-[200px]">
          <h1
            className="
            text-xl
            font-bold
            mb-6
            text-orange-500
            "
          >
            Contact Info
          </h1>

          <div
            className="
            flex
            flex-col
            gap-5
            text-zinc-400
            text-sm
            "
          >
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-orange-500 mt-1" />

              <p>
                Patna, Bihar, India
              </p>
            </div>

            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-orange-500" />

              <p>+91 9876543210</p>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-orange-500" />

              <p>foodie@gmail.com</p>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* BOTTOM BAR */}

      <div
        className="
        border-t
        border-zinc-800
        py-5
        text-center
        text-zinc-500
        text-sm
        px-4
        "
      >
        © 2026 Foodie Restaurant. All Rights Reserved.
      </div>
      </div>
    </footer>
  );
};

export default Footer;