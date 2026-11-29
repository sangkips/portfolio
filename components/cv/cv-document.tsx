import { Document, Font, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { getCv } from "@/lib/content";

type CvData = Awaited<ReturnType<typeof getCv>>;

const navy = "#1f3864";

// Never split words across lines with hyphens.
Font.registerHyphenationCallback((word) => [word]);

const s = StyleSheet.create({
  page: { paddingVertical: 40, paddingHorizontal: 48, fontSize: 9.5, fontFamily: "Helvetica", lineHeight: 1.35, color: "#111" },
  name: { fontSize: 18, fontFamily: "Helvetica-Bold", textAlign: "center", letterSpacing: 0.5 },
  title: { fontSize: 10.5, textAlign: "center", marginTop: 6 },
  contact: { fontSize: 9, textAlign: "center", marginTop: 3 },
  section: { marginTop: 12 },
  heading: { fontSize: 10, fontFamily: "Helvetica-Bold", textTransform: "uppercase", borderBottomWidth: 1, borderBottomColor: navy, paddingBottom: 2, marginBottom: 6 },
  bold: { fontFamily: "Helvetica-Bold" },
  italic: { fontFamily: "Helvetica-Oblique" },
  boldItalic: { fontFamily: "Helvetica-BoldOblique" },
  row: { flexDirection: "row", justifyContent: "space-between" },
  entry: { marginBottom: 8 },
  bullet: { flexDirection: "row", marginTop: 2, paddingLeft: 10 },
  dot: { width: 10 },
  bulletText: { flex: 1 },
});

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((item, i) => (
        <View key={i} style={s.bullet} wrap={false}>
          <Text style={s.dot}>•</Text>
          <Text style={s.bulletText}>{item}</Text>
        </View>
      ))}
    </>
  );
}

export function CvDocument({ profile, experience, cv }: CvData) {
  const contact = [cv.phone, profile.email, cv.location].filter(Boolean).join("  |  ");

  return (
    <Document title={`${profile.name} - CV`} author={profile.name}>
      <Page size="A4" style={s.page}>
        <Text style={s.name}>{profile.name.toUpperCase()}</Text>
        <Text style={s.title}>{cv.title}</Text>
        <Text style={s.contact}>{contact}</Text>

        {cv.summary && (
          <View style={s.section}>
            <Text style={s.heading}>Professional Summary</Text>
            <Text>{cv.summary}</Text>
          </View>
        )}

        {cv.coreSkills.length > 0 && (
          <View style={s.section}>
            <Text style={s.heading}>Core Technical Skills</Text>
            {cv.coreSkills.map((skill) => (
              <Text key={skill.label} style={{ marginBottom: 2 }}>
                <Text style={s.bold}>{skill.label}: </Text>
                {skill.value}
              </Text>
            ))}
          </View>
        )}

        {experience.length > 0 && (
          <View style={s.section}>
            <Text style={s.heading}>Professional Experience</Text>
            {experience.map((job) => (
              <View key={`${job.title}-${job.company}`} style={s.entry}>
                <View wrap={false}>
                  <View style={s.row}>
                    <Text style={s.bold}>{job.title}</Text>
                    <Text style={s.italic}>{job.period.replace(/\s+/g, " ").trim()}</Text>
                  </View>
                  <Text style={s.boldItalic}>{job.company}</Text>
                </View>
                <Bullets items={job.achievements} />
              </View>
            ))}
          </View>
        )}

        {cv.projects.length > 0 && (
          <View style={s.section}>
            <Text style={s.heading}>Projects</Text>
            {cv.projects.map((project) => (
              <View key={project.title} style={s.entry}>
                <View wrap={false}>
                  <Text style={s.bold}>{project.title}</Text>
                  {project.subtitle && <Text style={s.boldItalic}>{project.subtitle}</Text>}
                </View>
                <Bullets items={project.bullets} />
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}
