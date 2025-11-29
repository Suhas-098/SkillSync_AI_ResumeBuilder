import { useState, useEffect } from "react";
import axios from "axios";

export default function AIResume() {
    const token = localStorage.getItem("token");

    const [resume, setResume] = useState(null);
    const [jobRole, setJobRole] = useState("");
    const [aiOutput, setAiOutput] = useState("");
    const [loading, setLoading] = useState(false);

    // Load resume data
    useEffect(() => {
        axios.get("http://localhost:5000/api/resume", {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => setResume(res.data));
    }, []);

    const generateAI = async () => {
        setLoading(true);

        const res = await axios.post(
            "http://localhost:5000/api/ai/generate",
            {
                experience: resume.experience,
                projects: resume.projects,
                skills: resume.skills,
                jobRole
            },
            { headers: { Authorization: `Bearer ${token}` } }
        );

        setAiOutput(res.data.output);
        setLoading(false);
    };

    if (!resume) return <p>Loading...</p>;

    return (
        <div className="p-10 max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-5">AI Resume Generator</h1>

            <input
                className="border p-2 w-full mb-4"
                placeholder="Target Job Role (e.g., Full Stack Developer)"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
            />

            <button
                onClick={generateAI}
                className="bg-indigo-600 text-white p-3"
            >
                {loading ? "Generating..." : "Generate Resume with AI"}
            </button>

            {aiOutput && (
                <div className="mt-5 p-5 bg-gray-100 rounded">
                    <h2 className="text-xl font-bold mb-2">AI Generated Resume</h2>
                    <pre className="whitespace-pre-wrap">{aiOutput}</pre>
                </div>
            )}
        </div>
    );
}
