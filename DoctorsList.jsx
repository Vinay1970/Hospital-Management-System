import React, { useEffect } from "react";
import { useContext } from "react";
import { AdminContext } from "../../context/AdminContext";

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability } =
    useContext(AdminContext);

  useEffect(() => {
    if (aToken) {
      getAllDoctors();
    }
  }, [aToken]);

  return (
  <div className="m-4 sm:m-6 lg:m-8 max-h-[90vh] overflow-y-auto">
    <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold">
      All Doctors
    </h1>

    <div className="w-full flex flex-wrap gap-4 sm:gap-6 pt-5">
      {doctors.map((item, index) => (
        <div
          key={index}
          className="w-full sm:w-[48%] lg:w-[23%] 
                     border border-indigo-200 
                     rounded-xl overflow-hidden 
                     cursor-pointer group 
                     shadow-sm hover:shadow-lg 
                     transition-all duration-300"
        >
          <img
            className="bg-indigo-50 w-full h-52 sm:h-56 lg:h-60 
                       object-cover 
                       group-hover:bg-blue-400 
                       transition-all duration-500"
            src={item.image}
            alt=""
          />

          <div className="p-4">
            <p className="text-neutral-800 text-base sm:text-lg font-medium">
              {item.name}
            </p>

            <p className="text-zinc-600 text-sm sm:text-base">
              {item.speciality}
            </p>

            <div className="mt-3 flex items-center gap-2 text-sm">
              <input
                onChange={() => changeAvailability(item._id)}
                type="checkbox"
                checked={item.available}
                className="w-4 h-4 accent-indigo-600"
              />
              <p>Available</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

};

export default DoctorsList;
