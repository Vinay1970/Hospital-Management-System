import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("1 Year");
  const [fees, setFees] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("Dental");
  const [degree, setDegree] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");

  const { backendUrl, aToken } = useContext(AdminContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (!docImg) {
        return toast.error("Image not Selected");
      }

      const formData = new FormData();
      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("experience", experience);
      formData.append("fees", fees);
      formData.append("about", about);
      formData.append("speciality", speciality);
      formData.append("degree", degree);
      formData.append(
        "address",
        JSON.stringify({ line1: address1, line2: address2 }),
      );

      //console.log formdata

      formData.forEach((value, key) => {
        console.log(`${key} : ${value}`);
      });

      const { data } = await axios.post(
        backendUrl + "/api/admin/add-doctor",
        formData,
        {
          headers: {
            Authorization: `Bearer ${aToken}`, // common JWT pattern
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (data.success) {
        toast.success(data.message);
        setDocImg(false);
        setName("");
        setEmail("");
        setAddress1("");
        setAddress2("");
        setDegree("");
        setAbout("");
        setFees("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    }
  };
  return (
  <form onSubmit={onSubmitHandler} className="p-4 sm:p-6 md:p-8 w-full">
    
    <p className="mb-4 text-lg sm:text-xl font-semibold">
      Add Doctor
    </p>

    <div className="
      bg-white 
      border 
      rounded-xl 
      shadow-sm
      p-5 sm:p-6 md:p-8
      w-full 
      max-w-5xl 
      mx-auto
      max-h-[85vh] 
      overflow-y-auto
    ">

      {/* Upload Section */}
      <div className="flex items-center gap-4 mb-8 text-gray-500">
        <label htmlFor="doc-img">
          <img
            className="w-16 h-16 sm:w-20 sm:h-20 
                       bg-gray-100 
                       rounded-full 
                       object-cover 
                       cursor-pointer"
            src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
            alt=""
          />
        </label>

        <input
          onChange={(e) => setDocImg(e.target.files[0])}
          type="file"
          id="doc-img"
          hidden
        />

        <p className="text-sm sm:text-base">
          Upload Doctor <br /> Picture
        </p>
      </div>

      {/* Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-600">

        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-4">

          <div className="flex flex-col gap-1">
            <p>Doctor Name</p>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              type="text"
              placeholder="Name"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <p>Doctor Email</p>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              type="email"
              placeholder="Email"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <p>Password</p>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              type="password"
              placeholder="Password"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <p>Experience</p>
            <select
              onChange={(e) => setExperience(e.target.value)}
              value={experience}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              required
            >
              <option value="">Select Experience</option>
              <option value="1 Year">1 Year</option>
              <option value="2 Year">2 Year</option>
              <option value="3 Year">3 Year</option>
              <option value="4 Year">4 Year</option>
              <option value="5 Year">5 Year</option>
              <option value="6 Year">6 Year</option>
              <option value="7 Year">7 Year</option>
              <option value="8 Year">8 Year</option>
              <option value="9 Year">9 Year</option>
              <option value="10 Year">10 Year</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <p>Fees</p>
            <input
              onChange={(e) => setFees(e.target.value)}
              value={fees}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              type="number"
              placeholder="Fees"
              required
            />
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-4">

          <div className="flex flex-col gap-1">
            <p>Speciality</p>
            <select
              onChange={(e) => setSpeciality(e.target.value)}
              value={speciality}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              required
            >
              <option value="">Select Speciality</option>
              <option value="Dental">Dental</option>
              <option value="Gyne">Gyne</option>
              <option value="Gastro">Gastro</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Kidney">Kidney</option>
              <option value="Liver">Liver</option>
              <option value="Medicine">Medicine</option>
              <option value="Neruo">Neruo</option>
              <option value="Orthopadic">Orthopadic</option>
              <option value="Radiology">Radiology</option>
              <option value="Rheumotology">Rheumotology</option>
              <option value="Spine">Spine</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <p>Education</p>
            <input
              onChange={(e) => setDegree(e.target.value)}
              value={degree}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              type="text"
              placeholder="Education"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <p>Address</p>
            <input
              onChange={(e) => setAddress1(e.target.value)}
              value={address1}
              className="border rounded-lg px-3 py-2 mb-2 focus:ring-2 focus:ring-blue-400 outline-none"
              type="text"
              placeholder="Address 1"
              required
            />
            <input
              onChange={(e) => setAddress2(e.target.value)}
              value={address2}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              type="text"
              placeholder="Address 2"
              required
            />
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="mt-6">
        <p className="mb-2">About Doctor</p>
        <textarea
          onChange={(e) => setAbout(e.target.value)}
          value={about}
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="Write about Doctor"
          rows={5}
          required
        />
      </div>

      {/* Button */}
      <button
        type="submit"
        className="
          mt-6 
          bg-blue-600 
          hover:bg-blue-700 
          transition-all 
          duration-200 
          text-white 
          px-6 sm:px-10 
          py-2.5 
          rounded-full
          w-full sm:w-auto
        "
      >
        Add Doctor
      </button>

    </div>
  </form>
);

};

export default AddDoctor;
