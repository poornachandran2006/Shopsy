import React from "react";

const Popup = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur z-50">
      <div className="bg-white rounded-lg p-8 min-w-[350px] relative shadow-2xl">
        <button
          className="absolute top-3 right-3 text-2xl text-gray-500 hover:text-black"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="font-semibold text-xl mb-6">Order Now</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full px-4 py-2 border rounded focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded focus:outline-none"
          />
          <input
            type="text"
            placeholder="Address"
            className="w-full px-4 py-2 border rounded focus:outline-none"
          />
          <button
            type="submit"
            className="w-full mt-2 bg-orange-400 hover:bg-orange-500 text-white font-semibold py-2 rounded transition"
          >
            Order Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Popup;
