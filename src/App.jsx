import React, { useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import generateSummary from "./utils/generateSummary";
import "./App.css";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    education: "",
    skills: "",
    projects: "",
    achievements: "",
    summary: "",
  });

  // Generate summary function
  const handleGenerateSummary = () => {
    generateSummary(formData, setFormData);
  };

  // PDF download function
  const downloadPDF = async () => {
    const input = document.getElementById("resume-preview");
    if (!input) return alert("Resume preview not found!");

    try {
      const canvas = await html2canvas(input, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const width = pdf.internal.pageSize.getWidth();
      const height = (canvas.height * width) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, width, height);
      pdf.save(`${formData.name || "resume"}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row items-start justify-center p-6 gap-6">
      {/* Form */}
      <ResumeForm
        formData={formData}
        setFormData={setFormData}
        generateSummary={handleGenerateSummary}
      />

      {/* Preview + PDF button */}
      <div className="flex flex-col items-center w-full md:w-1/2">
        <ResumePreview formData={formData} />

        <button
          onClick={downloadPDF}
          className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}
