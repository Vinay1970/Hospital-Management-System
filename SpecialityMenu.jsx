import React from "react";
import { specialityData } from "../assets/assets";
import { Link } from "react-router-dom";

const SpecialityMenu = () => {
return (
  <div
    className="flex flex-col items-center gap-6 py-10 px-4 md:px-10 mt-6 text-gray-800 bg-indigo-100 rounded-3xl"
    id="speciality"
  >
    <h1 className="text-2xl sm:text-3xl font-semibold text-center">
      Find by Speciality
    </h1>

    <p className="max-w-xl text-center text-sm sm:text-base text-gray-600">
      Simply browse through our extensive list of trusted doctors and
      schedule your appointment hassle-free.
    </p>

    {/* Scroll Container */}
    <div className="flex gap-6 pt-6 w-full overflow-x-auto scrollbar-hide scroll-smooth px-2">

      {specialityData.map((item, index) => (
        <Link
          onClick={() => window.scrollTo(0, 0)}
          key={index}
          to={`/doctors/${item.speciality}`}
          className="flex flex-col items-center text-sm cursor-pointer shrink-0 hover:-translate-y-2 transition-transform duration-300"
        >
          <img
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shadow-md"
            src={item.image}
            alt=""
          />
          <p className="mt-3 font-medium text-gray-700">
            {item.speciality}
          </p>
        </Link>
      ))}

    </div>
  </div>
);
}
export default SpecialityMenu;
