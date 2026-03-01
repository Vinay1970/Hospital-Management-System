import { useState } from "react";
import { createContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const DoctorContext = createContext();

console.log("DoctorContextProvider render");

const DoctorContextProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [dToken, setDToken] = useState(localStorage.getItem("dToken") || "");
  const [appointments, setAppointments] = useState([]);
  const [dashData, setDashData] = useState(false);
  const [profileData, setPofileData] = useState(false)

  const getAppointments = async () => {
    console.log("dToken in getAppointments", dToken);
    try {
      console.log("dToken in getAppointments", dToken);
      const data = await axios.get(backendUrl + "/api/doctor/appointments", {
        headers: {
          Authorization: `Bearer ${dToken}`,
        },
      });
      console.log("data in getAppointments", data.data);

      if (data.data.success) {
        setAppointments(data.data.appointments);
        console.log("Appointments", data.data.appointments);
      } else {
        toast.error(data.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(data.message);
    }
  };

  const completeAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/complete-appointment",
        { appointmentId },
        {
          headers: {
            Authorization: `Bearer ${dToken}`,
          },
        },
      );

      if (data.success) {
        toast.success(data.message);
        getAppointments();
      } else {
        toast.error(data.message); // ✅ FIXED
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message); // ✅ FIXED
    }
  };

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/cancel-appointment",
        { appointmentId },
        {
          headers: {
            Authorization: `Bearer ${dToken}`,
          },
        },
      );

      if (data.success) {
        toast.success(data.message);
        getAppointments();
      } else {
        toast.error(data.message); // ✅ FIXED
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message); // ✅ FIXED
    }
  };

  const getDashData = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/doctor/dashboard", {
        headers: {
          Authorization: `Bearer ${dToken}`,
        },
      });
      console.log("data.success in Context", res.data);

      if (res.data.success) {
        setDashData(res.data.dashData);
        console.log("Data in DocDash", res.data.dashData);
      } else {
        toast.error(res.data.error);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message); // ✅ FIXED
    }
  };

  const getPofileData = async () => {
    try {
      const res = await axios.get(backendUrl + '/api/doctor/profile',{ headers: {Authorization: `Bearer ${dToken}`,
        },})
      if (res.data.success){
        setPofileData(res.data.profileData)
        console.log(res.data.profileData)
      }
    } catch (error) {
      console.log(error);
      toast.error(data.message);
    }
  }

  const value = {
    dToken,
    setDToken,
    backendUrl,
    getAppointments,
    appointments,
    setAppointments,
    completeAppointment,
    cancelAppointment,
    dashData,
    setDashData,
    getDashData,
    profileData,
    setPofileData,
    getPofileData,
  };

  return (
    <DoctorContext.Provider value={value}>
      {props.children}
    </DoctorContext.Provider>
  );
};

export default DoctorContextProvider;
