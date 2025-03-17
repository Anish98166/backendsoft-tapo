import mongoose from "mongoose";

const referenceSchema = new mongoose.Schema(
  {
    value: { type: String, unique: true, required: true },
    label: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  },
  { timestamps: true }
);

const Reference = mongoose.model("Reference", referenceSchema);
export default Reference;
