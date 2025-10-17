import React from "react";
import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 12, fontFamily: "Helvetica", color: "#1F2937", backgroundColor: "#fff" },
  section: { marginBottom: 16 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 4 },
  subtitle: { fontSize: 14, fontWeight: "bold", marginBottom: 4, color: "#1D4ED8" },
  text: { fontSize: 12, marginBottom: 4 },
  listItem: { marginLeft: 12, marginBottom: 2 },
});

export default function ResumePdf({ formData }) {
  const skills = formData.skills ? formData.skills.split(",") : [];
  const projects = formData.projects ? formData.projects.split(",") : [];
  const achievements = formData.achievements ? formData.achievements.split(",") : [];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.title}>{formData.name || "Your Name"}</Text>
          <Text style={styles.text}>{formData.email || "your.email@example.com"}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitle}>Summary</Text>
          <Text style={styles.text}>{formData.summary || "Click 'Generate Summary' to create a summary."}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitle}>Education</Text>
          <Text style={styles.text}>{formData.education || "Your education details here."}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitle}>Skills</Text>
          {skills.length > 0
            ? skills.map((s, i) => <Text key={i} style={styles.listItem}>• {s.trim()}</Text>)
            : <Text style={styles.text}>Add your skills</Text>}
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitle}>Projects</Text>
          {projects.length > 0
            ? projects.map((p, i) => <Text key={i} style={styles.listItem}>• {p.trim()}</Text>)
            : <Text style={styles.text}>Add your projects</Text>}
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitle}>Achievements</Text>
          {achievements.length > 0
            ? achievements.map((a, i) => <Text key={i} style={styles.listItem}>• {a.trim()}</Text>)
            : <Text style={styles.text}>Add your achievements</Text>}
        </View>
      </Page>
    </Document>
  );
}
