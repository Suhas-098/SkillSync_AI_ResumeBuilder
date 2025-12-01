import { PDFDocument, StandardFonts } from "pdf-lib";
import User from "../models/User.js";

export const generatePDF = async (req, res) => {
    try {
        const user = await User.findById(req.user).select("-password")

        const pdfDoc = await PDFDocument.create();
        const page = pdfDoc.addPage();
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

        let y = 760;
        const margin = 30;

        const write = (text, size = 12, gap = 20) => {
            page.drawText(text, { x: margin, y, size, font });
            y -= gap;
        };

        // Header
        write(user.name, 20);
        write(user.headline, 14);
        write(user.email, 12);

        write("Skills:", 16);
        write(user.skills.join(", "), 12);

        write("Experience:", 16);
        user.experience.forEach((exp) => {
            write(`${exp.title} - ${exp.company} (${exp.startDate} - ${exp.endDate})`, 12);
            write(exp.description, 10, 15);
        });

        write("Projects:", 16);
        user.projects.forEach((p) => {
            write(`${p.name} (${p.tech.join(", ")})`, 12);
            write(p.description, 10, 15);
            if (p.link) write(p.link, 10);
        });

        write("Education:", 16);
        user.education.forEach((edu) => {
            write(`${edu.degree} - ${edu.school} (${edu.startYear} - ${edu.endYear})`, 12);
        });

        const pdfBytes = await pdfDoc.save();

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "attachment; filename=resume.pdf");
        res.send(Buffer.from(pdfBytes));


    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};