import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FoodCard from "../components/FoodCard";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";

import foodData from "../data/foodData";

const Home = () => {
  const search = useSelector(
(state)=> state.search.search
);

const filteredFood = foodData.filter((item)=>

item.name.toLowerCase().includes(
  search.toLowerCase()
)

);

  return (

    <div>

      <Navbar />

{
  search.length === 0 && <Hero />
}

      <div className="px-4 md:px-10 py-10 bg-[#3D0A0A]">

<div className=" h-[70px] flex items-center justify-center 
 
    ">
        <h1
        className="
        text-3xl
        md:text-4xl
        font-bold
        mb-10
        text-center
      menu-heading
      w-[300px]"
        >
          Popular Food
        </h1>
            </div>

<div className="w-full flex items-center justify-center pt-20 ">

        <div className="
       
        w-[]
        
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
gap-6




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

<div className=" h-[20px]"></div>
      </div>
      <Footer  />
      

    </div>

  );

};

export default Home;