import React, { useState } from "react";
import logo from "../../assets/logo.png";
import search from "../../assets/search_icon/search.png";
import cart from "../../assets/cart_icon/cart.png";
import lighbutton from "../../assets/website/light-mode-button.png";
import darkbutton from "../../assets/website/dark-mode-button.png";
import { FaCaretDown, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="w-full shadow-md">
        {/* ===== Upper Navbar ===== */}
        <div className="bg-[#f7d6a3] flex flex-wrap items-center justify-between px-4 py-2 md:px-8">
          {/* Logo */}
          <div className="flex items-center gap-2 text-2xl font-bold">
            <a href="#">
              <img src={logo} alt="logo" className="w-10" />
            </a>
            <span>Shopsy</span>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              className="text-2xl text-gray-700"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {/* Search + Icons (hidden on mobile, visible on md+) */}
          <div className="hidden md:flex items-center gap-4">
            {/* Search Bar */}
            <div className="relative group">
              <input
                type="text"
                placeholder="Search"
                className="w-[200px] border border-gray-500 rounded-full px-3 py-1 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-300 group-hover:w-[300px]"
              />
              <img
                src={search}
                alt="search"
                className="w-5 absolute right-3 top-2 opacity-70"
              />
            </div>

            {/* Cart */}
            <div>
              <img
                src={cart}
                alt="cart"
                className="w-10 bg-white px-2 py-1 rounded-lg"
              />
            </div>

            {/* Theme Toggle */}
            <div className="relative h-12 w-12 flex items-center justify-center">
              <img
                src={lighbutton}
                alt="light"
                className={`w-10 cursor-pointer ${
                  isDark ? "hidden" : "block"
                }`}
                onClick={() => setIsDark(true)}
              />
              <img
                src={darkbutton}
                alt="dark"
                className={`w-10 cursor-pointer ${
                  isDark ? "block" : "hidden"
                }`}
                onClick={() => setIsDark(false)}
              />
            </div>
          </div>
        </div>

        {/* ===== Lower Navbar (Main Links) ===== */}
        <div
          className={`${
            menuOpen ? "block" : "hidden"
          } md:block bg-white shadow-inner transition-all duration-300`}
        >
          <ul className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 py-4 text-md font-medium overflow-x-auto whitespace-nowrap">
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

            {/* Dropdown Section */}
            <li className="group relative">
              <a href="#" className="flex items-center gap-1">
                <p className="hover:text-orange-500">Trending</p>
                <FaCaretDown className="text-xl text-gray-400 mt-1 transition-all duration-300 group-hover:rotate-180" />
              </a>
              <div className="hidden md:absolute md:left-0 top-full pt-2 group-hover:block z-50">
                <div className="flex flex-col gap-2 shadow-lg p-2 bg-white rounded-lg">
                  <a
                    href="#"
                    className="hover:text-orange-500 px-2 py-1 hover:bg-gray-100 rounded"
                  >
                    Trending Products
                  </a>
                  <a
                    href="#"
                    className="hover:text-orange-500 px-2 py-1 hover:bg-gray-100 rounded"
                  >
                    Best Selling
                  </a>
                  <a
                    href="#"
                    className="hover:text-orange-500 px-2 py-1 hover:bg-gray-100 rounded"
                  >
                    Top Rated
                  </a>
                </div>
              </div>
            </li>

            {/* Mobile Only Search + Icons */}
            <div className="md:hidden flex flex-col gap-4 mt-4 items-center">
              {/* Search */}
              <div className="relative group w-[90%] max-w-[320px]">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full border border-gray-500 rounded-full px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <img
                  src={search}
                  alt="search"
                  className="w-5 absolute right-3 top-2 opacity-70"
                />
              </div>

              {/* Cart & Theme Toggle */}
              <div className="flex gap-6">
                <img
                  src={cart}
                  alt="cart"
                  className="w-10 bg-white px-2 py-1 rounded-lg"
                />
                <img
                  src={isDark ? darkbutton : lighbutton}
                  alt="mode"
                  className="w-10 cursor-pointer"
                  onClick={() => setIsDark(!isDark)}
                />
              </div>
            </div>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
