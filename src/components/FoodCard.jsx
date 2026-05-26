import { useDispatch } from "react-redux";

import { addToCart } from "../features/cart/cartSlice";
import { div } from "framer-motion/client";

const FoodCard = ({ item }) => {

  const dispatch = useDispatch();

  return (

  
    <div className="">

  
    <div
    className="
rounded-2xl
overflow-hidden
shadow-xl
hover:shadow-orange-500/20
hover:scale-[1.02]
duration-300
max-w-[250px]
 md:max-w-[350px]
mx-auto  
   
    "
    >

    <div className="relative h-[200px] sm:h-[240px] overflow-hidden group">

  {/* IMAGE */}
  <img
    src={item.image}
    alt=""
    className="
    h-full
    w-full
    object-cover
    group-hover:scale-110
    duration-500
    "
  />

  {/* BLACK OPACITY */}
  <div
    className="
    absolute
    inset-0
    bg-gradient-to-t
    from-black/90
    via-black/30
    to-transparent
    "
  ></div>

  {/* TEXT ON IMAGE */}
  <div
    className="
    absolute
    bottom-4
    left-4
    z-10
    "
  >

    <h2
      className="
      text-center
      text-[#F5EDD6]
      sm:text-3xl
      font-bold
      
      menu-login
      "
    >
      {item.name}
    </h2>


  </div>

</div>
<div className=" w-[350px]">

    <p
      className="
      text-xs
      sm:text-sm
      text-gray-200
      mt-1
      leading-relaxed
      max-w-[85%]
      "
    >
      {item.description}
    </p>
    </div>

      <div className="p-4 p-4 sm:p-5 bg-zinc-900">


        <p
        className="
        text-[#F5EDD6]
font-bold
text-lg
sm:text-xl
        mt-2
        text-lg
        "
        >
          ₹ {item.price}
        </p>
<div className="flex justify-center">

        <button
        onClick={()=> dispatch(addToCart(item))}
        className="
       cart-btn
        "
        >
          Add To Cart
        </button>
          </div>

      </div>

    </div>
     </div>
    

  );

};

export default FoodCard;