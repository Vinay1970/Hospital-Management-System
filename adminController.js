import validator from "validator";
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import { json } from "express";
import doctorModel from "../models/doctorModel.js";
import jwt from "jsonwebtoken";
import fs from "fs";
import appointmentModel from "../models/appointmentModel.js";
import { error } from "console";
import userModel from "../models/userModel.js";

// import streamifire form 'multer';

// API for Doctor
const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      speciality,
      avialable,
      degree,
      experience,
      about,
      fees,
      address,
    } = req.body;
    const imageFile = req.file;

    // console.log(
    //   {
    //     name,
    //     email,
    //     password,
    //     speciality,
    //     degree,
    //     experience,
    //     about,
    //     fees,
    //     address,
    //   },
    //   imageFile,
    // );

    // CHECKING ALL FEILDS FOR Add DOCTR
    if (
      !name ||
      !email ||
      !password ||
      !speciality ||
      !degree ||
      !experience ||
      !about ||
      !fees ||
      !address
    ) {
      return res.json({ success: false, message: "Details Missing" });
    }
    //validate email

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Enter Vallid email" });
    } else {
      console.log(" email Valideated");
    }

    //validate password
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "please Enter Strong Password",
      });
    } else {
      console.log("passward validate");
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // upload image to cloudinary

    const imageUpload = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "image",
    });
    fs.unlinkSync(req.file.path); // delete temp file

    // const imageUrl = imageUpload.secure_url;

    const doctorData = {
      name,
      email,
      password: hashedPassword,
      speciality,
      degree,
      experience,
      about,
      fees,
      address,
      image: imageUpload.secure_url,
      date: Date.now(),
    };
    const newDoctor = new doctorModel(doctorData);
    await newDoctor.save();
    res.json({ success: true, message: "Doctor Added Successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API For admin Login

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    // console.log("Request body:", req.body);
    // console.log("Email from request:", email);
    // console.log("Password from request:", password);
    // console.log("ENV ADMIN_EMAIL:", process.env.ADMIN_EMAIL);
    // console.log("ENV ADMIN_PASSWORD:", process.env.ADMIN_PASSWORD);
    // console.log("ENV JWT_SECRET:", process.env.JWT_SECRET);

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      // Sign a proper payload object
      const token = jwt.sign(
        { email, role: "admin" }, // payload
        process.env.JWT_SECRET, // secret
      );

      res.json({ success: true, token });
    } else {
      res.status(401).json({ success: false, message: "Invalid Credentials" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

//  API To GET all Doctors List for Admin Panel

const allDoctors = async (req, res) => {
  try {
    const doctors = await doctorModel.find({}).select("-password");
    res.json({ success: true, doctors });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
//API to get all appointments list
const appointmentsAdmin = async (req,res)  => {
  try {
    const appointments = await appointmentModel.find({})
    res.json({success:true, appointments})
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}

// to cancel the appointment by Admin


const appointmentCancel = async (req, res) => {
  try {
    // const userId = req.userId;
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);

    if (!appointmentData) {
      return res.json({ success: false, message: "Appointment not found" });
    }

    // ✅ Mark appointment cancelled
    appointmentData.cancelled = true;
    await appointmentData.save();

    // ✅ Extract needed values
    const { docId, slotDate, slotTime } = appointmentData;

    const doctorData = await doctorModel.findById(docId);

    if (!doctorData) {
      return res.json({ success: false, message: "Doctor not found" });
    }

    const slots_booked = doctorData.slots_booked;

    // ✅ Because slots_booked is Map
    if (slots_booked.has(slotDate)) {
      const filteredSlots = slots_booked
        .get(slotDate)
        .filter((time) => time !== slotTime);

      slots_booked.set(slotDate, filteredSlots);
    }

    await doctorData.save();

    res.json({ success: true, message: "Appointment Cancelled" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API fot dashboard data for admin panel

const adminDashboard = async (req, res) => {
  try {
    const doctors = await doctorModel.find({})
    const users = await userModel.find({})
    const appointments = await appointmentModel.find({})

    const dashData = {
      doctors : doctors.length,
      patients : users.length,
      appointments : appointments.length,
      latestAppointment : appointments.reverse().slice(0,5),
      
    }
    res.json({success:true,dashData})
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}
export { addDoctor, loginAdmin, allDoctors, appointmentsAdmin , appointmentCancel, adminDashboard};
