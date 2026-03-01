import React from "react";
import { useContext } from "react";
import { AdminContext } from "../../context/AdminContext";
import { useEffect , useRef} from "react";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets"

const AllAppointments = () => {
  const { aToken, appointments, getAllAppointments, appointmentCancel} = useContext(AdminContext);

  const hasFetched = useRef(false)

  const {calculateAge}= useContext(AppContext)

  useEffect(() => {
    console.log("AllAppointments mounted", appointments);
    // if (!aToken || hasFetched.current) return ()=>{
        console.log("AllAppointments unmounted");
    // };
    if (aToken && appointments.length === 0) {
      // hasFetched.current = true
      getAllAppointments();
      
    }
  }, [aToken]);

 return (
  <div className="w-full max-w-7xl p-4 sm:p-6">
    
    <p className="mb-4 text-lg sm:text-xl font-semibold">
      All Appointments
    </p>

    <div className="
      bg-white 
      border 
      rounded-xl 
      shadow-sm 
      text-sm 
      max-h-[85vh] 
      overflow-y-auto
    ">

      {/* ===== TABLE HEADER (Hidden on Mobile) ===== */}
      <div className="
        hidden md:grid 
        grid-cols-[0.5fr_2.5fr_1fr_2fr_2.5fr_1fr_1fr] 
        py-3 px-6 
        border-b 
        bg-gray-50 
        font-medium
      ">
        <p>#</p>
        <p>Patient</p>
        <p>Age</p>
        <p>Date & Time</p>
        <p>Doctor</p>
        <p>Fees</p>
        <p>Action</p>
      </div>

      {/* ===== APPOINTMENT LIST ===== */}
      {appointments.map((item, index) => (
        <div
          key={index}
          className="
            border-b 
            p-4 md:px-6 md:py-3
          "
        >

          {/* ===== MOBILE CARD VIEW ===== */}
          <div className="md:hidden space-y-3">

            {/* Patient */}
            <div className="flex items-center gap-3">
              <img
                src={item.userData.image}
                alt=""
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium">{item.userData.name}</p>
                <p className="text-xs text-gray-500">
                  Age: {calculateAge(item.userData.dob)}
                </p>
              </div>
            </div>

            {/* Date */}
            <p className="text-sm">
              <span className="font-medium">Date:</span>{" "}
              {item.slotDate} | {item.slotTime}
            </p>

            {/* Doctor */}
            <div className="flex items-center gap-2">
              <img
                src={item.docData.image}
                alt=""
                className="w-8 h-8 rounded-full bg-gray-200 object-cover"
              />
              <p>{item.docData.name}</p>
            </div>

            {/* Fees & Action */}
            <div className="flex justify-between items-center">
              <p className="font-medium">₹{item.amount}</p>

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
          </div>

          {/* ===== DESKTOP TABLE VIEW ===== */}
          <div className="
            hidden md:grid 
            grid-cols-[0.5fr_2.5fr_1fr_2fr_2.5fr_1fr_1fr] 
            items-center
          ">

            <p>{index + 1}</p>

            <div className="flex items-center gap-2">
              <img
                src={item.userData.image}
                alt=""
                className="w-8 h-8 rounded-full object-cover"
              />
              <p>{item.userData.name}</p>
            </div>

            <p>{calculateAge(item.userData.dob)}</p>

            <p>
              {item.slotDate} | {item.slotTime}
            </p>

            <div className="flex items-center gap-2">
              <img
                src={item.docData.image}
                alt=""
                className="w-8 h-8 rounded-full bg-gray-200 object-cover"
              />
              <p>{item.docData.name}</p>
            </div>

            <p>₹{item.amount}</p>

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

        </div>
      ))}

    </div>
  </div>
);

};

export default AllAppointments;
