import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();

  const [relDoc, setRelDoc] = useState([]);

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter(
        (doc) => doc.speciality === speciality && doc._id != docId,
      );
      setRelDoc(doctorsData);
    }
  }, [doctors, speciality, docId]);

  return (
  <div className="my-20 px-4 sm:px-8 lg:px-12">

    {/* TITLE SECTION */}
    <div className="text-center">
      <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800">
        Related Doctors
      </h1>
      <p className="mt-3 text-sm text-gray-600 max-w-xl mx-auto">
        Simply browse through our extensive list of trusted doctors.
      </p>
    </div>

    {/* DOCTORS GRID */}
    <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
      {relDoc.slice(0, 5).map((item) => (
        <div
          key={item._id}
          onClick={() => {
            navigate(`/appointment/${item._id}`);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer 
                     hover:-translate-y-2 hover:shadow-lg transition-all duration-300 bg-white"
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

    {/* BUTTON */}
    <div className="text-center mt-12">
      <button
        onClick={() => {
          navigate("/doctors");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="bg-blue-50 text-gray-700 px-8 py-3 rounded-full 
                   hover:bg-blue-100 transition-all"
      >
        More Doctors
      </button>
    </div>

  </div>
);

};

export default RelatedDoctors;
