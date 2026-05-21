import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { auth } from "../firebase";

import {
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import {
  FaGoogle,
  FaFacebookF,
  FaUtensils,
} from "react-icons/fa";

export default function LoginPage() {
  const navigate = useNavigate();
  const provider = new GoogleAuthProvider();

  const handleGoogleLogin = async () => {
  try {
    const result = await signInWithPopup(auth, provider);

    const user = result.user;

    console.log(user);

    alert(`Welcome ${user.displayName}`);

    navigate("/");
  } catch (error) {
    console.log(error);
    alert(error.message);
  }
};



  


  return (
    
    <div className="bg-black relative overflow-hidden flex items-center justify-center px-3 sm:px-5 py-8 gradinet-to-br from-red-500  to-black ">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-white-600/30 blur-[140px] rounded-full bg-red-600 "></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-red-700/20 blur-[140px] rounded-full"></div>

      {/* Main Card */}
      <div className=" h-screen flex items-center w-full justify-center ">

      <motion.div

        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="
        relative
        
        z-10
        w-full
      
        max-w-[500px]
        min-h-[620px]
        bg-[#0b0b0b]
        border border-white/10
        rounded-[34px]

        px-6
        py-7

        sm:px-10
        sm:py-10

        md:px-12
        md:py-12

        shadow-[0_0_100px_rgba(255,80,0,0.12)]
        "
      >
        {/* Logo */}
        <div className="flex items-center justify-center gap-4 mb-10  h-[100px]">
          <div
            className="
            w-16 h-16
          
            sm:w-17 sm:h-17
            rounded-2xl
            bg-gradient-to-br
            from-red-600
            to-white
            flex items-center justify-center
            shadow-[0_0_35px_rgba(255,80,0,0.4)]
            "
          >
            <FaUtensils className="text-white text-xl sm:text-3xl" />
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Resto<span className="text-red-500">Bite</span>
            </h1>

            <p className="text-gray-300 text-sm sm:text-base mt-1">
              Premium dining experience
            </p>
          </div>
        </div>

        {/* Heading */}
        <div className="mb-10  h-[100px] flex flex-col items-center justify-center">
          <h2 className="text-xl sm:text-3xl font-bold text-white leading-tight animate__animated animate__rubberBand">
            Welcome back 
          </h2>

          <p className="text-gray-300 mt-3 text-sm sm:text-lg leading-relaxed">
            Login to continue your delicious journey
          </p>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-0 mb-12 justify-items-center">
          {/* Google */}
       <button


onClick={handleGoogleLogin}
  className="
  h-12 sm:h-12
  w-[200px]
  rounded-2xl
  border border-white/10
  bg-white/[0.04]
  hover:bg-white/10
  transition-all duration-300
  text-white
  font-semibold
  text-base
  flex items-center justify-center gap-3
  "
>

  <FaGoogle className="
  text-xl
  text-yellow-400
  " />

  Google

</button>

          {/* Facebook */}
          <button
            className="
            h-12 sm:h-12
            w-[200px]
            rounded-2xl
            border border-blue-500/30
            bg-blue-600/20
            hover:bg-blue-600/30
            transition-all duration-300
            text-blue-300
            font-semibold
            text-base
            flex items-center justify-center gap-3
            "
          >
            <FaFacebookF className="text-lg" />
            Facebook
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 sm:gap-5 mb-9">
          <div className="flex-1 h-[1px] bg-white/10"></div>

          <span className="text-gray-400 text-xs sm:text-sm whitespace-nowrap">
            or continue with email
          </span>

          <div className="flex-1 h-[1px] bg-white/10"></div>
        </div>

        {/* Form */}
        <form className="space-y-7">
          
          {/* Email */}
          <div className="w-full  ">
            <div className="w-[300px]  flex flex-col items-center ">

            <label
              className="
              block
              w-[250px]
              text-gray-400
              text-xs
              sm:text-sm
              font-semibold
              mb-3
              uppercase
              tracking-wide
              "
              >
              Email Address
            </label>
             </div>

<div className="w-full text-center">

            <input
              type="email"
              placeholder="you@example.com"
              className="
              w-[94%]
              h-14 sm:h-16
              rounded-2xl
              bg-white/[0.04]
              border border-white/10
              px-5 sm:px-6
              text-white
              text-sm sm:text-base
              placeholder:text-gray-500
              placeholder:pl-4
              outline-none
              focus:border-orange-500
              focus:ring-2
              focus:ring-orange-500/20
              transition-all
              "
              />
              </div>
         
              </div>

          {/* Password */}
          <div className="w-full h-[110px] flex flex-col justify-center">
         <div className="w-[150px]  flex flex-col items-center ">
            
            <div>
              
            </div>
              <label
                className="
                text-gray-400
                text-xs
                sm:text-sm
                font-semibold
                uppercase
                tracking-wide
                "
              >
                Password
              </label>
            </div>

<div className="w-full  text-center">
            <input
              type="password"
              placeholder="Enter your password"
              className="
              w-[94%]
              h-14 sm:h-16
              rounded-2xl
              bg-white/[0.04]
              border border-white/10
              px-5 sm:px-6
              text-white
              text-sm sm:text-base
              placeholder:text-gray-500
              placeholder:pl-4
              outline-none
              focus:border-orange-500
              focus:ring-2
              focus:ring-orange-500/20
              transition-all
              "
            />
            </div>
          </div>

          {/* Remember */}
          <div className="flex items-center gap-3  w-[250px] justify-center  h-[40px]">
            <input
              type="checkbox"
              className="
              w-5 h-5
              accent-orange-500
              rounded
              cursor-pointer
              "
            />

            <p className="text-gray-500 text-sm sm:text-base">
              Remember me for 30 days
            </p>
          </div>

          {/* Sign In Button */}
          <div className="w-full flex justify-center">
          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.01 }}
            className="
            w-[80%]
            
            h-12 sm:h-13
            rounded-2xl
            bg-gradient-to-r
            from-red-500
            to-white
            text-gray-700
            font-bold
            text-lg sm:text-2xl
            mt-2
            shadow-[0_0_40px_rgba(255,80,0,0.35)]
            hover:shadow-[0_0_55px_rgba(255,80,0,0.45)]
            transition-all
            "
          >
            Sign in to RestoBite
          </motion.button>
           </div>
        </form>

        {/* Footer */}
        <div className="flex justify-center items-center mt-10  h-[40px]">
          <p className="text-gray-500 text-sm sm:text-lg">
            New to RestoBite?{" "}

         <button className="gradient- text-white w-[180px] rounded-full transition transform duration-300 hover:scale-105">

           <Link
to="/create-account"
className="


cursor-pointer

"
>
  Create New Account
</Link>
</button>
          </p>
        </div>

        {/* Bottom Info */}
        <div
          className="
          border-t border-white/5
          flex
          items-center
          justify-center
          flex-wrap
          text-xs sm:text-sm
          text-gray-200
          
          "
        >
         <button className="tarnsition-all duration-300 transform hover:scale-105 h-[30px] rounded">
          Forget Password
         </button>
        </div>
      </motion.div>
       </div>
    </div>
  );
}