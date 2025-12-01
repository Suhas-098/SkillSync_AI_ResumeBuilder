import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { generatePDF } from "../controllers/pdfController.js";

const router = express.Router();

router.get("/download", authMiddleware, generatePDF);

export default router;