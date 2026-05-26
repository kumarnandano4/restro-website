import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import logo from "../assets/download.png";
import { div } from 'framer-motion/client';

const Footer = () => {
  return (
    <footer className="bg-[#622a2a]  text-[#E8B84B] pt-16 pb-10 h-[260px] flex justify-center md:items-center ">
      <div className='bg-[#3f1919] h-[680px]  md:h-full flex flex-col justify-center w-full items-center '>
      {/* Top Golden Line */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          
          {/* Brand Section */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-[] rounded-full flex items-center justify-center">
                <span className="text-[#7A4A10] text-3xl font-bold"><img src={logo} alt="" /></span>
              </div>
              <h1 className="md:text-2xl  text-2xl   font-semibold tracking-tighter text-[#f6f4f0]">Retro-Bite</h1>
            </div>
            
            <p className="text-[#E8B84B] text-[15px] leading-relaxed max-w-xs">
              Premium American-Indian fusion dining experience in Patna.
            </p>

            <div className="flex gap-5 text-2xl text-[#E8B84B]">
              <a href="#" className="hover:text-amber-400 transition-colors text-blue-400"><FaFacebookF /></a>
              <a href="#" className="hover:text-amber-400 transition-colors text-orange-400"><FaInstagram /></a>
              <a href="#" className="hover:text-amber-400 transition-colors text-blue-400"><FaTwitter /></a>
              <a href="#" className="hover:text-amber-400 transition-colors text-white bg-red-500 rounded-full"><FaYoutube /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-5">MENU</h3>
            <ul className="space-y-3 text-[#E8B84B]">
              <li><a href="#" className="hover:text-white transition">Dinner Menu</a></li>
              <li><a href="#" className="hover:text-white transition">Wine List</a></li>
              <li><a href="#" className="hover:text-white transition">Desserts</a></li>
              <li><a href="#" className="hover:text-white transition">Cocktails</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-5">COMPANY</h3>
            <ul className="space-y-3 text-[#E8B84B]">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Reservations</a></li>
              <li><a href="#" className="hover:text-white transition">Private Events</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-5">VISIT US</h3>
            
            <div className="space-y-5 text-sm">
              <div className="flex gap-3">
                <FaMapMarkerAlt className="text-amber-400 mt-1" />
                <p>123 Royal Street, Bailey Road</p>
              </div>

              <div className="flex gap-3">
                <FaPhone className="text-amber-400 mt-1" />
                <p>+91 612 234 5678</p>
              </div>

              <div className="flex gap-3">
                <FaEnvelope className="text-amber-400 mt-1" />
                <p>hello@ekamrestaurant.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className=' w-[90%] h-[150px] flex flex-col justify-center '>
      <div className="mt-10 pt-4 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-1 text-xs text-white">
          <p>© 2026 Ekam Restaurant. All Rights Reserved.</p>
          
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-300">Privacy</a>
            <a href="#" className="hover:text-zinc-300">Terms</a>
            <a href="#" className="hover:text-zinc-300">Sitemap</a>
          </div>

          <p>Made with passion in Patna, Bihar</p>
        </div>
        </div>
     </div>
     
    </footer>
  );
};

export default Footer;