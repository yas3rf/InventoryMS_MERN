import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Supplier from "../models/Supplier.js";

// ✅ Create a new product
export const createProduct = async (req, res) => {
  try {
    const { name, description, category, supplier, price, stock } = req.body;

    // Check if category and supplier exist
    const foundCategory = await Category.findById(category);
    const foundSupplier = await Supplier.findById(supplier);

    if (!foundCategory || !foundSupplier) {
      return res.status(404).json({
        success: false,
        message: "Invalid Category or Supplier ID!",
      });
    }

    const newProduct = new Product({
      name,
      description,
      category,
      supplier,
      price,
      stock,
    });

    await newProduct.save();

    return res.status(201).json({
      success: true,
      message: "Product created successfully!",
      product: newProduct,
    });
  } catch (error) {
    console.error("❌ Error creating product:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while creating product",
    });
  }
};

// ✅ Get all products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category", "name description")
      .populate("supplier", "name contact");

    return res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
};

// ✅ Get single product by ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id)
      .populate("category", "name description")
      .populate("supplier", "name contact");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    console.error("❌ Error fetching product:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching product",
    });
  }
};

// ✅ Update product
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, category, supplier, price, stock } = req.body;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (category) {
      const foundCategory = await Category.findById(category);
      if (!foundCategory)
        return res
          .status(404)
          .json({ success: false, message: "Invalid Category ID" });
    }

    if (supplier) {
      const foundSupplier = await Supplier.findById(supplier);
      if (!foundSupplier)
        return res
          .status(404)
          .json({ success: false, message: "Invalid Supplier ID" });
    }

    const updated = await Product.findByIdAndUpdate(
      id,
      { name, description, category, supplier, price, stock },
      { new: true }
    )
      .populate("category", "name description")
      .populate("supplier", "name contact");

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updated,
    });
  } catch (error) {
    console.error("❌ Error updating product:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while updating product",
    });
  }
};

// ✅ Delete product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("❌ Error deleting product:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while deleting product",
    });
  }
};
