import React from "react";
import { assets } from "../assets/assets";

const Contact = () => {
  return (
  <div className="px-4 sm:px-8 lg:px-16">

    {/* TITLE */}
    <div className="text-center pt-16">
      <h1 className="text-2xl sm:text-3xl text-gray-600">
        CONTACT <span className="text-gray-800 font-semibold">US</span>
      </h1>
    </div>

    {/* CONTENT */}
    <div className="flex flex-col md:flex-row items-center gap-12 my-14 mb-24">

      {/* IMAGE */}
      <img
        className="w-full md:w-1/2 max-w-md rounded-lg"
        src={assets.grpdoc3}
        alt=""
      />

      {/* INFO */}
      <div className="flex flex-col justify-center gap-6 text-sm">

        <div>
          <p className="font-semibold text-lg text-gray-700">
            OUR OFFICE
          </p>
          <p className="text-gray-500 mt-2 leading-relaxed">
            Sector 6 Dwarka <br />
            New Delhi 110075 India
          </p>
        </div>

        <div>
          <p className="text-gray-500 leading-relaxed">
            Tel: 9889293498 <br />
            Email: support@prescripto.com
          </p>
        </div>

        <div>
          <p className="font-semibold text-lg text-gray-700">
            CAREERS AT PRESCRIPTO
          </p>
          <p className="text-gray-500 mt-2">
            Learn more about our teams and job openings.
          </p>
        </div>

        <button className="w-fit border border-black px-6 py-3 text-sm 
                           hover:bg-black hover:text-white 
                           transition-all duration-300 rounded-md">
          Explore Jobs
        </button>

      </div>
    </div>

  </div>
);
};

export default Contact;
