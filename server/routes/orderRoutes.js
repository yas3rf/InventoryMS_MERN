import express from "express";
import {
  createOrder,
  getAllOrders,
  getUserOrders,
  updateOrderStatus,
} from "../contollers/OrderController.js";

const router = express.Router();

router.post("/", createOrder);
router.get("/", getAllOrders);
router.get("/:userId", getUserOrders);
router.put("/:orderId/status", updateOrderStatus);

export default router;
