import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    age: {
      type: String,
      required: true,
    },
    flight: {
      type: String,
      required: true,
    },
    pnr: {
      type: String,
    },
    ticketNumber: {
      type: String,
      required: true,
    },
    airlines: {
      type: String,
      required: true,
    },
    paxName: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: Number,
      required: true,
    },
    sector: {
      type: String,
      required: true,
    },
    departureDate: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          return value > new Date(); // Ensures the date is in the future
        },
        message: "Departure date must not be in the past!",
      },
    },
    returnDate: {
      type: Date,
      validate: {
        validator: function (value) {
          // Ensure returnDate is either undefined or not before departureDate
          return !value || (this.departureDate && value >= this.departureDate);
        },
        message: "Return date must not be earlier than the departure date!",
      },
    },
    sellingPrice: {
      type: Number,
      required: true,
    },
    totalPrice: {
      type: Number,
    },
    referenceBy: {
      type: String,
      required: true,
    },
    vendor: {
      type: String,
      required: true,
    },
    segment: {
      type: Number,
    },
    baseFare: {
      type: Number,
      required: true,
    },
    tax: {
      type: Number,
      required: true,
    },
    discount: {
      type: Number,
    },
    purchasePrice: {
      type: Number,
      required: true,
    },
    profit: {
      type: Number,
      required: true,
    },
    gds: {
      type: String,
      required: true,
    },
    gdsPnr: {
      type: String,
      required: true,
    },
    invoiceNumber: {
      type: String,
      unique: true,
      required: true,
    },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
