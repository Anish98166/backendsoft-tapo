import { User } from "../schema/userSchema.js";
import InvoiceCounter from "../schema/invoiceSchema.js";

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

    // Get the current year
    const currentYear = new Date().getFullYear();

    // Get the last invoice number from InvoiceCounter
    let counter = await InvoiceCounter.findOne();
    if (!counter) {
      counter = new InvoiceCounter({ lastInvoiceNumber: 0, year: currentYear });
    }

    // If the year has changed, reset the invoice counter
    if (counter.year !== currentYear) {
      counter.year = currentYear;
      counter.lastInvoiceNumber = 0; // Reset the invoice number for the new year
    }

    // **Ensure lastInvoiceNumber is a number and increment properly**
    counter.lastInvoiceNumber = Number(counter.lastInvoiceNumber) + 1;

    // Save the new counter value
    await counter.save();

    // Format the invoice number: `YYYY-00001`
    // const invoiceNumber = `${currentYear}-${counter.lastInvoiceNumber
    //   .toString()
    //   .padStart(5, "0")}`;

    // Format the invoice number correctly
    const invoiceNumber = `${currentYear}-${String(
      counter.lastInvoiceNumber
    ).padStart(5, "0")}`;

    // Create the user with the ticket numbers
    const result = await User.create({ ...req.body, invoiceNumber });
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
