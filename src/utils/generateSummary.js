export default function generateSummary(formData, setFormData) {
  const { name, education, skills, projects } = formData;

  const skillList = skills ? skills.split(",").slice(0, 3).join(", ") : "";
  const projectList = projects ? projects.split(",").slice(0, 2).join(", ") : "";

  const summary = `${name || "The candidate"} is a passionate individual pursuing ${
    education || "higher education"
  }, skilled in ${skillList || "various technologies"}. Experienced in projects like ${
    projectList || "multiple real-world applications"
  }, demonstrating strong problem-solving and development abilities.`;

  setFormData({ ...formData, summary });
}
