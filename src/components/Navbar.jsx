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
import logo from "../assets/logo.png";
import { FaChevronDown } from "react-icons/fa6";
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";


import { useState } from "react";


const Navbar = () => {
  const searchRef = useRef();
// google map
const [location, setLocation] = useState("Patna");
const [locationSuggestions, setLocationSuggestions] = useState([]);
const [showLocationBox, setShowLocationBox] = useState(false);
const fetchCities = async (value) => {

  if (!value) {
    setLocationSuggestions([]);
    return;
  }

  try {

    setOptions({
      apiKey: import.meta.env.VITE_GOOGLE_MAPS_API,
      version: "weekly",
    });

    const { AutocompleteSuggestion } =
      await importLibrary("places");

    const request = {
      input: value,
      includedRegionCodes: ["in"],
    };

    const { suggestions } =
      await AutocompleteSuggestion.fetchAutocompleteSuggestions(request);

    setLocationSuggestions(suggestions || []);

  } catch (error) {

    console.log(error);

    setLocationSuggestions([]);

  }

};






  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );
  const totalCartItems = cartItems.reduce(
  (total, item) => total + item.quantity,
  0
);
const [showDropdown, setShowDropdown] = useState(false);
const [showSearch, setShowSearch] = useState(false);

  const [showMenu, setShowMenu] = useState(false);
 
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const search = useSelector(
  (state)=> state.search.search
);
const filteredFood = foodData.filter((item)=>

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
      bg-black/90
      backdrop-blur-md
      border-b
      border-zinc-800
      sticky
      top-0
      z-50
      "
    >

      {/* INNER CONTAINER */}

      <div
        className="
        max-w-[1400px]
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

        <div className="flex items-center gap-10   md:w-[600px] md:justify-center  w-[170px] justify-center">

          {/* LOGO */}

          <Link to="/">

           <img src={logo} alt="logo" className=" bg-gradient-to-r from-red-400 via-white   w-[80px]  md:w-[100px]   h-[40px] md:h-[60px] object-cover rounded-full shadow-2xl transition-all transform hover:scale-105" />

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
  cursor-pointer
  hover:text-orange-500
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
             
  hover:text-orange-500
  hover:scale-105
  transition-all
  duration-300
            font-[Poppins]   "
            >
              Menu
            </Link>

            <Link
              to="/offers"
              onClick={clearSearch}
              className="
               inline-block
  cursor-pointer
  hover:text-orange-500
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
              hover:text-orange-500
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
hover:text-orange-500
hover:scale-105
transition-all
duration-300
flex
items-center
gap-2
 font-[Poppins]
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
bg-zinc-900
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
hover:bg-orange-500
hover:text-white
duration-300
"
>
🍽 Table Reservation
</Link>

<Link
to="/contact"
className="
px-4
py-3
rounded-xl
hover:bg-orange-500
hover:text-white
duration-300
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
          hidden
          md:flex
          items-center
          gap-5
          "
        >

          {/* SEARCH BAR */}

          <div
ref={searchRef}
className="
relative
flex
items-center
            gap-2
            bg-zinc-900
            border
            border-zinc-500
            px-4
            py-2
            rounded-full
            w-[200px]
            h-[40px]
            "
          >

            <FaSearch className="text-zinc-400 w-[30px]" />

            <input         
type="text"
placeholder="Search food..."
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
placeholder:text-zinc-500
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
    bg-zinc-900
    border
    border-zinc-800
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

onClick={()=>{
navigate("/menu");
dispatch(setSearch(item.name));
setShowSearch(false);
}}

className="
flex
items-center
gap-3
hover:bg-zinc-800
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

          {/* LOCATION */}
<div
className="
hidden
xl:flex
relative
items-center
gap-2
text-zinc-300
"
>

<FaLocationDot className="text-orange-500" />

<input
type="text"
value={location}
placeholder="Enter city..."
onFocus={() => setShowLocationBox(true)}
onChange={(e) => {
  setLocation(e.target.value);
  fetchCities(e.target.value);
}}
className="
bg-transparent
outline-none
text-sm
w-[150px]
"
/>

{
showLocationBox &&
locationSuggestions &&
locationSuggestions.length > 0 && (

<div
className="
absolute
top-[45px]
left-0
w-[250px]
bg-zinc-900
border
border-zinc-700
rounded-2xl
p-2
flex
flex-col
gap-2
z-50
max-h-[300px]
overflow-y-auto
"
>

{
locationSuggestions.map((item, index) => {

const prediction = item.placePrediction;

return (

<div
key={index}
onClick={() => {
  setLocation(prediction.text.toString());
  setShowLocationBox(false);
}}
className="
p-3
rounded-xl
cursor-pointer
hover:bg-zinc-800
duration-300
text-sm
"
>

{prediction.text.toString()}

</div>

);

})
}

</div>

)
}

</div>

          {/* CART */}
{totalCartItems > 0 && (
  <Link
    to="/cart"
    className="relative transition-all duration-300 hover:scale-110"
  >
    <FaShoppingCart
      size={24}
      className="text-orange-500"
    />

    <span className="
      absolute
      -top-2
      -right-2
      bg-gradient-to-r from-orange-500 to-red-500
      text-white
      text-xs
      h-5 w-5
      rounded-full
      flex items-center justify-center
      animate-bounce
    ">
      {totalCartItems}
    </span>
  </Link>
)}


<Link to="/login">
  <button className="px-5 py-2 text-sm rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium hover:scale-105 transition-all duration-300 w-[100px]">
    Login
  </button>
</Link>








        </div>

        {/* MOBILE MENU ICON */}
        <div className="md:hidden flex justify-center gap-3">


  <Link to="/login">

<button
className="
px-5
py-5
text-sm
rounded-full
bg-gradient-to-r
from-orange-500
to-red-500
text-white
font-medium
hover:scale-105
transition-all
duration-300
cursor-pointer
w-[40px]
"
>
Login
</button>

</Link>










        
        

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
hover:text-orange-500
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
bg-zinc-900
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
hover:bg-orange-500
hover:text-white
duration-300
"
>
🍽 Table Reservation
</Link>

<Link
to="/contact"
className="
px-4
py-3
rounded-xl
hover:bg-orange-500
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