import Category from "../models/Category.js";

export const createCategory = async (req, res) => {
  const { name, description } = req.body;

  try {
    const existingCat = await Category.findOne({ name });
    if (existingCat) {
      return res
        .status(400)
        .json({ success: false, message: "Category already exists" });
    }

    const newCategory = new Category({ name, description });
    await newCategory.save();
    res.status(201).json({
      success: true,
      message: "Category added successfully",
      category: newCategory,
    });
  } catch (error) {
    console.error("Error adding category:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    return res.status(200).json({ success: true, categories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const editCategory = async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  try {
    const cat = await Category.findByIdAndUpdate(
      id,
      { name, description },
      { new: true }
    );
    return res.status(202).json({ success: true, cat });
  } catch (error) {
    return res.status(500).json({ success: false, message: error });
  }
};

export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  try {
    const response = await Category.findByIdAndDelete(id);
    return res
      .status(202)
      .json({ success: true, message: "Category Deleted!" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error });
  }
};
