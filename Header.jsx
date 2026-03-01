import React from "react";
import { assets } from "../assets/assets";
import { useBlocker } from "react-router-dom";

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-indigo-400 rounded-3xl px-6 md:px-12 py-10 md:py-16 gap-10">

      {/* LEFT SIDE */}
      <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-6">

        <p className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold leading-tight">
          Book Appointment <br /> With Trusted Doctors
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 text-white text-sm sm:text-base">

          <img
            className="w-20 sm:w-24 rounded-full"
            src={assets.teamdoc2}
            alt=""
          />

          <p className="max-w-md">
            Simply browse through our extensive list of doctors and
            schedule your appointments hassle-free.
          </p>
        </div>

        <a
          href="/specialty"
          className="flex items-center gap-2 bg-white px-6 py-3 rounded-full text-gray-700 font-medium hover:scale-105 transition-transform duration-300"
        >
          Book Appointment
          <img
            className="w-4"
            src={assets.right_arrow_icon}
            alt=""
          />
        </a>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex justify-center relative">

        <img
          className="w-72 sm:w-80 md:w-96 object-contain"
          src={assets.grpdoc3}
          alt=""
        />

      </div>
    </div>
  );
};


export default Header;
