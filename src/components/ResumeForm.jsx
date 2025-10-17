import React from "react";

export default function ResumeForm({ formData, setFormData, generateSummary }) {
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full md:w-1/2 p-6 bg-white shadow-lg rounded-2xl">
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">Resume Details</h2>
      <div className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
        <input
          type="text"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
        <input
          type="text"
          name="education"
          placeholder="Education"
          value={formData.education}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
        <textarea
          name="skills"
          placeholder="Skills (comma separated)"
          value={formData.skills}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
        <textarea
          name="projects"
          placeholder="Projects (comma separated)"
          value={formData.projects}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
        <textarea
          name="achievements"
          placeholder="Achievements (comma separated)"
          value={formData.achievements}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
        <button
          onClick={generateSummary}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full"
        >
          Generate Summary
        </button>
      </div>
    </div>
  );
}
