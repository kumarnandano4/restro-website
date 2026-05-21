import { useDispatch } from "react-redux";

import { addToCart } from "../features/cart/cartSlice";
import { div } from "framer-motion/client";

const FoodCard = ({ item }) => {

  const dispatch = useDispatch();

  return (

  
  
    <div
    className="
    bg-zinc-900
    rounded-2xl
    overflow-hidden
    shadow-lg
    hover:scale-105
    duration-300
    
   
    "
    >

      <img
      src={item.image}
      alt=""
      className="
      h-[210px]
      w-full
      object-cover
      "
      />

      <div className="p-4 ">

        <h2
        className="
        text-2xl
        font-bold
        "
        >
          {item.name}
        </h2>

        <p
        className="
        text-orange-500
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
        mt-4
        w-[200px]
        bg-orange-500
        py-3
        rounded-lg
        hover:bg-orange-600
        duration-300
        "
        >
          Add To Cart
        </button>
          </div>

      </div>

    </div>
    

  );

};

export default FoodCard;