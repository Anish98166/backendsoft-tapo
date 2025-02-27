import mongoose from "mongoose";

const loginSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  isVerifiedEmail: {
    type: String,
    required: true,
  },
});

export const Login = mongoose.model("Login", loginSchema);
