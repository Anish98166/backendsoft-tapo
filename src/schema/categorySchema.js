import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, unique: true, required: true },
    references: [{ type: mongoose.Schema.Types.ObjectId, ref: "Reference" }],
  },
  { timestamps: true }
);

const Category = mongoose.model("Category", categorySchema);
export default Category;
