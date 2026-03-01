import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import {useNavigate} from 'react-router-dom'
const MyAppointments = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext);

  function loadScript(src) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  const [appointments, setAppointments] = useState([]);
  const months = [
    "Jan",
    "Fab",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const navigate = useNavigate()

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split("-");
    return (
      dateArray[0] + " " + months[Number(dateArray[1] - 1)] + " " + dateArray[2]
    );
  };
  const getUserAppointment = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/appointments", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setAppointments(data.appointments.reverse());
        console.log(data.appointments);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/cancel-appointment",
        { appointmentId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (data.success) {
        toast.success(data.message);
        getUserAppointment();
        getDoctorsData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const appointmentRazorpay = async (appointmentId) => {
    console.log("Clicked:", appointmentId);

    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/payment-razorpay",
        { appointmentId },
        {headers: {
            Authorization: `Bearer ${token}`,
          },
          
        },
      );

      console.log("Backend Response:", data); // 👈 ADD THIS

      if (data.success) {
        console.log("Calling initPay...");
        initPay(data.order);
      } else {
        console.log("Success false");
      }
    } catch (error) {
      console.log("Error:");
    }
  };

  const initPay = async (order) => {
    // 1️⃣ Load Razorpay Script
    const res = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js",
    );

    if (!res) {
      alert("Razorpay SDK failed to load.");
      return;
    }

    if (!window.Razorpay) {
      alert("Razorpay not available");
      return;
    }

    // 2️⃣ Configure Options AFTER script loads
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID, // also fix spelling here
      amount: order.amount,
      currency: order.currency,
      name: "Appointment Payment",
      description: "Appointment Payment",
      order_id: order.id,

      handler: async (response) => {
        console.log("Payment Success:", response);
        try {
          const {data} = await axios.post(backendUrl+'/api/user/veryfyRazorpay', response, {headers: {
            Authorization: `Bearer ${token}`,
          },})
          if (data.success) {
            getUserAppointment()
            navigate('/my-appointments')
          }
        } catch (error) {
          console.log(error)
          toast.error(error.message)
        }

      },
    };

    // 3️⃣ Open Razorpay
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  useEffect(() => {
    if (token) getUserAppointment();
  }, [token]);

  return (
  <div className="px-4 sm:px-8 lg:px-16 mt-10">

    <h2 className="text-xl font-semibold text-gray-800 border-b pb-4">
      My Appointments
    </h2>

    <div className="mt-8 space-y-6">
      {appointments.map((item) => (

        <div
          key={item._id}
          className="bg-white border rounded-xl shadow-sm p-6 
                     flex flex-col md:flex-row gap-6"
        >

          {/* Doctor Image */}
          <img
            className="w-full md:w-32 h-32 object-cover rounded-lg bg-indigo-50"
            src={item.docData?.image}
            alt=""
          />

          {/* Appointment Info */}
          <div className="flex-1 text-sm text-gray-600">

            <p className="text-lg font-semibold text-gray-800">
              {item.docData?.name}
            </p>

            <p className="mt-1">
              {item.docData?.speciality}
            </p>

            <p className="font-medium text-gray-700 mt-3">
              Address:
            </p>

            <p className="text-xs">
              {item.docData?.address?.line1}
            </p>
            <p className="text-xs">
              {item.docData?.address?.line2}
            </p>

            <p className="mt-3">
              <span className="font-medium text-gray-700">
                Date & Time:
              </span>{" "}
              {slotDateFormat(item.slotDate)} | {item.slotTime}
            </p>

          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 justify-center md:items-end">

            {!item.cancelled && !item.isCompleted && (
              <button
                onClick={() => cancelAppointment(item._id)}
                className="px-6 py-2 border rounded-lg text-sm 
                           hover:bg-red-500 hover:text-white 
                           transition-all duration-300"
              >
                Cancel Appointment
              </button>
            )}

            {!item.cancelled && item.payment && !item.isCompleted && (
              <button
                className="px-6 py-2 border border-green-500 text-green-600 
                           rounded-lg text-sm bg-green-50"
              >
                Paid
              </button>
            )}

            {!item.cancelled && !item.payment && !item.isCompleted && (
              <button
                onClick={() => appointmentRazorpay(item._id)}
                className="px-6 py-2 border rounded-lg text-sm 
                           hover:bg-indigo-500 hover:text-white 
                           transition-all duration-300"
              >
                Pay Online
              </button>
            )}

            {item.cancelled && !item.isCompleted && (
              <button
                disabled
                className="px-6 py-2 border border-red-500 text-red-500 
                           rounded-lg text-sm bg-red-50 cursor-not-allowed"
              >
                Appointment Cancelled
              </button>
            )}

            {item.isCompleted && (
              <button
                disabled
                className="px-6 py-2 border border-green-500 text-green-600 
                           rounded-lg text-sm bg-green-50 cursor-not-allowed"
              >
                Completed
              </button>
            )}

          </div>

        </div>

      ))}
    </div>

  </div>
);

};

export default MyAppointments;
