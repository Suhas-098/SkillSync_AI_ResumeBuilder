import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import router from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import aiResumeRoutes from "./routes/aiResumeRoutes.js";
import pdfRoutes from "./routes/pdfRoutes.js";

dotenv.config();
const app = express();


app.use(cors());
app.use(express.json());
app.use("/api/auth", router);
app.use("/api/profile", profileRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/ai", aiResumeRoutes);
app.use("/api/pdf", pdfRoutes);


//Test Route
app.get("/", (req, res) => {
    res.send("SkillSync Backend Server is Running")
});


//start server 
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(PORT, () => console.log(`Server is Running on port ${PORT}`));
    })
    .catch(error => console.log(error));


