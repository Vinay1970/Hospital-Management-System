import validator from "validator";
import bcrypt from "bcrypt";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import Razorpay from "razorpay";

//Api to register
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log("The register entry : ", name, email, password);
    if (!name || !email || !password) {
      return res.json({ success: false, message: "Missing Details" });
    }
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Enter a Valid Email" });
    }

    if (password.length < 8) {
      return res.json({ success: false, message: "Enter a Strong Password" });
    }
    // hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userData = {
      name,
      email,
      password: hashedPassword,
    };

    const newUser = new userModel(userData);
    const user = await newUser.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//api for user Login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User does not Exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (isMatch) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: "Wrong Password" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//Api to get user profile data

const getProfile = async (req, res) => {
  try {
    // console.log("getprofile userId:", req.userId);

    if (!req.userId) {
      return res
        .status(401)
        .json({ success: false, message: "User not authenticated" });
    }

    const userData = await userModel.findById(req.userId).select("-password");

    return res.json({
      success: true,
      userData,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Api to update user Profile
const updateProfile = async (req, res) => {
  try {
    // console.log("user id in update profile", req.body);
    const { userId } = req.body;
    console.log("The user Id update userProfile usercontroller", userId);
    const { name, phone, address, dob, gender } = req.body;
    const imageFile = req.file;

    if (!name || !phone || !address || !dob || !gender) {
      return res.json({ success: false, message: "Data Missing" });
    }

    await userModel.findByIdAndUpdate(userId, {
      name,
      phone,
      address: JSON.parse(address),
      dob,
      gender,
    });

    if (imageFile) {
      // upload image to cloudery
      const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
        resource_type: "image",
      });
      const imageURL = imageUpload.secure_url;
      await userModel.findByIdAndUpdate(userId, { image: imageURL });
    }
    res.json({ success: true, message: "Profile Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Api to book Appointment

const bookAppointment = async (req, res) => {
  try {
    const { docId, slotDate, slotTime } = req.body;
    const userId = req.userId; // 🔥 TAKE FROM JWT MIDDLEWARE

    const docData = await doctorModel.findById(docId);

    if (!docData.available) {
      return res.json({ success: false, message: "Doctor not available" });
    }

    // ✅ Proper Map Handling
    if (docData.slots_booked.has(slotDate)) {
      const bookedSlots = docData.slots_booked.get(slotDate);

      if (bookedSlots.includes(slotTime)) {
        return res.json({ success: false, message: "Slot not available" });
      }

      bookedSlots.push(slotTime);
      docData.slots_booked.set(slotDate, bookedSlots);
    } else {
      docData.slots_booked.set(slotDate, [slotTime]);
    }

    // ✅ VERY IMPORTANT
    docData.markModified("slots_booked");
    await docData.save();

    const userData = await userModel.findById(userId).select("-password");

    const appointmentData = {
      userId,
      docId,
      userData,
      docData,
      amount: docData.fees,
      slotTime,
      slotDate,
      date: Date.now(),
    };
    console.log(userId,
      docId,
      userData,
      docData,
    
      slotTime,
      slotDate,
      )
    const newApppointment = new appointmentModel(appointmentData);
    await newApppointment.save();
    return res.json({
    success: true,
    message: "Appointment Booked Successfully"
});
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get user appointments for forntend my-appointments

const listAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    console.log("recieved userId in list appointments", userId);
    const appointments = await appointmentModel.find({ userId: userId });
    res.json({ success: true, appointments });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to Cancel the appointment

const cancelAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);

    if (!appointmentData) {
      return res.json({ success: false, message: "Appointment not found" });
    }

    if (appointmentData.userId !== userId) {
      return res.json({ success: false, message: "Unauthorized" });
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

const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});
//  API to make payment using razorpay

const paymentRazorpay = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    const appointmentData = await appointmentModel.findById(appointmentId);
    if (!appointmentData || appointmentData.cancelled) {
      return res.json({
        success: false,
        message: "Appointment Cancelled or not found",
      });
    }
    //creating options for razorpay payment
    const options = {
      amount: appointmentData.amount * 100,
      currency: process.env.currency,
      receipt: appointmentId,
    };
    // creation of an order
    const order = await razorpayInstance.orders.create(options);

    res.json({ success: true, order });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//API TO veryfy payment of razorpay

const verifyRazorpay = async (req, res) => {
  try {
    const {razorpay_order_id} = req.body
    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)

    // console.log(orderInfo)
    if (orderInfo.status==='paid') {
      await appointmentModel.findByIdAndUpdate(orderInfo.receipt, {payment:true})
      res.json({success:true, message:'Pament Successfull'})
    }
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: 'Payment failled' });
  }
  
}

export {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  bookAppointment,
  listAppointment,
  cancelAppointment,
  paymentRazorpay,
  verifyRazorpay,
};
