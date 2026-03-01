import React from "react";
import { useContext } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { useEffect } from "react";
import { AppContext } from "../../context/AppContext";
import assets from "../../assets/assets";

const DoctorAppointments = () => {
  const {
    dToken,
    appointments,
    getAppointments,
    completeAppointment,
    cancelAppointment,
  } = useContext(DoctorContext);
  const { calculateAge } = useContext(AppContext);
  console.log("dToken in doctor appointments", dToken);
  
  useEffect(() => {
    if (dToken) {
      getAppointments();
    }
  }, [dToken]);

  return (
  <div className="w-full max-w-7xl mx-auto p-4 sm:p-6">
    <p className="mb-4 text-lg sm:text-xl font-semibold">
      All Appointments
    </p>

    <div className="bg-white border rounded-lg text-sm 
                    max-h-[80vh] min-h-[50vh] overflow-y-auto shadow-sm">

      {/* Header - Hidden on Mobile */}
      <div className="hidden sm:grid 
                      grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] 
                      py-3 px-6 border-b bg-gray-50 font-medium text-gray-600">
        <p>#</p>
        <p>Patient</p>
        <p>Payment</p>
        <p>Age</p>
        <p>Date & Time</p>
        <p>Fees</p>
        <p>Action</p>
      </div>

      {appointments.map((item, index) => (
        <div
          key={index}
          className="flex flex-col sm:grid 
                     sm:grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr]
                     gap-3 sm:gap-1 
                     py-4 px-4 sm:px-6 
                     border-b hover:bg-gray-50 
                     text-gray-600 text-sm sm:text-base"
        >
          {/* Index */}
          <p className="hidden sm:block">{index + 1}</p>

          {/* Patient */}
          <div className="flex items-center gap-3">
            <img
              className="w-10 h-10 rounded-full object-cover"
              src={item.userData.image}
              alt=""
            />
            <p className="font-medium">{item.userData.name}</p>
          </div>

          {/* Payment */}
          <div>
            <p className={`text-xs inline-block px-3 py-1 rounded-full border 
              ${item.payment 
                ? "border-green-500 text-green-600 bg-green-50"
                : "border-yellow-500 text-yellow-600 bg-yellow-50"}`}>
              {item.payment ? "Online" : "Cash"}
            </p>
          </div>

          {/* Age */}
          <p className="hidden sm:block">
            {calculateAge(item.userData.dob)}
          </p>

          {/* Date & Time */}
          <p>
            {item.slotDate} | {item.slotTime}
          </p>

          {/* Fees */}
          <p className="font-medium text-gray-800">
            ₹ {item.amount}
          </p>

          {/* Actions */}
          <div>
            {item.cancelled ? (
              <p className="text-red-500 text-xs font-semibold">
                Cancelled
              </p>
            ) : item.isCompleted ? (
              <p className="text-green-500 text-xs font-semibold">
                Completed
              </p>
            ) : (
              <div className="flex gap-3">
                <img
                  className="w-8 cursor-pointer hover:scale-110 transition"
                  onClick={() => cancelAppointment(item._id)}
                  src={assets.cancel_icon}
                  alt=""
                />
                <img
                  className="w-8 cursor-pointer hover:scale-110 transition"
                  onClick={() => completeAppointment(item._id)}
                  src={assets.check_icon}
                  alt=""
                />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

};


export default DoctorAppointments;
