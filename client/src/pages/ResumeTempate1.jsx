import { useEffect, useState } from "react";
import axios from "axios";

export default function ResumeTemplate1() {
    const [resume, setResume] = useState(null);
    const token = localStorage.getItem("token");

    useEffect(() => {
        axios.get("http://localhost:5000/api/resume", {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => setResume(res.data));
    }, []);

    if (!resume) return <p>Loading...</p>;

    return (
        <div className="p-10 max-w-3xl mx-auto bg-white shadow-lg border rounded">
            <h1 className="text-3xl font-bold">{resume.name}</h1>
            <p className="text-gray-600">{resume.headline}</p>
            <p className="text-gray-600">{resume.email}</p>

            <hr className="my-4" />

            <h2 className="font-bold text-xl">Skills</h2>
            <p>{resume.skills.join(", ")}</p>

            <h2 className="font-bold text-xl mt-5">Experience</h2>
            {resume.experience.map((exp, idx) => (
                <div key={idx} className="mt-3">
                    <p className="font-semibold">{exp.title} - {exp.company}</p>
                    <p className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</p>
                    <p>{exp.description}</p>
                </div>
            ))}

            <h2 className="font-bold text-xl mt-5">Projects</h2>
            {resume.projects.map((p, idx) => (
                <div key={idx} className="mt-3">
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-sm text-gray-500">{p.tech.join(", ")}</p>
                    <p>{p.description}</p>
                    {p.link && <a href={p.link} className="text-blue-500 underline">{p.link}</a>}
                </div>
            ))}

            <h2 className="font-bold text-xl mt-5">Education</h2>
            {resume.education.map((edu, idx) => (
                <div key={idx} className="mt-3">
                    <p className="font-semibold">{edu.degree}</p>
                    <p className="text-sm text-gray-500">{edu.school} ({edu.startYear} - {edu.endYear})</p>
                </div>
            ))}
            <button
                onClick={() => window.open("http://localhost:5000/api/pdf/download")}
                className="mt-5 bg-black text-white p-3 rounded"
            >
                Download PDF
            </button>
        </div>


    );

}