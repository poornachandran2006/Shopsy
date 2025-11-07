import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaStar } from "react-icons/fa";

import Img1 from "../../assets/women/women.png";
import Img2 from "../../assets/women/women2.jpg";
import Img3 from "../../assets/women/women3.jpg";
import Img4 from "../../assets/women/women4.jpg";

const ProductsData = [
  { id: 1, img: Img1, title: "Women Ethnic", rating: 5.0, color: "white", aosDelay: "0" },
  { id: 2, img: Img2, title: "Women western", rating: 4.5, color: "Red", aosDelay: "200" },
  { id: 3, img: Img3, title: "Goggles", rating: 4.7, color: "brown", aosDelay: "400" },
  { id: 4, img: Img4, title: "Printed T-Shirt", rating: 4.4, color: "Yellow", aosDelay: "600" },
  { id: 5, img: Img2, title: "Fashin T-Shirt", rating: 4.5, color: "Pink", aosDelay: "800" },
];

const Product = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <div className="w-full flex justify-center mt-[30px]">
      <div data-aos="fade-up" className="w-full max-w-7xl px-4">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <p className="text-orange-600">Top Selling Products</p>
          <h1 className="font-bold text-2xl">Products</h1>
          <p className="text-gray-500 max-w-xl">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, dolorem!
          </p>
        </div>

        {/* Product Cards */}
        <div
          className="
            mt-12 mb-12
            grid grid-cols-1 gap-8 place-items-center
            sm:grid-cols-1
            md:grid-cols-2 md:gap-12
            lg:grid-cols-5 lg:gap-x-16 lg:gap-y-12 lg:place-items-center
          "
        >
          {ProductsData.map((data) => (
            <div
              key={data.id}
              data-aos="fade-up"
              data-aos-delay={data.aosDelay}
              className="
                flex flex-col items-center text-center space-y-2
                bg-white shadow-md rounded-lg
                p-5
                w-[240px] h-[340px]
                transition-transform transform hover:scale-105 hover:shadow-lg
              "
            >
              <img
                src={data.img}
                alt={data.title}
                className="w-full h-[210px] rounded-md object-cover"
              />
              <div className="w-full">
                <h2 className="font-bold text-lg">{data.title}</h2>
                <p className="text-gray-500">{data.color}</p>
                <div className="flex items-center justify-center space-x-1 mt-1">
                  <FaStar className="text-yellow-400" />
                  <span className="font-medium">{data.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all button */}
        <div className="flex justify-center">
          <button className="bg-orange-400 text-white px-6 py-2 rounded-md hover:bg-orange-500 transition">
            View all
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
