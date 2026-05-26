import SpinWheel from "../components/SpinWheel";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

 export default function OffersSection() {
  const navigate = useNavigate();
  const offers = [
    {
      id: 1,
      title: "Flat 50% OFF",
      description: "On all chicken dishes above ₹499",
      code: "CHICKENTANDOORI50",
      image:
        "https://cdn.pixabay.com/photo/2016/06/26/22/45/india-1481494_1280.jpg",
      tag: "LIMITED TIME",
      color: "from-orange-500 to-red-500",
    },
    {
      id: 2,
      title: "Buy 1 Get 1 Free",
      description: "Applicable on tandoori items every Friday",
      code: "TANDOORIITEM160",
      image:
        "https://media.istockphoto.com/id/2205048566/photo/indian-food-cooking-in-tandoor-oven-with-metal-skewers.jpg?s=2048x2048&w=is&k=20&c=E-cJKiAuHXOf_-8L-Y3GLRCaZOwS-crfy8VByi7UMGw=",
      tag: "POPULAR",
      color: "from-green-500 to-emerald-600",
    },
   
  ];

  return (
    <section className="w-full bg-[#3D0A0A] text-[#F5EDD6] py-16 px-4 md:px-10 overflow-hidden">
        <Navbar />
      {/* HEADING */}

      <div className="flex flex-col items-center justify-center text-center mb-14">
     <div className=" h-13 flex items-center">
        <p className="text-orange-500 font-semibold tracking-[4px] uppercase mb-3">
          Special Deals
        </p>
     </div>

        <h1 className="text-3xl md:text-4xl font-extrabold leading-tight  h-[60px]">
          Today's Best Offers
        </h1>

        <div className="w-28 h-1 bg-orange-500 rounded-full mt-5"></div>
      </div>
 
      {/* OFFERS GRID */}

      <div className="  flex items-center justify-center">

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8 md:w-[80%]">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className=" group relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-orange-500 duration-500 shadow-2xl"
          >
            {/* IMAGE */}

            <div className="relative h-[280px] overflow-hidden">
              <img
                src={offer.image}
                alt="offer"
                className="w-full h-full object-cover group-hover:scale-110 duration-700"
              />

              {/* OVERLAY */}

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

              {/* TAG */}

              <div
                className={`absolute top-4 left-4 bg-gradient-to-r ${offer.color} px-4 py-2 rounded-full text-xs font-bold tracking-wider shadow-lg w-[100px] text-center`}
              >
                {offer.tag}
              </div>
            </div>

            {/* CONTENT */}

            <div className="p-6 flex flex-col gap-5">
              <div>
                <h2 className="text-3xl font-extrabold mb-2">
                  {offer.title}
                </h2>

                <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                  {offer.description}
                </p>
              </div>

              {/* COUPON */}

              <div className="flex items-center justify-between gap-3 bg-zinc-800 rounded-2xl p-4 border border-dashed border-orange-500">
                <div>
                  <p className="text-zinc-400 text-sm">Use Coupon</p>

                  <h3 className="text-xl font-bold tracking-[2px] text-orange-400">
                    {offer.code}
                  </h3>
                </div>

                <button className="px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 duration-300 font-semibold text-sm">
                  Apply
                </button>
              </div>

              {/* FOOTER */}

              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  className={`flex-1 py-3 rounded-2xl bg-gradient-to-r ${offer.color} font-bold hover:scale-[1.02] duration-300 shadow-lg`}
                >
                  Grab Offer
                </button>

                <button className="h-[50px] w-[50px] rounded-2xl bg-zinc-800 hover:bg-zinc-700 duration-300 text-xl">
                  ❤️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
      <div className="h-[20px]">

      </div>

      <div>
          <SpinWheel />
      </div>

      {/* BOTTOM BANNER */}

<div className="w-full  h-70 flex items-center justify-center ">

      <div className="mt-16 rounded-3xl overflow-hidden relative border border-zinc-800 h-[80%] w-full ">
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1600&auto=format&fit=crop"
          alt="banner"
          className="w-full h-[260px] md:h-[350px] object-cover"
        />

        <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-center px-5">
          <p className="text-orange-500 text-sm md:text-base font-semibold tracking-[4px] uppercase mb-3">
            Weekend Special
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight max-w-4xl">
            Get Delicious Meals 
          </h1>

          <p className="text-zinc-300 mt-5 max-w-2xl text-sm md:text-lg">
            Enjoy exclusive restaurant offers, free delivery, cashback and
            exciting discounts every day.
          </p>

          <button
  onClick={() => navigate("/menu")}
  className="
  mt-8
  px-8
  py-4
  rounded-2xl
  bg-[#6B1A1A]
  hover:bg-orange-600
  duration-300
  font-bold
  text-lg
  shadow-xl
  w-[140px]
  "
>
  Order Now
</button>
        </div>
      </div>
      </div>
      <Footer />
    </section>
  );
}
