import React from "react";
import men from "../../assets/hero/women.png";
import women from "../../assets/hero/shopping.png";
import sale from "../../assets/hero/sale.png";
import "../../index.css"; // make sure this includes the animate-slider keyframes

const Hero = () => {
  return (
    <div className="relative bg-gray-100 min-h-[600px] flex items-center overflow-hidden">
      {/* Background Shape */}
      <div className="absolute bg-[#f7d6a3] w-[700px] h-[700px] rounded-3xl rotate-45 z-0 pointer-events-none -top-[250px] right-0" />

      {/* Slider Wrapper */}
      <div className="w-full overflow-hidden relative z-10">
        <div className="flex animate-slider">
          {/* === Slide 1 === */}
          <section className="min-w-full flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-10">
            <div className="max-w-[600px] text-center md:text-left mt-6 md:mt-0 md:ms-[100px]">
              <h1 className="font-bold text-4xl md:text-5xl leading-tight">
                Upto 50% OFF on Men's Wear
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
            <img
              src={women}
              className="w-[300px] md:w-[500px] lg:w-[600px] object-contain"
              alt="women"
            />
          </section>

          {/* === Slide 2 === */}
          <section className="min-w-full flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-10">
            <div className="max-w-[600px] text-center md:text-left mt-6 md:mt-0 md:ms-[100px]">
              <h1 className="font-bold text-4xl md:text-5xl leading-tight">
                Upto 30% OFF on Women's Wear
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
            <img
              src={men}
              className="w-[300px] md:w-[500px] lg:w-[600px] object-contain"
              alt="men"
            />
          </section>

          {/* === Slide 3 === */}
          <section className="min-w-full flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-10">
            <div className="max-w-[600px] text-center md:text-left mt-6 md:mt-0 md:ms-[100px]">
              <h1 className="font-bold text-4xl md:text-5xl leading-tight">
                Upto 70% OFF on All Products
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
            <img
              src={sale}
              className="w-[300px] md:w-[500px] lg:w-[600px] object-contain"
              alt="sale"
            />
          </section>

          {/* === Duplicates for Infinite Loop === */}
          <section className="min-w-full flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-10">
            <div className="max-w-[600px] text-center md:text-left mt-6 md:mt-0 md:ms-[100px]">
              <h1 className="font-bold text-4xl md:text-5xl leading-tight">
                Upto 50% OFF on Men's Wear
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
            <img
              src={women}
              className="w-[300px] md:w-[500px] lg:w-[600px] object-contain"
              alt="women"
            />
          </section>

          <section className="min-w-full flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-10">
            <div className="max-w-[600px] text-center md:text-left mt-6 md:mt-0 md:ms-[100px]">
              <h1 className="font-bold text-4xl md:text-5xl leading-tight">
                Upto 30% OFF on Women's Wear
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
            <img
              src={men}
              className="w-[300px] md:w-[500px] lg:w-[600px] object-contain"
              alt="men"
            />
          </section>

          <section className="min-w-full flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-10">
            <div className="max-w-[600px] text-center md:text-left mt-6 md:mt-0 md:ms-[100px]">
              <h1 className="font-bold text-4xl md:text-5xl leading-tight">
                Upto 70% OFF on All Products
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
            <img
              src={sale}
              className="w-[300px] md:w-[500px] lg:w-[600px] object-contain"
              alt="sale"
            />
          </section>
        </div>
      </div>
    </div>
  );
};

export default Hero;
