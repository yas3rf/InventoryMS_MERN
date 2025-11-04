import express from "express";
import {
  createSupplier,
  deleteSupplier,
  editSupplier,
  getAllSuppliers,
} from "../contollers/SupplierController.js";

const router = express.Router();

router.get("/", getAllSuppliers);
router.post("/", createSupplier);
router.put("/:id", editSupplier);
router.delete("/:id", deleteSupplier);

export default router;
