import express from "express";
import {
  createCategory,
  deleteCategory,
  editCategory,
  getAllCategories,
} from "../contollers/CategoryContoller.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllCategories);
router.post("/", createCategory);
router.put("/:id", editCategory);
router.delete("/:id", deleteCategory);

export default router;
