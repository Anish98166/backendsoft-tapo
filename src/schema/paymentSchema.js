import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  paymentDate: {
    type: Date,
    required: true,
  },
  referenceBy: {
    type: mongoose.Schema.Types.ObjectId, // Reference to User schema
    ref: "User", // Model name to reference
    required: true,
  },
  receivedAmount: {
    type: Number,
    required: true,
  },
  remarks: {
    type: String,
    required: true,
  },
  ticketNumber: {
    type: String,
  },
});

export const Payment = mongoose.model("Payment", paymentSchema);
