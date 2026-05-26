import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FoodCard from "../components/FoodCard";
import { useSelector } from "react-redux";
import foodData from "../data/foodData";
const Menu = () => {

  const search = useSelector((state) => state.search.search);
const filteredFood = foodData.filter((item)=>

  item.name.toLowerCase().includes(
    search.toLowerCase()
  )

);

  return (

    <div>

      <Navbar />

      <div className="px-4 md:px-10 py-10 bg-[#3D0A0A]">
        <div className="">

        <div className="flex items-center justify-center mb-10 h-[65px] font-[poppins]  ">
          <h1
            className="
            text-4xl
            font-bold
            mb-10
            text-center
            menu-heading
            "
          >
            Our Menu
          </h1>
        </div>

<div className="w-full flex justify-center items-center ">

        <div
          className="
          

          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
        gap-4 sm:gap-6
          
          "
        >

          {
            filteredFood.map((item)=>(

              <FoodCard
                key={item.id}
                item={item}
              />

            ))
          }

        </div>
        </div>

      </div>
<div>

</div>
<div className=" h-[20px]"></div>
<div className="">
      <Footer />
</div>
</div>
    </div>

  );

};

export default Menu;