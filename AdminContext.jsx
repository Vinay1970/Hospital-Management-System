import axios from "axios";
// import { useState, createContext } from "react";
import { useState, createContext, useMemo, useCallback } from "react";

import { toast } from "react-toastify";


export const AdminContext = createContext({
  aToken: "",
  setAToken: () => {},
  backendUrl: "",
});

const AdminContextProvider = (props) => {
  const [aToken, setAToken] = useState(localStorage.getItem("aToken") || "");
  // const [aToken, setAToken] = useState(localStorage.getItem("aToken") ? localStorage.getItem(aToken): "");
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([])
  const [dashData, setDashData] = useState(false)

  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  
  console.log("AdminContextProvider rendering");

  const getAllDoctors = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/all-doctors",
        {},
        {
          headers: {
            Authorization: `Bearer ${aToken}`,
            "Content-Type": "multipart/form-data",
          },
        },
      );
      if (data.success) {
        setDoctors(data.doctors);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const changeAvailability = async (docId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/change-availability",
        { docId },
        {
          headers: {
            Authorization: `Bearer ${aToken}`,
            "Content-Type": "application/json",
          },
        },
      );
      if (data.success) {
        toast.success(data.message);
        getAllDoctors(); // refresh list
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

const getAllAppointments = useCallback(async () => {
  try {
    const { data } = await axios.get(
      backendUrl + "/api/admin/appointments",
      {
        headers: {
          Authorization: `Bearer ${aToken}`,
        },
      }
    );

    if (data.success) {
      setAppointments(data.appointments);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.message);
  }
}, [aToken]);


  const appointmentCancel = async (appointmentId) => {
    try {
     const {data} = await axios.post(backendUrl+'/api/admin/cancel-appointment', {appointmentId}, {
        headers: {
          Authorization: `Bearer ${aToken}`,
        },})
      if (data.success) {
        toast.success(data.message)
        getAllAppointments()
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }

const getDashData = async () => {
  try {
    const {data} = await axios.get(backendUrl+'/api/admin/dashboard',{headers: {
          Authorization: `Bearer ${aToken}`,
        },})
    if (data.success){
      setDashData(data.dashData)
      console.log('Dash Data', data.dashData)
    } else {
      toast.error(data.message)
    }
  } catch (error) {
    toast.error(error.message);
  }
}

const value = useMemo(() => ({
  aToken,
  setAToken,
  backendUrl,
  doctors,
  getAllDoctors,
  changeAvailability,
  appointments,
  setAppointments,
  getAllAppointments,
  appointmentCancel,
  getDashData,dashData,
  setDashData,
}), [
  aToken,
  doctors,
  appointments,
  getAllDoctors,
  changeAvailability,
  getAllAppointments,
  appointmentCancel,
  getDashData,dashData,
]);

  return (
    <AdminContext.Provider value={value}>
      {props.children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
