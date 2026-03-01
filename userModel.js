import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    image: {
      type: String,
      default: "https://via.placeholder.com/150",
    },
    address: {
      line1: { type: String, default: "" },
      line2: { type: String, default: "" },
    },
    date: { type: Number, required: false },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other", "Not Selected"],
      default: "Not Selected",
    },
    dob: { type: Date, default: null },
    phone: {
      type: String,
      default: "00000 00000",
      match: [
        /^\d{5} \d{5}$/,
        "Phone number must be in the format 00000 00000",
      ],
    },
  },
  { timestamps: true },
);

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

export default userModel;
