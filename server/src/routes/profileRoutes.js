import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getProfile, updateProfile } from "../controllers/profileController.js";
import upload from "../middleware/upload.js";
import User from "../models/User.js";

const router = express.Router();

router.get("/", authMiddleware, getProfile);
router.put("/", authMiddleware, updateProfile);

router.post("/avatar", authMiddleware, upload.single("avatar"), async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.user,
        { avatar: "/uploads/" + req.file.filename },
        { new: true }
    );

    res.json({ msg: "Avatar updated", avatar: user.avatar });
});

export default router;
