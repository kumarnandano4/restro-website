import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";

const Cart = () => {
const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  // TOTAL PRICE

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  // TOTAL ITEMS

  const totalItems = cartItems.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  return (

    <div
    className="
    min-h-screen
    flex
    flex-col
    bg-black
    text-white
    menu-login
    "
    >

      <Navbar />

      <div
      className="
      flex-1
      px-4
      md:px-10
      py-10
      menu-login
      
      "
      >

        {/* HEADING */}
<div className="md:w-[200px] text-center  ">
        <h1
        className="
        text-3xl
        md:text-4xl
        font-bold
        mb-10
        "
        >
          Cart Items
        </h1>
        </div>

        {
          cartItems.length === 0
          ?
          (
            <div
            className="
            h-[50vh]
            flex
            items-center
            justify-center
            "
            >

              <h1
              className="
              text-2xl
              text-zinc-400
              "
              >
                No Items In Cart
              </h1>

            </div>
          )
          :
          (
            <div
            className="
            flex
            flex-col
            lg:flex-row
            gap-10
            "
            >

              {/* LEFT SIDE */}
<div className="w-full flex justify-center items-center  ">

              <div
              className="
             
             
              w-[96%]
              
              
              "
              >

                {
                  cartItems.map((item) => (
                    
                    <div
                    key={item.id}
                    className="
                    
                    
                    rounded-2xl
                    p-4
                    flex
                    flex-col
                    sm:flex-row
                    items-center
                    justify-between
                    gap-5
                    "
                    >

                      {/* LEFT */}

                      <div
                      className="
                      flex
                      flex-col
                      sm:flex-row
                      items-center
                      gap-4
                      "
                      >

                        <img
                        src={item.image}
                        alt=""
                        className="
                        h-20
                        w-20
                        object-cover
                        rounded-xl
                        "
                        />

                        <div
                        className="
                        text-center
                        sm:text-left
                        
                        "
                        >

                          <h1
                          className="
                          text-xl
                          md:text-2xl
                          font-bold
                          "
                          >
                            {item.name}
                          </h1>

                          <p
                          className="
                          text-orange-500
                          mt-2
                          text-lg
                          "
                          >
                            ₹ {item.price}
                          </p>

                        </div>

                      </div>

                      {/* RIGHT */}

                      <div
                      className="
                      flex
                      flex-col
                      items-center
                      gap-4
                      "
                      >

                        {/* QUANTITY */}

                        <div
                        className="
                        flex
                        items-center
                        gap-4
                        "
                        >

                          {/* DECREASE */}

                          <button
                          onClick={() =>
                            dispatch(
                              decreaseQuantity(item.id)
                            )
                          }
                          className="
                          h-10
                          w-10
                          rounded-full
                          bg-red-500
                          hover:bg-red-600
                          duration-300
                          flex
                          items-center
                          justify-center
                          "
                          >

                            <FaMinus size={14} />

                          </button>

                          {/* QUANTITY */}

                          <span
                          className="
                          text-xl
                          font-bold
                          min-w-[20px]
                          text-center
                          "
                          >
                            {item.quantity}
                          </span>

                          {/* INCREASE */}

                          <button
                          onClick={() =>
                            dispatch(
                              increaseQuantity(item.id)
                            )
                          }
                          className="
                          h-10
                          w-10
                          rounded-full
                          bg-green-500
                          hover:bg-green-600
                          duration-300
                          flex
                          items-center
                          justify-center
                          "
                          >

                            <FaPlus size={14} />

                          </button>

                        </div>

                        {/* REMOVE BUTTON */}

                        <button
                        onClick={() =>
                          dispatch(
                            removeFromCart(item.id)
                          )
                        }
                        className="
                        bg-zinc-800
                        hover:bg-red-500
                        duration-300
                        px-5
                        py-2
                        rounded-xl
                        flex
                        items-center
                        gap-2
                        "
                        >

                          <FaTrash />

                          Remove

                        </button>

                      </div>

                    </div>
                  

                  ))
                }

              </div>
              </div>

     
     
              {/* RIGHT SIDE */}



<div className="  md:w-[400px]">

              <div
              className="
             
              lg:w-[300px]

              rounded-2xl
              p-6
              h-fit
              sticky
              top-24
              
             
              "
              >

                <h1
                className="
                text-2xl
                font-bold
                border-b
                border-zinc-700
                pb-4
                "
                >
                  Order Summary
                </h1>

                {/* TOTAL ITEMS */}

                <div
                className="
                flex
                items-center
                justify-between
                mt-6
                "
                >

                  <h2 className="text-lg">
                    Total Items
                  </h2>

                  <p className="font-bold">
                    {totalItems}
                  </p>

                </div>

                {/* TOTAL PRICE */}

                <div
                className="
                flex
                items-center
                justify-between
                mt-4
                "
                >

                  <h2 className="text-lg">
                    Total Price
                  </h2>

                  <p
                  className="
                  text-orange-500
                  font-bold
                  text-xl
                  "
                  >
                    ₹ {totalPrice}
                  </p>

                </div>

                {/* PAY NOW BUTTON */}

            <button
onClick={() => navigate("/checkout")}
className="
w-full
mt-8
bg-orange-500
hover:bg-orange-600
duration-300
py-4
rounded-xl
text-lg
font-bold
"
>
  Pay Now
</button>
              </div>
              </div>

            </div>
          )
        }

      </div>

      <Footer />

    </div>

  );

};

export default Cart;