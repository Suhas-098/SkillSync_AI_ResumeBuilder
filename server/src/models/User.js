import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    //User Details
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    avatar: {
        type: String,
        default: ""
    },

    //User Resume Details
    headline: {
        type: String,
        default: ""
    },
    about: {
        type: String,
        default: ""
    },
    skills: {
        type: [String],
        default: []
    },
    experience: [
        {
            title: String,
            company: String,
            duration: String,
            description: String,
        }
    ],
    education: [
        {
            degree: String,
            school: String,
            year: String,
        }
    ],
    projects: [
        {
            name: String,
            description: String,
            tech: [String],
        }
    ],

},
    { timestamps: true }
);

export default mongoose.model("User", userSchema);