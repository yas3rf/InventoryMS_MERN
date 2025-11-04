import express from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
} from "../contollers/UserController.js";

const router = express.Router();

// Example route to get all users
router.get("/", getAllUsers);
router.post("/", createUser);
router.delete("/:id", deleteUser);
router.get("/:id", getUserById);

export default router;
