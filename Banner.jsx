import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const navigate = useNavigate();

  return (
  <div className="flex flex-col md:flex-row items-center justify-between bg-indigo-400 rounded-3xl px-6 sm:px-10 md:px-14 py-10 md:py-16 my-16 md:mx-10 gap-8">

    {/* LEFT SIDE */}
    <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">

      <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight">
        <p>Book Appointment</p>
        <p className="mt-3">With 100+ Trusted Doctors</p>
      </div>

      <button
        onClick={() => {
          navigate("/login");
          window.scrollTo(0, 0);
        }}
        className="bg-white text-gray-900 px-8 py-3 rounded-full mt-8 text-sm sm:text-base font-medium hover:scale-105 transition-transform duration-300 shadow-md"
      >
        Create Account
      </button>

    </div>

    {/* RIGHT SIDE */}
    <div className="flex-1 flex justify-center md:justify-end">

      <img
        className="w-64 sm:w-72 md:w-80 lg:w-96 object-contain"
        src={assets.doc11}
        alt=""
      />

    </div>

  </div>
);

};

export default Banner;
