import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import banner from "../../assets/women/women2.jpg";
import { FiLock } from "react-icons/fi";
import { GiFruitBowl } from "react-icons/gi";
import { FaHelicopter } from "react-icons/fa";

const Banner = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: false, mirror: true });
  }, []);

  return (
    <div
      className="
        flex flex-col lg:flex-row 
        items-center lg:items-center 
        justify-center lg:justify-evenly 
        gap-10 mt-20
        ms-0 lg:ms-[100px]
      "
    >
      {/* Left: Image (centered on all screens) */}
      <div
        data-aos="zoom-in"
        className="rounded-lg flex justify-center"
        style={{
          boxShadow: "0px 20px 60px rgba(0,0,0,0.75)",
        }}
      >
        <img
          src={banner}
          alt="banner"
          className="
            w-[300px] h-[300px]
            md:w-[400px] md:h-[400px]
            object-cover rounded-lg
          "
        />
      </div>

      {/* Right: Text Content */}
      <div
        className="
          flex flex-col max-w-[700px] space-y-5
          text-left
          items-start justify-start
          px-6 md:px-10 lg:px-0
        "
        data-aos="fade-up"
      >
        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl">
          Winter Sale upto 50% Off
        </h1>
        <p className="max-w-[600px] text-gray-700 text-base md:text-lg">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Voluptatem, nobis cumque. Provident quidem aspernatur, dolor
          obcaecati voluptates dolorum dicta rerum.
        </p>

        <div className="flex flex-col gap-6 mt-4 pl-2">
          <div className="flex items-center gap-4">
            <span className="bg-purple-100 rounded-full w-[50px] h-[50px] flex items-center justify-center">
              <FiLock className="text-2xl" />
            </span>
            <span className="text-lg">Quality Products</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="bg-yellow-100 rounded-full w-[50px] h-[50px] flex items-center justify-center">
              <GiFruitBowl className="text-2xl" />
            </span>
            <span className="text-lg">Fast Delivery</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="bg-green-100 rounded-full w-[50px] h-[50px] flex items-center justify-center">
              <FaHelicopter className="text-2xl" />
            </span>
            <span className="text-lg">Easy Payment method</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="bg-yellow-100 rounded-full w-[50px] h-[50px] flex items-center justify-center">
              <FaHelicopter className="text-2xl" />
            </span>
            <span className="text-lg">Get Offers</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
