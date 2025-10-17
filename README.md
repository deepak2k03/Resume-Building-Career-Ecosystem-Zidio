# Resume Preview & Customization Module

## 🎯 Objective
A responsive React-based resume builder that lets users input personal, educational, and professional details and view a live preview.

## 🧩 Approach
Implemented a clean and modern two-pane layout — form inputs on the left and a live resume preview on the right. The app uses React state management for real-time dynamic updates. It integrates `jsPDF` and `html2canvas` for PDF downloads and includes an **auto-summary generator** for personalized resume summaries.

## 🛠️ Tools Used
- **React** – for building the user interface
- **TailwindCSS** – for styling and responsive design
- **jsPDF** – for generating PDF resumes
- **html2canvas** – for converting HTML preview into an image for PDF export

## 🔗 Integration Role
This module serves as the **user-facing interface** of the Resume System ecosystem. In the complete system, it will be connected to backend APIs for fetching verified achievements, internships, and courses — enabling real-time resume updates.

## 🚀 Features
- 🧠 Real-time Resume Preview
- ✍️ Auto-generated Professional Summary
- 📄 PDF Download Option
- 💻 Responsive Layout (Form + Preview)
- 🎨 Minimal, Modern UI

## ⚙️ Installation & Setup
1. Clone this repository:
   ```bash
   git clone <your-repo-link>
   ```
2. Navigate to the project folder:
   ```bash
   cd resume-preview-module
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

## 📦 Required Dependencies
```bash
npm install jspdf html2canvas
```

## 📘 Folder Structure
```
resume-system/
 ┣ src/
 ┃ ┣ utils/
     ┣ generateSummary.js
 ┃ ┣ components/
 ┃ ┃ ┣ ResumeForm.jsx
 ┃ ┃ ┣ ResumePreview.jsx
 ┃ ┃ ┗ SummaryGenerator.jsx
 ┃ ┣ App.jsx
 ┃ ┗ index.css
 ┣ package.json
 ┗ README.md
```

## 🧾 Usage
1. Fill in your personal, educational, and professional details.
2. Click **Generate Summary** to create a professional resume summary automatically.
3. Preview your resume live on the right side.
4. Click **Download PDF** to save your resume.

## ✨ Future Integration
- Connect with backend APIs to auto-fetch data from verified sources (internships, hackathons, courses).
- Enable custom resume templates and export formats.

---
**Developed by:** Deepak Singh  
**For:** Resume System – Trial Task
