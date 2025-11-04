import express from "express";
import { getSummary } from "../contollers/Dashboard.js";

const router = express.Router();

router.get("/", getSummary);

export default router;
