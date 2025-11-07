import React, { useState } from "react";
import logo from "../../assets/logo.png";
import search from "../../assets/search_icon/search.png";
import cart from "../../assets/cart_icon/cart.png";
import lighbutton from "../../assets/website/light-mode-button.png";
import darkbutton from "../../assets/website/dark-mode-button.png";
import { FaCaretDown } from "react-icons/fa";

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  return (
    <>
      <nav>
        {/* upper navbar */}
        <div className="mx-auto flex justify-between bg-[#f7d6a3]">
          {/* logo and name */}
          <div className="font-bold flex gap-2 text-2xl items-center">
            <a href="#">
              <img src={logo} alt="logo" className="w-10" />
            </a>
            Shopsy
          </div>
          {/* search bar*/}
          <div className="flex items-center gap-2 justify-between h-12">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search"
                className="w-[200px] border border-gray-500 focus:outline-none focus:border-1 rounded-full transition-all duration-300 group-hover:w-[300px] px-2"
              />
              <img
                src={search}
                alt="search"
                className="w-6 absolute right-0 top-1 pe-2"
              />
            </div>
            {/* cart button */}
            <div>
              <img
                src={cart}
                alt="cart"
                className="w-10 ms-4 bg-white px-2 rounded-lg"
              />
            </div>
            {/* light/dark mode toggle button */}
            <div className="relative flex items-center h-12 w-12 mx-4">
              <img
                src={lighbutton}
                alt="lighbutton"
                className={`w-12 absolute z-10 cursor-pointer ${
                  isDark ? "hidden" : "block"
                }`}
                onClick={() => setIsDark(true)}
              />
              <img
                src={darkbutton}
                alt="darkbutton"
                className={`w-12 absolute cursor-pointer ${
                  isDark ? "block" : "hidden"
                }`}
                onClick={() => setIsDark(false)}
              />
            </div>
          </div>
        </div>
        {/* lower navbar */}
        <div className="shadow-lg">
          <ul className="mx-auto flex justify-center md:gap-8 py-2 text-md font-medium gap-6">
            <li>
              <a href="#" className="hover:text-orange-500">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500">
                Top Rated
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500">
                Kids Wear
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500">
                Mens Wear
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500">
                Electronics
              </a>
            </li>
            <li className="group relative">
              <a href="#" className="flex items-center gap-1">
                <p className="hover:text-orange-500">Trending</p>
                <FaCaretDown className="text-xl text-gray-400 mt-1 transition-all duration-300 group-hover:rotate-180" />
              </a>
              {/* dropdown menu */}
              <div className="hidden absolute -left-10 md:left-0 top-full pt-2 group-hover:block min-w-[180px] z-50">
                <div className="flex flex-col gap-2 shadow-lg p-2 bg-white rounded-lg">
                  <a href="#" className="hover:text-orange-500 px-2 py-1 hover:bg-gray-100 rounded">
                    Trending Products
                  </a>
                  <a href="#" className="hover:text-orange-500 px-2 py-1 hover:bg-gray-100 rounded">
                    Best Selling
                  </a>
                  <a href="#" className="hover:text-orange-500 px-2 py-1 hover:bg-gray-100 rounded">
                    Top Rated
                  </a>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;