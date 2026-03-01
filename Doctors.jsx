import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { doctors } = useContext(AppContext);
  const speciality = useParams().speciality;

  const [showFilter, setShowFilter] = useState(false);

  const [filterDoc, setFilterDoc] = useState([]);

  console.log( "Speciality after usePrams() ",speciality);
  const navigate = useNavigate();

  const appyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      setFilterDoc(doctors);
    }
  };
console.log('Speciality after filter', speciality)
  useEffect(() => {
    appyFilter();
  }, [doctors, speciality]);

  return (
  <div className="w-full px-4 sm:px-8 lg:px-12 mt-10">

    {/* FILTER BUTTON (Mobile Only) */}
    <button
      className={`py-2 px-4 border rounded text-sm transition-all sm:hidden ${
        showFilter ? "bg-indigo-500 text-white" : ""
      }`}
      onClick={() => setShowFilter((prev) => !prev)}
    >
      Filters
    </button>

    <p className="text-gray-600 mt-4">
      Browse through the doctors specialist.
    </p>

    {/* MAIN LAYOUT */}
    <div className="flex flex-col sm:flex-row gap-8 mt-8">

      {/* FILTER SIDEBAR */}
      <div
        className={`flex flex-col gap-3 text-sm text-gray-600 sm:w-60 ${
          showFilter ? "flex" : "hidden sm:flex"
        }`}
      >
        {[
          "Cardiology",
          "Gyne",
          "Kidney",
          "Rheumotology",
          "Dental",
          "Neruo",
          "Spine",
          "Eyes",
          "Liver",
          "Medicine",
          "Radiology",
        ].map((item) => (
          <p
            key={item}
            onClick={() =>
              speciality === item
                ? navigate("/doctors")
                : navigate(`/doctors/${item}`)
            }
            className={`px-4 py-2 border rounded cursor-pointer transition-all ${
              speciality === item
                ? "bg-indigo-100 text-black"
                : "hover:bg-gray-100"
            }`}
          >
            {item}
          </p>
        ))}
      </div>

      {/* DOCTOR GRID */}
      <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">

        {filterDoc.map((item) => (
          <div
            key={item._id}
            onClick={() => navigate(`/appointment/${item._id}`)}
            className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-300 bg-white"
          >
            <img
              className="w-full h-48 object-cover bg-blue-50"
              src={item.image}
              alt=""
            />

            <div className="p-4">
              <div
                className={`flex items-center gap-2 text-sm ${
                  item.available ? "text-green-500" : "text-red-500"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    item.available ? "bg-green-500" : "bg-red-500"
                  }`}
                ></span>
                {item.available ? "Available" : "Not Available"}
              </div>

              <p className="text-gray-800 text-lg font-medium mt-2">
                {item.name}
              </p>

              <p className="text-gray-600 text-sm">
                {item.speciality}
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>
  </div>
);

};

export default Doctors;
