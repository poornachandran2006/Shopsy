import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Subscribe = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: false, mirror: true });
  }, []);

  return (
    <div
      className="relative w-full py-16 flex flex-col items-center justify-center overflow-hidden rounded-lg my-8"
      data-aos="zoom-in"
    >
      {/* --- Gradient and overlays --- */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(106deg, #FFA53C 0%, #FFBA63 40%, #FFC76A 60%, #FF922B 100%)",
        }}
      />
      <div className="absolute left-0 top-0 w-1/2 h-3/4 bg-[#ffa53c] opacity-30 rounded-full blur-3xl z-0"></div>
      <div className="absolute right-[-80px] top-[-30px] w-[300px] h-[200px] bg-[#ffe39e] opacity-50 rounded-full blur-[64px] z-0"></div>
      <div className="absolute left-[60%] top-1/2 w-1/4 h-[160px] bg-[#ffbc5e] opacity-25 rounded-full blur-2xl z-0"></div>
      <div className="absolute right-12 top-10 flex flex-col gap-3 opacity-50 z-0">
        {[...Array(6)].map((_, i) => (
          <span key={i} className="block w-2 h-2 bg-[#ffd679] rounded-full" />
        ))}
      </div>

      {/* --- Content --- */}
      <div className="relative z-20 flex flex-col items-center gap-8 w-full">
        <h1 className="text-white font-extrabold text-3xl md:text-4xl drop-shadow">
          Get Notified About New Products
        </h1>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-[40%] min-w-[300px] py-3 px-4 rounded bg-white shadow-md text-gray-700 text-lg focus:outline-none focus:border-none"
          data-aos="fade-up"
        />
      </div>
    </div>
  );
};

export default Subscribe;
