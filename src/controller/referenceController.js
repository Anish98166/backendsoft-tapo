import Category from "../schema/categorySchema.js";
import Reference from "../schema/referenceSchema.js";

export const getReference = async (req, res) => {
  try {
    // Fetch all categories and populate their references
    const categories = await Category.find().populate("references");

    // Format the response as a structured object
    const referenceOptions = categories.reduce((acc, category) => {
      acc[category.name] = category.references.map((ref) => ({
        value: ref.value,
        label: ref.label,
      }));
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      message: "Retrieved categories with references",
      result: referenceOptions,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const createReference = async (req, res) => {
  let { category, value, label } = req.body;

  try {
    if (!label) {
      return res.status(400).json({ message: "Label is required." });
    }

    // Normalize category (remove extra spaces & convert to lowercase)
    let normalizedCategory = category.trim().toLowerCase();

    // If value is empty, set it equal to label
    if (!value) {
      value = label;
    }

    // Find the category (case-insensitive)
    let categoryRecord = await Category.findOne({
      name: { $regex: new RegExp(`^${normalizedCategory}$`, "i") }, // Case-insensitive match
    });

    if (!categoryRecord) {
      // Create a new category if it doesn't exist
      categoryRecord = new Category({
        name: normalizedCategory,
        references: [],
      });
      await categoryRecord.save();
    }

    // Create new reference
    let newReference = new Reference({
      value,
      label,
      category: categoryRecord._id,
    });

    await newReference.save();

    // Push the reference ID to the category's references array
    categoryRecord.references.push(newReference._id);
    await categoryRecord.save();

    res.status(201).json({
      success: true,
      message: "Reference created successfully",
      result: newReference,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
