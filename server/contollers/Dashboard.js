import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Supplier from "../models/Supplier.js";
import Order from "../models/Order.js";

export const getSummary = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalCategories = await Category.countDocuments();
    const totalSuppliers = await Supplier.countDocuments();
    const totalOrders = await Order.countDocuments();

    console.log({
      totalProducts,
      totalCategories,
      totalSuppliers,
      totalOrders,
    });

    res.status(200).json({
      totalProducts,
      totalCategories,
      totalSuppliers,
      totalOrders,
    });
  } catch (error) {
    console.error("Error fetching dashboard summary:", error);
    res.status(500).json({ message: "Server error while fetching summary" });
  }
};
