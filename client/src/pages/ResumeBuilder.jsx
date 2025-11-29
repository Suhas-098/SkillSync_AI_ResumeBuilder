import { useState, useEffect } from "react";
import axios from "axios";

export default function ResumeBuilder() {
    const token = localStorage.getItem("token");

    const [resume, setResume] = useState({
        skills: [],
        experience: [],
        education: [],
        projects: [],
    });

    //Fetch saved resume data
    useEffect(() => {
        axios.get("http://localhost:5000/api/resume", {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => setResume(res.data));
    }, []);


    //update resume
    const saveResume = async () => {
        await axios.put("http://localhost:5000/api/resume", resume, { headers: { Authorization: `Bearer${token}` } });
        alert("Resume updated successfully");
    };

    //Add dynamic sections 
    const addExperience = () => {
        setResume({ ...resume, experience: [...resume.experience, { title: "", company: "", location: "", startDate: "", endDate: "" }] });
    };

    const addEducation = () => {
        setResume({ ...resume, education: [...resume.education, { degree: "", school: "", startYear: "", endYear: "" }] });
    };

    const addProject = () => {
        setResume({ ...resume, projects: [...resume.projects, { name: "", description: "", tech: [], link: "" }] });
    };

    return (
        <div className="p-10 max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-5">Resume Builder</h1>

            {/* Skills */}
            <div className="mb-6">
                <h2 className="font-bold text-xl mb-2">Skills</h2>
                <input
                    className="border p-2 w-full"
                    placeholder="Comma separated skills (e.g., React, Node.js, MongoDB)"
                    value={resume.skills.join(", ")}
                    onChange={(e) =>
                        setResume({ ...resume, skills: e.target.value.split(",").map(s => s.trim()) })
                    }
                />
            </div>

            {/* Experience */}
            <div className="mb-6">
                <h2 className="font-bold text-xl mb-2">Experience</h2>

                {resume.experience.map((exp, idx) => (
                    <div key={idx} className="border p-3 mb-3 rounded">
                        <input className="border p-2 w-full mb-2" placeholder="Job Title"
                            value={exp.title}
                            onChange={(e) => {
                                const updated = [...resume.experience];
                                updated[idx].title = e.target.value;
                                setResume({ ...resume, experience: updated });
                            }}
                        />
                        <input className="border p-2 w-full mb-2" placeholder="Company"
                            value={exp.company}
                            onChange={(e) => {
                                const updated = [...resume.experience];
                                updated[idx].company = e.target.value;
                                setResume({ ...resume, experience: updated });
                            }}
                        />
                        <input className="border p-2 w-full mb-2" placeholder="Location"
                            value={exp.location}
                            onChange={(e) => {
                                const updated = [...resume.experience];
                                updated[idx].location = e.target.value;
                                setResume({ ...resume, experience: updated });
                            }}
                        />
                        <input className="border p-2 w-full mb-2" placeholder="Start Date"
                            value={exp.startDate}
                            onChange={(e) => {
                                const updated = [...resume.experience];
                                updated[idx].startDate = e.target.value;
                                setResume({ ...resume, experience: updated });
                            }}
                        />
                        <input className="border p-2 w-full mb-2" placeholder="End Date"
                            value={exp.endDate}
                            onChange={(e) => {
                                const updated = [...resume.experience];
                                updated[idx].endDate = e.target.value;
                                setResume({ ...resume, experience: updated });
                            }}
                        />
                        <textarea className="border p-2 w-full mb-2" placeholder="Description"
                            value={exp.description}
                            onChange={(e) => {
                                const updated = [...resume.experience];
                                updated[idx].description = e.target.value;
                                setResume({ ...resume, experience: updated });
                            }}
                        />
                    </div>
                ))}

                <button onClick={addExperience} className="bg-blue-500 text-white p-2">+ Add Experience</button>
            </div>

            {/* Education */}
            <div className="mb-6">
                <h2 className="font-bold text-xl mb-2">Education</h2>

                {resume.education.map((edu, idx) => (
                    <div key={idx} className="border p-3 mb-3 rounded">
                        <input className="border p-2 w-full mb-2" placeholder="Degree"
                            value={edu.degree}
                            onChange={(e) => {
                                const updated = [...resume.education];
                                updated[idx].degree = e.target.value;
                                setResume({ ...resume, education: updated });
                            }}
                        />
                        <input className="border p-2 w-full mb-2" placeholder="School"
                            value={edu.school}
                            onChange={(e) => {
                                const updated = [...resume.education];
                                updated[idx].school = e.target.value;
                                setResume({ ...resume, education: updated });
                            }}
                        />
                        <input className="border p-2 w-full mb-2" placeholder="Start Year"
                            value={edu.startYear}
                            onChange={(e) => {
                                const updated = [...resume.education];
                                updated[idx].startYear = e.target.value;
                                setResume({ ...resume, education: updated });
                            }}
                        />
                        <input className="border p-2 w-full mb-2" placeholder="End Year"
                            value={edu.endYear}
                            onChange={(e) => {
                                const updated = [...resume.education];
                                updated[idx].endYear = e.target.value;
                                setResume({ ...resume, education: updated });
                            }}
                        />
                    </div>
                ))}

                <button onClick={addEducation} className="bg-green-500 text-white p-2">+ Add Education</button>
            </div>

            {/* Projects */}
            <div className="mb-6">
                <h2 className="font-bold text-xl mb-2">Projects</h2>

                {resume.projects.map((proj, idx) => (
                    <div key={idx} className="border p-3 mb-3 rounded">
                        <input className="border p-2 w-full mb-2" placeholder="Project Name"
                            value={proj.name}
                            onChange={(e) => {
                                const updated = [...resume.projects];
                                updated[idx].name = e.target.value;
                                setResume({ ...resume, projects: updated });
                            }}
                        />
                        <textarea className="border p-2 w-full mb-2" placeholder="Description"
                            value={proj.description}
                            onChange={(e) => {
                                const updated = [...resume.projects];
                                updated[idx].description = e.target.value;
                                setResume({ ...resume, projects: updated });
                            }}
                        />
                        <input className="border p-2 w-full mb-2" placeholder="Technologies (comma separated)"
                            value={proj.tech.join(", ")}
                            onChange={(e) => {
                                const updated = [...resume.projects];
                                updated[idx].tech = e.target.value.split(",").map(s => s.trim());
                                setResume({ ...resume, projects: updated });
                            }}
                        />
                        <input className="border p-2 w-full mb-2" placeholder="GitHub/Live Link"
                            value={proj.link}
                            onChange={(e) => {
                                const updated = [...resume.projects];
                                updated[idx].link = e.target.value;
                                setResume({ ...resume, projects: updated });
                            }}
                        />
                    </div>
                ))}

                <button onClick={addProject} className="bg-purple-600 text-white p-2">+ Add Project</button>
            </div>

            <button onClick={saveResume} className="bg-black text-white p-3 mt-5">
                Save Resume
            </button>
        </div>
    );


};