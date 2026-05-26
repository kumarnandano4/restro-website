import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import foodData from "../data/foodData";
import { useDispatch } from "react-redux";
import { setSearch } from "../features/search/searchSlice";
import { FaShoppingCart } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { useEffect, useRef } from "react";
import logo from "../assets/download.png";
import { FaChevronDown } from "react-icons/fa6";
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";
import comboData from "../data/combo";


import { useState } from "react";


const Navbar = () => {
  const searchRef = useRef();
// google map







  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );
  const totalCartItems = cartItems.reduce(
  (total, item) => total + item.quantity,
  0
);
const [showRetroDropdown, setShowRetroDropdown] = useState(false);
const [showDropdown, setShowDropdown] = useState(false);
const [showSearch, setShowSearch] = useState(false);

  const [showMenu, setShowMenu] = useState(false);
 
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const search = useSelector(
  (state)=> state.search.search
);



const allFood = [...foodData, ...comboData];

const filteredFood = allFood.filter((item) =>
  item.name.toLowerCase().includes(
    search.toLowerCase()
  )
);



const clearSearch = ()=>{

dispatch(setSearch(""));
setShowSearch(false);

};


 

  return (

    <div
      className="
      w-full
      h-[80px]
    bg-[#E8B84B]
      backdrop-blur-md
     
     shadow-2xl
      sticky
      top-0
      z-50
      menu-login
      "
    >

      {/* INNER CONTAINER */}
      
      

      <div
        className="
     
        h-full
     
        mx-auto
        flex
        items-center
        justify-between
        px-4
        md:px-8
        "
      >

        {/* LEFT SIDE */}

        <div className="flex items-center  gap-4 md:w-[800px] md:justify-center  w-[170px] justify-center menu-login">

          {/* LOGO */}

          <Link to="/">

           <img src={logo} alt="logo" className=" md:h-[100px]  h-[70px] object-cover rounded-full transition-all transform hover:scale-105" />

          </Link>

          {/* DESKTOP MENU */}

          <div
            className="
            hidden
            lg:flex
            items-center
            gap-8
            text-base
            font-medium
            
            "
          >

            <Link
to="/"
onClick={clearSearch}
className="
  inline-block
  text-[#6B1A1A]
  cursor-pointer
  
  hover:scale-105
  transition-all
  duration-300
  font-[Poppins]
 

"
>
Home
</Link>

            <Link
              to="/menu"
            onClick={clearSearch}

              className="
             
  text-[#6B1A1A]
  hover:scale-105
  transition-all
  duration-300
            font-[Poppins]   "
            >
              Menu
            </Link>


        {/* ret4ro special */}




<Link to="/retrospecial"
className="text-[#6B1A1A]

hover:scale-105
w-[121px]
transition-all
duration-300

gap-2
 font-[Poppins]

"
>
Retro-Special 


</Link>











        {/* ....end */}

            <Link
              to="/offers"
              onClick={clearSearch}
              className="
               inline-block
  cursor-pointer
  
  text-[#6B1A1A]
  hover:scale-105
  transition-all
  duration-300
     font-[Poppins]          "
            >
              Offers
            </Link>

            <Link
              to="/about"
              onClick={clearSearch}
              className="
              text-[#6B1A1A]
              hover:scale-105
              transition-all
              duration-300
               font-[Poppins]
               
              "
            >
              About
            </Link>

          <div
className="relative"
onMouseEnter={() => setShowDropdown(true)}
onMouseLeave={() => setShowDropdown(false)}
>

<Link to="/contact"
className="
hover:scale-105
transition-all
duration-300
flex
items-center
gap-2
 font-[Poppins]
text-[#6B1A1A]
"
>
Contact 

<FaChevronDown
className={`
text-sm
transition-all
duration-300
${showDropdown ? "rotate-180" : ""}
`}
/>

</Link>

{/* DROPDOWN */}

<div
className={`
absolute
top-[40px]
left-0
w-[230px]
bg-[#3D0A0A]
border
border-zinc-800
rounded-2xl
shadow-2xl
p-3
flex
flex-col
gap-2
transition-all
duration-300
z-50

${showDropdown
? "opacity-100 visible translate-y-0"
: "opacity-0 invisible -translate-y-3"}
`}
>



<Link
to="/contact"
className="
px-4
py-3
rounded-xl
hover:bg-[#3D0A0A]
hover:text-white
duration-300
menu-login
"
>
📞 Customer Support
</Link>

</div>

</div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div
          className="
          flex
          items-center
        md:justify-between
          gap-5
        md:w-[350px]
          "
        >

          {/* SEARCH BAR */}

          <div
ref={searchRef}
className="
relative
hidden
md:flex
items-center
            gap-2
            bg-[#6B1A1A]
            border
            border-[#E8B84B]
            px-4
            py-2
            rounded-full
            w-[400px]
            h-[25px]
            "
          >

            <FaSearch className="text-zinc-400 w-[30px]" />

            <input         
type="text"
placeholder="Search Food..."
value={search}
onChange={(e)=>{
dispatch(setSearch(e.target.value));
setShowSearch(true);
}}

className="
bg-transparent
outline-none
text-sm
text-white
placeholder:text-[#F5EDD6]
w-[100px]
"
/>
{/* SEARCH RESULTS DROPDOWN */}

{
  showSearch && search && (
    <div
    className="
    absolute
    top-[55px]
    left-0
    w-full
    bg-[#6B1A1A]
    border
    border-[#E8B84B]
    rounded-2xl
    p-3
    flex
    flex-col
    gap-3
    max-h-[300px]
    overflow-y-auto
    z-50
    "
    >

      {
        filteredFood.length > 0
        ?
        (
          filteredFood.map((item)=>(

            <div
           key={item.id}

onClick={() => {

if(item.type === "retro"){
  navigate("/retrospecial");
}
else{
  navigate("/menu");
}

dispatch(setSearch(item.name));
setShowSearch(false);

}}

className="
flex
items-center
gap-3
hover:bg-[#6B1A1A]
p-2
rounded-xl
cursor-pointer
duration-300
"
            >

              <img
              src={item.image}
              alt=""
              className="
              w-[50px]
              h-[50px]
              object-cover
              rounded-lg
              "
              />

              <div>

                <h1 className="text-white text-sm">
                  {item.name}
                </h1>

                <p className="text-orange-500 text-sm">
                  ₹ {item.price}
                </p>

              </div>

            </div>

          ))
        )
        :
        (
          <p className="text-zinc-400">
            No Food Found
          </p>
        )
      }

    </div>

  )
}
   

          </div>


          {/* CART */}
{totalCartItems > 0 && (

  <Link
    to="/cart"
    className="relative transition-all duration-300 hover:scale-110 / md:w-[100px]  md:flex md:justify-center"
  >
    <FaShoppingCart
      size={24}
      className="text-[#F5EDD6]"
   
    />
<div className="">

    <span className="
      absolute
      -top-2
      -right-
    bg-[#F5EDD6]
      text-[#6B1A1A]
      text-xs
      h-5 w-5
      rounded-full
      flex items-center justify-center
      animate-bounce
      
    ">
      {totalCartItems}
    </span>
    </div>
  </Link>
)}

<div className="md:w-[200px] w-[60]  flex justify-center ">


<Link to="/login">
  <button className="font-bold px-5 py-2 md:h-[30px]  md:w-[60px] w-[50px] md:text-sm rounded-full  bg-[#F5EDD6] text-[#6B1A1A]  hover:scale-105 transition-all duration-300 ">
    Login
  </button>
</Link>
</div>








        </div>

        {/* MOBILE MENU ICON */}
        <div className="md:hidden flex justify-center gap-3">













        
        

        <div>
          

          {
            showMenu
              ?
              (
                <div className="w-[40px]">

                <FaXmark
                  size={28}
                  className="text-white"
                  onClick={() => setShowMenu(false)}
                  />
                  </div>
              )
              :
              (
                <div className=" w-[40px]">

                <FaBars
                  size={23}
                  className="
                  text-white
                  transition-all
                  duration-300
                  hover:text-orange-500
                  "
                  onClick={() => setShowMenu(true)}
                  />
                  </div>
              )
          }

        </div>
        </div>
        

      </div>
      


      {/* MOBILE MENU */}

      <div
        className={`
        md:hidden
        absolute
        top-[80px]
        left-0
        w-full
        bg-black
        border-t
        border-zinc-800
        overflow-hidden
        transition-all
        duration-500
        flex
        items-center
        justify-start
        

        ${showMenu
          ? "max-h-[500px] py-8"
          : "max-h-0"}
        `}
      >

        <div
          className="
          flex
          flex-col
          items-center
          gap-6
          text-white
          w-[80px]
          "
        >

          {/* SEARCH */}

          <Link
            to="/"
            onClick={() => setShowMenu(false)}
            onClick={clearSearch}
            className="
            hover:text-orange-500
            duration-300
            "
          >
            Home
          </Link>

          <Link
            to="/menu"
            onClick={clearSearch}
            onClick={() => setShowMenu(false)}
            className="
            hover:text-orange-500
            duration-300
            "
          >
            Menu
          </Link>

          <Link to="/retrospecial"
className="text-white

hover:scale-105
w-[45px]
transition-all
duration-300

gap-2
 font-[Poppins]

"
>
Retro.Special 

</Link>

          <Link
            to="/offers"
            onClick={() => setShowMenu(false)}
            className="
            hover:text-orange-500
            duration-300
            "
          >
            Offers
          </Link>

          <Link
            to="/about"
            onClick={() => setShowMenu(false)}
            className="
            hover:text-orange-500
            duration-300
            "
          >
            About
          </Link>

          <div
className="relative"
onMouseEnter={() => setShowDropdown(true)}
onMouseLeave={() => setShowDropdown(false)}
>

<div className="w-[50px]">

<Link
to="/contact"
onClick={() => setShowMenu(false)}
className="
hover:text-[#3D0A0A]
duration-300
flex
items-center
gap-2

"
>
Contact 

<FaChevronDown
className={`
text-sm
transition-all
duration-300
${showDropdown ? "rotate-180" : ""}
`}
/>
</Link>
</div>
{/* DROPDOWN */}

<div
className={`
absolute
top-[40px]
left-0
w-[230px]
bg-[#3D0A0A]
border
border-zinc-800
rounded-2xl
shadow-2xl
p-3
flex
flex-col
gap-2
transition-all
duration-300
z-50

${showDropdown
? "opacity-100 visible translate-y-0"
: "opacity-0 invisible -translate-y-3"}
`}
>



<Link
to="/contact"
className="
px-4
py-3
rounded-xl
hover:bg-[#3D0A0A]
hover:text-white
duration-300
"
>
📞 Customer Support
</Link>

</div>

</div>

          {/* CART */}

         
          {/* LOGIN BUTTON */}
       <div className="h-[70px] flex items-center justify-center w-full">

      
            </div>

        </div>

      </div>

    </div>

  );

};

export default Navbar;