import express from "express";
import { registerUser, userLogedIn } from "../controllers/authController.js";
// import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", userLogedIn);

// router.get("/profile", authMiddleware, getProfile);

export default router;
