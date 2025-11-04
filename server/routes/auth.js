import express from "express";
import { login, getUsers } from "../contollers/AuthController.js";

const router = express.Router();

router.post("/login", login);
router.get("/login", getUsers);

export default router;
