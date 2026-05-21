import { motion } from "framer-motion";

import {
  FaGoogle,
  FaFacebookF,
  FaUtensils,
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhoneAlt,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import { useState } from "react";

const CreateAccount = () => {

  const [showPassword, setShowPassword] = useState(false);

  return (

    <div
      className="
      
      min-h-screen
      bg-black
      relative
      overflow-hidden
      flex
      items-center
      justify-center
      px-4
      py-10
      "
    >

      {/* BACKGROUND GLOW */}

      <div
        className="
        absolute
        top-0
        left-0
    
        w-[350px]
        h-[350px]
        bg-red-600/30
        blur-[140px]
        rounded-full
        animate-pulse
        "
      ></div>

      <div
        className="
        absolute
        bottom-0
        right-0
        w-[350px]
        h-[350px]
        bg-orange-500/20
        blur-[140px]
        rounded-full
        "
      ></div>

      {/* MAIN CARD */}

      <motion.div

        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}

        className="
        relative
        z-10
        w-full
        max-w-[500px]
        bg-[#0b0b0b]
        border
        border-white/10
        rounded-[35px]
        p-6
        sm:p-10
        shadow-[0_0_80px_rgba(255,80,0,0.15)]
        backdrop-blur-xl
        "
      >

        {/* LOGO */}

        <div className="flex items-center justify-center gap-4 mb-10">

          <div
            className="
            w-16
            h-16
            rounded-2xl
            bg-gradient-to-br
            from-red-500
            to-white
            flex
            items-center
            justify-center
            shadow-[0_0_35px_rgba(255,80,0,0.5)]
            floating-animation
            "
          >
            <FaUtensils className="text-white text-2xl" />
          </div>

          <div>

            <h1 className="text-3xl font-bold text-white">
              Resto
              <span className="text-red-500">
                Bite
              </span>
            </h1>

            <p className="text-gray-400 text-sm mt-1">
              Create your food account
            </p>

          </div>

        </div>

        {/* HEADING */}

        <div className="text-center mb-10">

          <h2
            className="
            text-3xl
            sm:text-4xl
            font-bold
            text-white
            mb-3
            "
          >
            Create Account
          </h2>

          <p className="text-gray-400">
            Join RestoBite and order your favorite food
          </p>

        </div>

        {/* SOCIAL BUTTONS */}

       

        {/* DIVIDER */}

        <div className="flex items-center gap-4 mb-8">

          <div className="flex-1 h-[1px] bg-white/10"></div>

          <span className="text-gray-500 text-sm">
            or continue with email
          </span>

          <div className="flex-1 h-[1px] bg-white/10"></div>

        </div>

        {/* FORM */}

        <form className="space-y-6">

          {/* FULL NAME */}

          <div>
             <div className="w-[130px] flex justify-center">

            
            <label
              className="
              
              w-[100px]
              text-gray-400
              text-sm
              font-semibold
              mb-3
              block
              uppercase
              "
            >
              Full Name
            </label>
             </div>

<div className="flex justify-center">
          

 <input
                type="text"
                placeholder="Enter your full name"
                className="
                w-[95%]
                h-14 
                bg-amber-500
                rounded-2xl
                bg-white/[0.04]
                border
                border-white/10
                pl-14
                pr-5
                text-white
                outline-none
                focus:border-orange-500
                focus:ring-2
                focus:ring-orange-500/20
                transition-all
                "
              />
              </div>
          </div>

          {/* EMAIL */}

          <div>


         <div className=" w-[180px] flex justify-center">

            <label
              className="
              text-gray-400
              text-sm
              font-semibold
              mb-3
              block
              uppercase
              
              w-[150px]
              
              "
            >
              Email Address
            </label>
               </div>

            <div className="relative">

<div className=" flex justify-center ">

              <input
                type="email"
                placeholder="you@example.com"
                className="
               w-[95%]
                h-14
                rounded-2xl
                bg-white/[0.04]
                border
                border-white/10
                pl-14
                pr-5
                text-white
                outline-none
                focus:border-orange-500
                focus:ring-2
                focus:ring-orange-500/20
                transition-all
                "
              />
              </div>

            </div>

          </div>

          {/* PHONE */}

          <div>
<div className=" w-[180px] flex justify-center">
            <label
              className="
              text-gray-400
              text-sm
              font-semibold
              mb-3
              w-[150px]
              block
              uppercase
              "
            >
              Phone Number
            </label>
            </div>

            <div className="relative">

              
<div className=" flex justify-center">
              <input
                type="text"
                placeholder="+91 9876543210"
                className="

                w-[95%]
                h-14
                rounded-2xl
                bg-white/[0.04]
                border
                border-white/10
                pl-14
                pr-5
                text-white
                outline-none
                focus:border-orange-500
                focus:ring-2
                focus:ring-orange-500/20
                transition-all
                "
              />
              </div>

            </div>

          </div>

          {/* PASSWORD */}

          <div>
<div className=" w-[130px] flex justify-center">

            <label
              className="

              text-gray-400
              text-sm
              font-semibold
              mb-3
              block
              uppercase
              w-[100px]
              "
            >
              Password
            </label>
            </div>

            <div className="relative">

<div className="w-full flex justify-center">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create strong password"
                className="
                w-[95%]
                h-14
                rounded-2xl
                bg-white/[0.04]
                border
                border-white/10
                pl-14
                pr-14
                text-white
                outline-none
                focus:border-orange-500
                focus:ring-2
                focus:ring-orange-500/20
                transition-all
                "
              />
              </div>

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="
                absolute
                right-5
                top-1/2
                -translate-y-1/2
                text-gray-400
                "
              >
                {
                  showPassword
                  ?
                  <FaEyeSlash />
                  :
                  <FaEye />
                }
              </button>

            </div>

          </div>

          {/* CHECKBOX */}

<div className=" flex justify-center items-center h-[30px]">

          <div className="flex items-start gap-3">

            <input
              type="checkbox"
              className="
              mt-1
              w-5
              h-5
              accent-orange-500
              "
            />

            <p className="text-gray-400 text-sm leading-relaxed">
              I agree to the Terms & Conditions and Privacy Policy
            </p>

          </div>
          </div>

          {/* BUTTON */}

<div className="flex justify-center">

          <motion.button

            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}

            className="
            w-[60%]
            h-10
            rounded-2xl
            bg-gradient-to-r
            from-red-500
            to-white
            text-gray-800
            text-lg
            font-bold
            shadow-[0_0_40px_rgba(255,80,0,0.35)]
            hover:shadow-[0_0_60px_rgba(255,80,0,0.45)]
            transition-all
            duration-300
            "
          >
            Create Account
          </motion.button>
          </div>

        </form>

        {/* FOOTER */}

        <div className="text-center mt-8">

          <p className="text-gray-400">

            Already have an account?

            <Link
              to="/login"
              className="
              text-orange-400
              ml-2
              hover:text-orange-300
              font-semibold
              "
            >
              Sign In
            </Link>

          </p>

        </div>

      </motion.div>

    </div>

  );

};

export default CreateAccount;