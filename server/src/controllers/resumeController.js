import User from "../models/User.js";

export const getResume = async (req, res) => {
    const user = await User.findById(req.user).select("-password");
    res.json(user);
};

export const updateResume = async (req, res) => {
    const { skills, experience, education, projects } = req.body;

    const updateUser = await User.findByIdAndUpdate(
        req.user,
        { skills, experience, education, projects },
        { new: true }
    ).select("-password");
    res.json({ message: "Resume updated successfully", user: updateUser });
};