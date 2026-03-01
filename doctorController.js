import doctorModel from "../models/doctorModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import appointmentModel from "../models/appointmentModel.js";

const changeAvailability = async (req, res) => {
  try {
    const { docId } = req.body;
    const docData = await doctorModel.findById(docId);
    await doctorModel.findByIdAndUpdate(docId, {
      available: !docData.available,
    });
    res.json({ success: true, message: "Availabily Change" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const doctorList = async (req, res) => {
  try {
    const doctors = await doctorModel.find({}).select(["-password", "-email"]);
    res.json({ success: true, doctors });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Api for doctor Login
const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;
    const doctor = await doctorModel.findOne({ email });
    if (!doctor) {
      return res.json({
        success: false,
        message: "Invalid Credentials when login ",
      });
    }
    const isMatch = await bcrypt.compare(password, doctor.password);
    if (isMatch) {
      const token = jwt.sign({ id: doctor._id }, process.env.JWT_SECRET);
      res.json({ success: true, token });
    } else {
      return res.json({
        success: false,
        message: "Invalid Credentials is Match",
      });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// APi to get doctor Appointments for the panel

const appointmentsDoctor = async (req, res) => {
  try {
    const docId = req.doctorId;
    console.log("docId in appointmnts", docId);

    const appointments = await appointmentModel.find({ docId });
    console.log("appointments in appointments", appointments);
    res.json({ success: true, appointments });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// //API to mark Appointment Completed for Doctor

const appointmentComplete = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("req.docId:", req.docId);

    const { appointmentId } = req.body;
    const docId = req.docId;

    const appointmentData = await appointmentModel.findById(appointmentId);

    console.log("appointmentData:", appointmentData);

    if (appointmentData) {
      console.log("appointmentData.docId:", appointmentData.docId.toString());
      console.log("docId:", docId);
    }

    if (appointmentData && appointmentData.docId.toString() === docId) {
      await appointmentModel.findByIdAndUpdate(appointmentId, {
        isCompleted: true,
      });

      return res.json({
        success: true,
        message: "Appointment Completed",
      });
    } else {
      return res.json({
        success: false,
        message: "Mark Failed",
      });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// //API to mark Appointment Completed for Doctor

const appointmentCancel = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("req.docId:", req.docId);

    const { appointmentId } = req.body;
    const docId = req.docId;

    const appointmentData = await appointmentModel.findById(appointmentId);

    console.log("appointmentData:", appointmentData);

    if (appointmentData) {
      console.log("appointmentData.docId:", appointmentData.docId.toString());
      console.log("docId:", docId);
    }

    if (appointmentData && appointmentData.docId.toString() === docId) {
      await appointmentModel.findByIdAndUpdate(appointmentId, {
        cancelled: true,
      });

      return res.json({
        success: true,
        message: "Appointment Canceled",
      });
    } else {
      return res.json({
        success: false,
        message: "Not Cancelled",
      });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get Dashboard Doctor
const doctorDashboard = async (req, res) => {
  try {
    const docId = req.doctorId;

    const appointments = await appointmentModel.find({ docId });
    let earnings = 0;
    appointments.map((item) => {
      if (item.isCompleted || item.payment) {
        earnings += item.amount;
      }
    });
    let patients = [];
    appointments.map((item) => {
      if (!patients.includes(item.userId)) {
        patients.push(item.userId);
      }
    });
    const dashData = {
      earnings,
      appointments: appointments.length,
      patients: patients.length,
      latestAppointments: appointments.reverse().slice(0, 5),
    };
    res.json({ success: true, dashData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get Doctor Profile for Doctor panel
const doctorProfile = async (req, res) => {
  try {
    const docId = req.doctorId;
    console.log("docId in doctor Profile", docId);
    const profileData = await doctorModel.findById(docId);
    console.log("Profile Data in profile", profileData);
    res.json({ success: true, profileData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to update the doctor Profile
const updateDoctorProfile = async (req, res) => {
  try {
    const docId = req.doctorId
    const { degree, speciality, experience,about, fees, address, available } = req.body;
    console.log("docId in update profile", docId);
    console.log("data", fees, address, available);
    
    await doctorModel.findByIdAndUpdate(docId, { degree, speciality, experience, about, fees, address, available });
    res.json({ success: true, message: "Profile Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  changeAvailability,
  doctorList,
  loginDoctor,
  appointmentsDoctor,
  appointmentComplete,
  appointmentCancel,
  doctorDashboard,
  doctorProfile,
  updateDoctorProfile,
};
