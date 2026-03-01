import React, { useContext, useEffect, useState } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const DoctorProfile = () => {
  const {dToken,  profileData,
    setPofileData,
    getPofileData,
    backendUrl,} = useContext(DoctorContext)
  const [isEdit, setIsEdit] = useState(false) 

  const updateProfile = async () => {
    try {
      const updateData ={
        degree : profileData.degree,
        speciality : profileData.speciality,
        experience : profileData.experience,
        about : profileData.about,
        address : profileData.address,
        fees : profileData.fees,
        available : profileData.available,

      }
      console.log('backendUrl',backendUrl);
      
      const res = await axios.post(backendUrl + '/api/doctor/update-profile',updateData, { headers: {Authorization: `Bearer ${dToken}`,
        },})
        if(res.data.success){
          toast.success(res.data.message)
          setIsEdit(false)
          getPofileData()
        } else {
          toast.error(res.data.message)
        }
    } catch (error) {
      toast.error(error.message)
      console.log(error);
      
    }
  }
  useEffect(()=>{
    if(dToken){
      getPofileData()
    }
  },[dToken])

  return (
  profileData && (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row gap-6">

        {/* ===== Profile Image ===== */}
        <div>
          <img
            className="w-full sm:max-w-xs rounded-xl object-cover bg-blue-400/80"
            src={profileData.image}
            alt=""
          />
        </div>

        {/* ===== Profile Details ===== */}
        <div className="flex-1 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

          {/* Name */}
          <p className="text-2xl sm:text-3xl font-semibold text-gray-700">
            {profileData.name}
          </p>

          {/* Degree + Speciality */}
          <p className="mt-2 text-gray-600">
            {isEdit ? (
              <>
                <input
                  type="text"
                  className="border px-2 py-1 rounded mr-2 text-sm"
                  value={profileData.degree}
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      degree: e.target.value,
                    }))
                  }
                />
                -
                <input
                  type="text"
                  className="border px-2 py-1 rounded ml-2 text-sm"
                  value={profileData.speciality}
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      speciality: e.target.value,
                    }))
                  }
                />
              </>
            ) : (
              `${profileData.degree} - ${profileData.speciality}`
            )}
          </p>

          {/* Experience */}
          <div className="mt-3">
            <span className="text-sm bg-gray-100 px-3 py-1 rounded-full border">
              {isEdit ? (
                <input
                  type="number"
                  className="w-16 border px-1 py-0.5 rounded text-sm"
                  value={profileData.experience}
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      experience: e.target.value,
                    }))
                  }
                />
              ) : (
                profileData.experience
              )}{" "}
              Years Experience
            </span>
          </div>

          {/* About */}
          <div className="mt-4">
            <p className="font-medium text-gray-800">About</p>
            {isEdit ? (
              <textarea
                className="w-full border rounded p-2 text-sm mt-1"
                rows="3"
                value={profileData.about}
                onChange={(e) =>
                  setProfileData((prev) => ({
                    ...prev,
                    about: e.target.value,
                  }))
                }
              />
            ) : (
              <p className="text-gray-600 text-sm mt-1 max-w-xl">
                {profileData.about}
              </p>
            )}
          </div>

          {/* Fees */}
          <p className="mt-4 font-medium text-gray-700">
            Appointment Fees:{" "}
            <span className="text-gray-900">
              ₹{" "}
              {isEdit ? (
                <input
                  type="number"
                  className="border px-2 py-1 rounded text-sm w-24"
                  value={profileData.fees}
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      fees: e.target.value,
                    }))
                  }
                />
              ) : (
                profileData.fees
              )}
            </span>
          </p>

          {/* Address */}
          <div className="mt-3">
            <p className="font-medium text-gray-700">Address</p>
            {isEdit ? (
              <input
                type="text"
                className="w-full border rounded px-2 py-1 text-sm mt-1"
                value={profileData.address}
                onChange={(e) =>
                  setProfileData((prev) => ({
                    ...prev,
                    address: e.target.value,
                  }))
                }
              />
            ) : (
              <p className="text-gray-600 text-sm mt-1">
                {profileData.address}
              </p>
            )}
          </div>

          {/* Availability */}
          <div className="flex items-center gap-2 mt-4">
            <input
              type="checkbox"
              checked={profileData.available}
              onChange={() =>
                isEdit &&
                setProfileData((prev) => ({
                  ...prev,
                  available: !prev.available,
                }))
              }
              className="w-4 h-4 accent-blue-600"
            />
            <label className="text-sm text-gray-700">
              Available
            </label>
          </div>

          {/* Button */}
          <button
            onClick={isEdit ? updateProfile : () => setIsEdit(true)}
            className="mt-6 px-5 py-2 border border-blue-500 text-sm rounded-full 
                       hover:bg-blue-500 hover:text-white 
                       transition duration-300"
          >
            {isEdit ? "Save" : "Edit"}
          </button>

        </div>
      </div>
    </div>
  )
);

}

export default DoctorProfile