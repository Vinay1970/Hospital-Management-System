import React from "react";
import { useContext } from "react";
import { AdminContext } from "../../context/AdminContext";
import { useEffect } from "react";
import { assets } from "../../assets/assets";

const Dashboard = () => {
  const { aToken, getDashData, appointmentCancel, dashData } =
    useContext(AdminContext);

  useEffect(() => {
    if (aToken) {
      getDashData();
    }
  }, [aToken]);

  return (
  dashData && (
    <div className="p-4 sm:p-6 md:p-8">

      {/* ================= DASHBOARD CARDS ================= */}
      <div className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        lg:grid-cols-3 
        gap-6
      ">

        {/* Doctors */}
        <div className="
          flex items-center gap-4 
          bg-white 
          p-5 
          rounded-xl 
          border 
          shadow-sm
          hover:shadow-md 
          hover:scale-[1.02] 
          transition-all 
          cursor-pointer
        ">
          <img className="w-12 sm:w-14" src={assets.doctor_icon} alt="" />

          <div>
            <p className="text-xl font-semibold text-gray-700">
              {dashData.doctors}
            </p>
            <p className="text-gray-500 text-sm">Doctors</p>
          </div>
        </div>

        {/* Appointments */}
        <div className="
          flex items-center gap-4 
          bg-white 
          p-5 
          rounded-xl 
          border 
          shadow-sm
          hover:shadow-md 
          hover:scale-[1.02] 
          transition-all 
          cursor-pointer
        ">
          <img className="w-12 sm:w-14" src={assets.appointments_icon} alt="" />

          <div>
            <p className="text-xl font-semibold text-gray-700">
              {dashData.appointments}
            </p>
            <p className="text-gray-500 text-sm">Appointments</p>
          </div>
        </div>

        {/* Patients */}
        <div className="
          flex items-center gap-4 
          bg-white 
          p-5 
          rounded-xl 
          border 
          shadow-sm
          hover:shadow-md 
          hover:scale-[1.02] 
          transition-all 
          cursor-pointer
        ">
          <img className="w-12 sm:w-14" src={assets.patient_icon} alt="" />

          <div>
            <p className="text-xl font-semibold text-gray-700">
              {dashData.patients}
            </p>
            <p className="text-gray-500 text-sm">Patients</p>
          </div>
        </div>
      </div>

      {/* ================= LATEST BOOKINGS ================= */}
      <div className="mt-10 bg-white rounded-xl shadow-sm border">

        <div className="
          flex items-center gap-3 
          px-5 py-4 
          border-b 
          bg-gray-50 
          rounded-t-xl
        ">
          <img className="w-8" src={assets.list_icon} alt="" />
          <p className="font-semibold text-gray-700">
            Latest Bookings
          </p>
        </div>

        <div>
          {dashData.latestAppointment.map((item, index) => (
            <div
              key={index}
              className="
                flex items-center 
                px-5 py-4 
                gap-4 
                hover:bg-gray-50 
                transition-all
                border-b last:border-none
              "
            >
              <img
                className="rounded-full w-10 h-10 object-cover"
                src={item.docData.image}
                alt=""
              />

              <div className="flex-1 text-sm">
                <p className="text-gray-800 font-medium">
                  {item.docData.name}
                </p>
                <p className="text-gray-500">
                  {item.slotDate}
                </p>
              </div>

              {item.cancelled ? (
                <img
                  className="w-6"
                  src={assets.canceled_icon}
                  alt=""
                />
              ) : item.isCompleted ? (
                <p className="text-green-500 text-xs font-medium">
                  Completed
                </p>
              ) : (
                <img
                  onClick={() => appointmentCancel(item._id)}
                  className="w-6 cursor-pointer"
                  src={assets.cancel_icon}
                  alt=""
                />
              )}
            </div>
          ))}
        </div>

      </div>

    </div>
  )
);

};

export default Dashboard;
