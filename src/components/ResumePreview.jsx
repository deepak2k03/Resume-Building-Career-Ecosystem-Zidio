import React from "react";

export default function ResumePreview({ formData }) {
  return (
    <div
      id="resume-preview"
      className="w-full md:w-1/2 p-6 bg-white shadow-lg rounded-2xl min-h-[500px]"
    >
      <h2 className="text-3xl font-bold mb-2">{formData.name || "Your Name"}</h2>
      <p className="text-gray-600 mb-4">{formData.email || "your.email@example.com"}</p>

      <h3 className="text-lg font-semibold text-blue-700 mt-4">Summary</h3>
      <p className="text-gray-700 mb-4">
        {formData.summary || "Click 'Generate Summary' to create a professional summary."}
      </p>

      <h3 className="text-lg font-semibold text-blue-700">Education</h3>
      <p className="text-gray-700 mb-4">
        {formData.education || "Your education details here."}
      </p>

      <h3 className="text-lg font-semibold text-blue-700">Skills</h3>
      <ul className="list-disc list-inside text-gray-700 mb-4">
        {formData.skills
          ? formData.skills.split(",").map((skill, idx) => <li key={idx}>{skill.trim()}</li>)
          : <li>Add your skills</li>}
      </ul>

      <h3 className="text-lg font-semibold text-blue-700">Projects</h3>
      <ul className="list-disc list-inside text-gray-700 mb-4">
        {formData.projects
          ? formData.projects.split(",").map((proj, idx) => <li key={idx}>{proj.trim()}</li>)
          : <li>Add your projects</li>}
      </ul>

      <h3 className="text-lg font-semibold text-blue-700">Achievements</h3>
      <ul className="list-disc list-inside text-gray-700">
        {formData.achievements
          ? formData.achievements.split(",").map((ach, idx) => <li key={idx}>{ach.trim()}</li>)
          : <li>Add your achievements</li>}
      </ul>
    </div>
  );
}
