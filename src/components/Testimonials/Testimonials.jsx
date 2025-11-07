import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const TestimonialData = [
  {
    id: 1,
    name: "Victor",
    text:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Satya Nadella",
    text:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Virat Kohli",
    text:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/104/104",
  },
  {
    id: 4,
    name: "Sachin Tendulkar",
    text:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/103/103",
  },
  {
    id: 5,
    name: "Elon Musk",
    text:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/105/105",
  },
  {
    id: 6,
    name: "Steve Jobs",
    text:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
    img: "https://picsum.photos/106/106",
  },
];

const CARDS_PER_SLIDE = 3;

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const numPages = Math.ceil(TestimonialData.length / CARDS_PER_SLIDE);

  useEffect(() => {
    AOS.init({ duration: 700, once: false, mirror: true });
  }, []);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % numPages);
    }, 5000);
    return () => clearInterval(interval);
  }, [numPages]);

  return (
    <div className="mt-8 w-full px-4">
      {/* Heading */}
      <div
        className="flex flex-col justify-center items-center mb-6"
        data-aos="fade-up"
      >
        <p className="text-orange-500">What our customers are saying</p>
        <h1 className="font-bold text-2xl">Testimonials</h1>
        <p className="text-gray-500 text-center">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Modi, laboriosam.
        </p>
      </div>

      {/* ===== Slider for Medium and Large Screens ===== */}
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${current * 100}%)`,
            }}
          >
            {/* Create slides, each containing 3 cards */}
            {Array.from({ length: numPages }).map((_, slideIdx) => (
              <div
                key={slideIdx}
                className="min-w-full flex justify-evenly gap-8 px-8"
              >
                {TestimonialData.slice(
                  slideIdx * CARDS_PER_SLIDE,
                  (slideIdx + 1) * CARDS_PER_SLIDE
                ).map((data) => (
                  <div
                    key={data.id}
                    className="bg-[#FFF6EA] w-[380px] min-h-[240px] rounded-2xl shadow-lg flex flex-col justify-between p-8 relative"
                    data-aos="zoom-in"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={data.img}
                        alt={data.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                      <span className="text-5xl text-gray-300 ml-auto mr-4">
                        &#10077;
                      </span>
                    </div>
                    <p className="text-gray-600 text-md mt-4">{data.text}</p>
                    <h3 className="font-bold text-xl mt-4">{data.name}</h3>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Dots for navigation */}
        <div className="flex justify-center gap-4 mt-6">
          {Array.from({ length: numPages }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full ${
                idx === current ? "bg-orange-400" : "bg-gray-300"
              } transition`}
              aria-label={`Show testimonials page ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* ===== Stacked Layout for Small Screens ===== */}
      <div className="flex flex-col items-center gap-10 md:hidden mt-8">
        {TestimonialData.map((data) => (
          <div
            key={data.id}
            className="bg-[#FFF6EA] w-[90%] sm:w-[80%] max-w-[380px] rounded-2xl shadow-lg flex flex-col justify-between p-6 relative"
            data-aos="zoom-in"
          >
            <div className="flex items-center gap-4">
              <img
                src={data.img}
                alt={data.name}
                className="w-20 h-20 rounded-full object-cover"
              />
              <span className="text-5xl text-gray-300 ml-auto mr-4">
                &#10077;
              </span>
            </div>
            <p className="text-gray-600 text-md mt-4 text-left">{data.text}</p>
            <h3 className="font-bold text-xl mt-4 text-left">{data.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
