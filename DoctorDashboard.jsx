import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import {assets} from '../../assets/assets'
const DoctorDashboard = () => {

  const {dToken, dashData, setDashData, getDashData, completeAppointment,cancelAppointment} = useContext(DoctorContext)
  console.log('dToken in dashboard', dToken);
  
  useEffect(()=>{
    if (dToken){
      getDashData();
    }
  },[dToken])

  console.log('dashData in dashboard',dashData);
  

  return (
  dashData && (
    <div className="p-4 sm:p-6 lg:p-8">

      {/* ===== STATS CARDS ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {/* Earnings */}
        <div className="flex items-center gap-4 bg-white p-5 rounded-xl 
                        border border-gray-200 shadow-sm 
                        hover:shadow-md hover:scale-105 
                        transition duration-300 cursor-pointer">

          <img className="w-12 sm:w-14" src={assets.earning_icon} alt="" />

          <div>
            <p className="text-lg sm:text-xl font-semibold text-gray-700">
              ₹ {dashData.earnings}
            </p>
            <p className="text-gray-400 text-sm">Earnings</p>
          </div>
        </div>

        {/* Appointments */}
        <div className="flex items-center gap-4 bg-white p-5 rounded-xl 
                        border border-gray-200 shadow-sm 
                        hover:shadow-md hover:scale-105 
                        transition duration-300 cursor-pointer">

          <img className="w-12 sm:w-14" src={assets.appointments_icon} alt="" />

          <div>
            <p className="text-lg sm:text-xl font-semibold text-gray-700">
              {dashData.appointments}
            </p>
            <p className="text-gray-400 text-sm">Appointments</p>
          </div>
        </div>

        {/* Patients */}
        <div className="flex items-center gap-4 bg-white p-5 rounded-xl 
                        border border-gray-200 shadow-sm 
                        hover:shadow-md hover:scale-105 
                        transition duration-300 cursor-pointer">

          <img className="w-12 sm:w-14" src={assets.patient_icon} alt="" />

          <div>
            <p className="text-lg sm:text-xl font-semibold text-gray-700">
              {dashData.patients}
            </p>
            <p className="text-gray-400 text-sm">Patients</p>
          </div>
        </div>

      </div>


      {/* ===== LATEST APPOINTMENTS ===== */}
      <div className="mt-10 bg-white rounded-xl shadow-sm border">

        <div className="px-5 py-4 border-b font-semibold text-gray-700">
          Latest Appointments
        </div>

        <div className="divide-y max-h-[60vh] overflow-y-auto">

          {dashData.latestAppointments.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 px-5 py-4 
                         hover:bg-gray-50 transition"
            >
              <img
                className="rounded-full w-10 h-10 object-cover"
                src={item.userData.image}
                alt=""
              />

              <div className="flex-1">
                <p className="text-gray-800 font-medium">
                  {item.userData.name}
                </p>
                <p className="text-gray-500 text-sm">
                  {item.slotDate} | {item.slotTime}
                </p>
              </div>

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
          ))}

        </div>
      </div>

    </div>
  )
);

}

export default DoctorDashboard