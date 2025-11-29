import openai from "../config/openai.js";

export const generateResume = async (req, res) => {
    try {
        const { experience, projects, skills, jobRole } = req.body;

        const prompt = `
You are a professional resume writer. Create ATS-friendly resume content based on the user's data.

User Skills: ${skills.join(", ")}

Experience: ${experience
                .map(
                    (exp) => `
Job Title: ${exp.title}
Company: ${exp.company}
Description: ${exp.description}
`
                )
                .join("\n")}

Projects: ${projects
                .map(
                    (p) => `
Project: ${p.name}
Tech: ${p.tech.join(", ")}
Description: ${p.description}
`
                )
                .join("\n")}

Target Role: ${jobRole}

Generate:
1. Professional Summary (4–5 lines)
2. 5–7 bullet points for experience (rewritten more professionally)
3. Enhanced project descriptions
4. Optimized skill keywords
    `;

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.5,
        });

        res.json({ output: response.choices[0].message.content });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
