import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getResume, updateResume } from "../controllers/resumeController.js";

const router = express.Router();

router.get("/", authMiddleware, getResume);
router.put("/", authMiddleware, updateResume);

export default router;
