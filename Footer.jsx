import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
  <div className="bg-gray-50 mt-20">

    <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-sm">

        {/* LEFT SECTION */}
        <div>
          <img className="mb-4 w-36" src={assets.logo} alt="" />
          <p className="text-gray-600 leading-6 max-w-md">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Reiciendis atque deleniti quibusdam ea nihil voluptatem
            culpa recusandae porro ad.
          </p>
        </div>

        {/* CENTER SECTION */}
        <div>
          <p className="text-lg font-semibold mb-4">Company</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="hover:text-black cursor-pointer">Home</li>
            <li className="hover:text-black cursor-pointer">About</li>
            <li className="hover:text-black cursor-pointer">Contact Us</li>
            <li className="hover:text-black cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* RIGHT SECTION */}
        <div>
          <p className="text-lg font-semibold mb-4">Get in Touch</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+91 8479723900</li>
            <li>support@prescripto.com</li>
          </ul>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="mt-10 border-t pt-6 text-center text-sm text-gray-500">
        © 2024 Prescripto. All rights reserved.
      </div>

    </div>
  </div>
);

};

export default Footer;
