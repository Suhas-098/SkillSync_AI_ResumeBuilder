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
            location: String,
            startDate: String,
            endDate: String,
            description: String,
        }
    ],
    education: [
        {
            degree: String,
            school: String,
            startYear: String,
            endYear: String,
        }
    ],
    projects: [
        {
            name: String,
            description: String,
            tech: [String],
            link: String,
        }
    ],

},
    { timestamps: true }
);

export default mongoose.model("User", userSchema);