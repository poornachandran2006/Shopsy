import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Popup from "../Popup/Popup";
import Img1 from "../../assets/shirt/shirt.png";
import Img2 from "../../assets/shirt/shirt2.png";
import Img3 from "../../assets/shirt/shirt3.png";
import { FaStar } from "react-icons/fa";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "Casual Wear",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    aosDelay: "0",
  },
  {
    id: 2,
    img: Img2,
    title: "Printed shirt",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    aosDelay: "200",
  },
  {
    id: 3,
    img: Img3,
    title: "Women shirt",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    aosDelay: "400",
  },
];

const TopProducts = () => {
  const [popupOpen, setPopupOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false, // animate every scroll
      mirror: true, // animate out/back on scroll
    });
  }, []);

  return (
    <div className="mt-5">
      {/* Top Rated Products */}
      <div
        className="ms-[100px] flex flex-col items-start space-y-2"
        data-aos="fade-up"
      >
        <p className="text-orange-500">Top Rated Products For You</p>
        <h1 className="font-bold text-2xl">Best Products</h1>
        <p className="text-gray-600">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Praesentium, commodi?
        </p>
      </div>

      {/* Products Section */}
      <div
        className="
          mt-[120px] p-4
          flex flex-col items-center justify-center space-y-40
          md:grid md:grid-cols-3 md:gap-10 md:space-y-0
          lg:flex lg:flex-row lg:justify-evenly lg:space-y-0 lg:ms-[150px]
        "
      >
        {ProductsData.map((data) => (
          <div
            key={data.id}
            className="
              bg-white w-[280px] md:w-[260px] lg:w-[300px] min-h-[200px]
              shadow-xl flex flex-col items-center pt-[90px]
              relative rounded-lg hover:bg-gray-700 group
              transition-all duration-300
            "
            data-aos="zoom-in"
            data-aos-delay={data.aosDelay}
          >
            <img
              src={data.img}
              alt={data.title}
              className="
                w-[180px] h-[180px]
                md:w-[170px] md:h-[170px]
                lg:w-[200px] lg:h-[200px]
                absolute -top-1/3 left-1/2 -translate-x-1/2
                group-hover:w-[220px] group-hover:h-[220px]
                transition-all duration-300
                z-10
              "
            />
            <div className="flex space-x-1 mt-[30px] z-20">
              <FaStar className="text-yellow-400" />
              <FaStar className="text-yellow-400" />
              <FaStar className="text-yellow-400" />
              <FaStar className="text-yellow-400" />
            </div>
            <h2 className="font-bold text-lg mt-2 group-hover:text-white z-20">
              {data.title}
            </h2>
            <p className="text-gray-500 mb-2 px-2 text-center group-hover:text-white z-20">
              {data.description}
            </p>
            <button
              className="
                bg-orange-500 mb-4 text-white px-3 py-1 rounded-md
                group-hover:bg-white group-hover:text-orange-500
              "
              onClick={() => setPopupOpen(true)}
            >
              Order Now
            </button>
          </div>
        ))}
      </div>

      {/* Popup modal */}
      <Popup open={popupOpen} onClose={() => setPopupOpen(false)} />
    </div>
  );
};

export default TopProducts;
