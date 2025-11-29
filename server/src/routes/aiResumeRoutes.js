import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { generateResume } from "../controllers/aiResumeController.js";

const router = express.Router();

router.post("/generate", authMiddleware, generateResume);

export default router;
