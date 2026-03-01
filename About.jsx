import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
  <div className="px-4 sm:px-8 lg:px-16">

    {/* ABOUT TITLE */}
    <div className="text-center text-2xl sm:text-3xl pt-16 text-gray-500">
      <p>
        ABOUT <span className="text-gray-700 font-semibold">US</span>
      </p>
    </div>

    {/* ABOUT SECTION */}
    <div className="flex flex-col md:flex-row items-center gap-10 my-12">

      <img
        className="w-full md:w-1/2 max-w-md rounded-lg"
        src={assets.teamdoc2}
        alt=""
      />

      <div className="flex flex-col justify-center gap-6 md:w-1/2 text-sm text-gray-600">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Commodi at necessitatibus architecto voluptatibus, nesciunt
          quam culpa aliquam unde.
        </p>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Fuga hic natus repellendus officia facilis.
        </p>

        <b className="text-gray-800 text-base">Our Vision</b>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Adipisci iste hic laudantium sint molestiae ratione fuga.
        </p>
      </div>

    </div>

    {/* WHY CHOOSE US TITLE */}
    <div className="text-center text-xl sm:text-2xl my-10 text-gray-500">
      <p>
        WHY <span className="text-gray-700 font-semibold">CHOOSE US</span>
      </p>
    </div>

    {/* CARDS SECTION */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">

      <div className="border rounded-lg px-8 py-10 flex flex-col gap-4 text-[15px] text-gray-600 
                      hover:bg-blue-500 hover:text-white transition-all duration-300 cursor-pointer">
        <b className="text-base">Efficiency</b>
        <p>
          Streamlined appointment scheduling that fits into your lifestyle.
        </p>
      </div>

      <div className="border rounded-lg px-8 py-10 flex flex-col gap-4 text-[15px] text-gray-600 
                      hover:bg-blue-500 hover:text-white transition-all duration-300 cursor-pointer">
        <b className="text-base">Convenience</b>
        <p>
          Access to a network of trusted healthcare professionals in your area.
        </p>
      </div>

      <div className="border rounded-lg px-8 py-10 flex flex-col gap-4 text-[15px] text-gray-600 
                      hover:bg-blue-500 hover:text-white transition-all duration-300 cursor-pointer">
        <b className="text-base">Personalization</b>
        <p>
          Tailored recommendations and reminders to help you stay on top of your health.
        </p>
      </div>

    </div>

  </div>
);

};

export default About;
