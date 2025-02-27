import { Payment } from "../schema/paymentSchema.js";
import { User } from "../schema/userSchema.js";

export const createPayment = async (req, res, next) => {
  const { paymentDate, referenceBy, receivedAmount, remarks, ticketNumber } =
    req.body;

  try {
    // Validate required fields
    if (!paymentDate || !referenceBy || !receivedAmount || !remarks) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    // Check if the user exists
    const user = await User.findById(referenceBy);
    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }

    // Check if there's a matching payment
    let matchedPayments = [];
    if (ticketNumber) {
      matchedPayments = await Payment.find({ ticketNumber }).populate(
        "referenceBy",
        "paxName phoneNumber referenceBy"
      );
    }

    // Create a new payment
    const payment = new Payment({
      paymentDate: new Date(paymentDate),
      referenceBy, // Pass the User's _id here
      receivedAmount,
      remarks,
      ticketNumber: ticketNumber || "",
    });

    await payment.save();

    // ✅ Exclude new payment from matchedPayments
    matchedPayments = matchedPayments.filter(
      (p) => p._id.toString() !== payment._id.toString()
    );

    res.status(201).json({
      message: "Payment created successfully!",
      newPayment: payment,
      matchedPayments,
    });
  } catch (error) {
    console.error("Error creating payment:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate(
      "referenceBy",
      "paxName phoneNumber referenceBy"
    ); // Populate user details
    res.status(200).json({ data: payments });
  } catch (error) {
    console.error("Error fetching payments:", error);
    res.status(500).json({ message: "Server error" });
  }
};
