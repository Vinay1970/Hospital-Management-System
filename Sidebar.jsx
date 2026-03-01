import React, { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { DoctorContext } from "../context/DoctorContext";
const Sidebar = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  return (
    <div className="
  h-screen 
  bg-white 
  border-r 
  w-16 sm:w-20 md:w-64
  transition-all duration-300
">

      {aToken && (
        <ul className="text-gray-600 mt-5 space-y-1">
          <NavLink
            className={({ isActive }) =>
  `flex items-center gap-3 
   py-3 px-4 
   md:px-8 
   cursor-pointer 
   transition-all duration-200
   hover:bg-gray-100
   ${
     isActive
       ? "bg-amber-500 border-r-4 border-blue-400 text-white"
       : "text-gray-600"
   }`
}

            to="/admin-dashboard"
          >
            <img className="w-5 h-5 shrink-0 mx-auto md:mx-0" src={assets.home_icon} alt="" />
            <p className="hidden md:block">Dashboard</p>
          </NavLink>

          <NavLink
            className={({ isActive }) =>
  `flex items-center gap-3 
   py-3 px-4 
   md:px-8 
   cursor-pointer 
   transition-all duration-200
   hover:bg-gray-100
   ${
     isActive
       ? "bg-amber-500 border-r-4 border-blue-400 text-white"
       : "text-gray-600"
   }`
}

            to={"/all-appointment"}
          >
            <img className="w-5 h-5 shrink-0 mx-auto md:mx-0" src={assets.appointment_icon} alt="" />
            <p className="hidden md:block">All Apointments</p>
          </NavLink>

          <NavLink
            className={({ isActive }) =>
  `flex items-center gap-3 
   py-3 px-4 
   md:px-8 
   cursor-pointer 
   transition-all duration-200
   hover:bg-gray-100
   ${
     isActive
       ? "bg-amber-500 border-r-4 border-blue-400 text-white"
       : "text-gray-600"
   }`
}

            to={"/add-doctors"}
          >
            <img className="w-5 h-5 shrink-0 mx-auto md:mx-0" src={assets.add_icon} alt="" />
            <p className="hidden md:block">Add Doctor</p>
          </NavLink>

          <NavLink
            className={({ isActive }) =>
  `flex items-center gap-3 
   py-3 px-4 
   md:px-8 
   cursor-pointer 
   transition-all duration-200
   hover:bg-gray-100
   ${
     isActive
       ? "bg-amber-500 border-r-4 border-blue-400 text-white"
       : "text-gray-600"
   }`
}

            to={"/doctor-list"}
          >
            <img className="w-5 h-5 shrink-0 mx-auto md:mx-0" src={assets.people_icon} alt="" />
            <p className="hidden md:block">Doctors List</p>
          </NavLink>
        </ul>
      )}

    {dToken && (
        <ul className="text-gray-600 mt-5 space-y-1">
          <NavLink
            className={({ isActive }) =>
  `flex items-center gap-3 
   py-3 px-4 
   md:px-8 
   cursor-pointer 
   transition-all duration-200
   hover:bg-gray-100
   ${
     isActive
       ? "bg-amber-500 border-r-4 border-blue-400 text-white"
       : "text-gray-600"
   }`
}

            to="/doctor-dashboard"
          >
            <img className="w-5 h-5 shrink-0 mx-auto md:mx-0" src={assets.home_icon} alt="" />
            <p className="hidden md:block">Dashboard</p>
          </NavLink>

          <NavLink
            className={({ isActive }) =>
  `flex items-center gap-3 
   py-3 px-4 
   md:px-8 
   cursor-pointer 
   transition-all duration-200
   hover:bg-gray-100
   ${
     isActive
       ? "bg-amber-500 border-r-4 border-blue-400 text-white"
       : "text-gray-600"
   }`
}

            to={"/doctor-appointments"}
          >
            <img className="w-5 h-5 shrink-0 mx-auto md:mx-0" src={assets.appointment_icon} alt="" />
            <p className="hidden md:block">Apointments</p>
          </NavLink>

          <NavLink
            className={({ isActive }) =>
  `flex items-center gap-3 
   py-3 px-4 
   md:px-8 
   cursor-pointer 
   transition-all duration-200
   hover:bg-gray-100
   ${
     isActive
       ? "bg-amber-500 border-r-4 border-blue-400 text-white"
       : "text-gray-600"
   }`
}

            to={"/doctor-profile"}
          >
            <img className="w-5 h-5 shrink-0 mx-auto md:mx-0" src={assets.people_icon} alt="" />
            <p className="hidden md:block">Profile</p>
          </NavLink>
        </ul>
      )}

    </div>
  );
};

export default Sidebar;
