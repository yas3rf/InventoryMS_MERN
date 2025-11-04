import Supplier from "../models/Supplier.js";

export const createSupplier = async (req, res) => {
  const { name, phone, address, notes } = req.body;
  try {
    const existingSupplier = await Supplier.findOne({ name });
    if (existingSupplier) {
      return res
        .status(400)
        .json({ success: false, message: "Supplier already exists" });
    }
    const newSupplier = new Supplier({ name, phone, address, notes });
    await newSupplier.save();
    res.status(201).json({
      success: true,
      message: "Supplier added successfully",
      supplier: newSupplier,
    });
  } catch (error) {
    console.error("Error adding supplier:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    return res.status(200).json({ success: true, suppliers });
  } catch (error) {
    console.error("Error fetching suppliers:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const editSupplier = async (req, res) => {
  const { id } = req.params;
  const { name, phone, address, notes } = req.body;
  try {
    const supplier = await Supplier.findByIdAndUpdate(
      id,
      { name, phone, address, notes },
      { new: true }
    );
    return res
      .status(202)
      .json({ success: true, supplier, message: "Supplier Updated" });
  } catch (error) {
    console.error("Error updating supplier:", error);
    return res.status(500).json({ success: false, message: error });
  }
};

export const deleteSupplier = async (req, res) => {
  const { id } = req.params;
  try {
    const response = await Supplier.findByIdAndDelete(id);
    return res
      .status(202)
      .json({ success: true, message: "Supplier Deleted!" });
  } catch (error) {
    console.error("Error deleting supplier:", error);
    return res.status(500).json({ success: false, message: error });
  }
};
