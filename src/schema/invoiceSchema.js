import mongoose from "mongoose";

const InvoiceCounterSchema = new mongoose.Schema({
  lastInvoiceNumber: { type: String, required: true, default: 0 },
  year: {
    type: Number,
    required: true,
  },
});

const InvoiceCounter = mongoose.model("InvoiceCounter", InvoiceCounterSchema);
export default InvoiceCounter;
