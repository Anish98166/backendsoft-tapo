import { Login } from "../schema/loginSchema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/sendEmail.js";

export const register = async (req, res) => {
  try {
    let data = req.body;
    let password = req.body.password;
    let hashedPassword = await bcrypt.hash(password, 10);

    data = {
      ...data,
      isVerifiedEmail: false,
      password: hashedPassword,
    };
    let result = await Login.create(data);

    let infoObj = {
      id: result._id,
    };

    let expiryInfo = {
      expiresIn: "1d",
    };

    let token = await jwt.sign(infoObj, process.env.SECRET_KEY, expiryInfo);

    //Send mail
    await sendEmail({
      to: data.email,
      subject: "Account Registration",
      html: `<h1>Your account has been registered successfully</h1>

      <a href="http://localhost:5173/verify-email?token=${token}">
      
      href=http://localhost:5173/verify-email?token=${token}
      
      </a>
      
      `,
    });

    res.status(201).json({
      success: true,
      message: "Registered successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyEmail = async (req, res, next) => {
  try {
    let tokenString = req.headers.authorization;
    let tokenArray = tokenString.split(" ");
    let token = tokenArray[1];

    let infoObj = await jwt.verify(token, process.env.SECRET_KEY);
    let userId = infoObj.id;

    let result = await Login.findByIdAndUpdate(userId, {
      isVerifiedEmail: true,
    });

    res.status(200).json({
      success: true,
      message: "Email verified successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const readAll = async (req, res) => {
  try {
    let result = await Login.find({});
    res.status(200).json({
      success: true,
      message: "All retrieved successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const readSpecific = async (req, res) => {
  try {
    let result = await Login.findById(req.params.id);
    res.status(200).json({
      success: true,
      message: "Single retrieved successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const update = async (req, res) => {
  try {
    let result = await Login.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(200).json({
      success: true,
      message: "Updated successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteLogin = async (req, res) => {
  try {
    let result = await Login.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      message: "Deleted successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    let email = req.body.email;
    let password = req.body.password;

    let user = await Login.findOne({ email: email });
    if (!user) {
      throw new Error("User not found");
    }
    if (user.isVerifiedEmail === "false") {
      throw new Error("Email not verified!");
    }

    let isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new Error("Invalid credentials");
    }

    let infoObj = {
      id: user._id,
    };

    let expiryInfo = {
      expiresIn: "365d",
    };

    let token = await jwt.sign(infoObj, process.env.SECRET_KEY, expiryInfo);

    res.status(200).json({
      success: true,
      message: "Login successfully",
      result: user,
      token: token,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
