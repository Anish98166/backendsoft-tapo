import mongoose from "mongoose";
import { User } from "../schema/userSchema.js";

export const createUserController = async (req, res, next) => {
  const { ticketNumber } = req.body;

  try {
    // Fetch all existing ticket numbers
    const allUsers = await User.find({}, "ticketNumber");
    const existingTicketNumbers = allUsers
      .map((user) => user.ticketNumber.split(",").map((num) => num.trim()))
      .flat();

    // Split and trim the ticket numbers from the request
    const newTickets = ticketNumber.split(",").map((num) => num.trim());

    // Check for duplicates
    const hasDuplicate = newTickets.some((ticket) =>
      existingTicketNumbers.includes(ticket)
    );

    if (hasDuplicate) {
      return res.status(400).json({
        success: false,
        message: "Duplicate ticket numbers found.",
      });
    }

    // Create the user with the ticket numbers
    const result = await User.create(req.body);
    res.json({
      success: true,
      message: "User created successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const readAllUserController = async (req, res, next) => {
  try {
    let result = await User.find({});
    res.json({
      success: true,
      message: "Users read successfully",
      data: result,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const updateUserController = async (req, res, next) => {
  try {
    // Update the user
    let id = req.params.id;
    let data = req.body;
    let updatedUser = await User.findByIdAndUpdate(id, data, { new: true });

    res.json({
      success: true,
      message: "User updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const getSingleUserController = async (req, res, next) => {
  try {
    let result = await User.findById(req.params.id);
    res.status(200).json({
      success: true,
      message: "Single User read successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteUserController = async (req, res, next) => {
  try {
    let result = await User.findByIdAndUpdate(req.params.id);
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
