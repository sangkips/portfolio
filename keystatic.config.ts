import { config, fields, singleton } from "@keystatic/core";

// Without GitHub app env vars, edits are written straight to the files in
// /content (use with `npm run dev`). Once the Keystatic GitHub app is set up
// and its env vars are present, edits made at /keystatic are committed to
// GitHub and Vercel redeploys the site.
const storage = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG
  ? ({ kind: "github", repo: "sangkips/portfolio" } as const)
  : ({ kind: "local" } as const);

const json = { data: "json" } as const;

export default config({
  storage,
  ui: {
    brand: { name: "Portfolio" },
    navigation: {
      Content: ["profile", "services", "projects", "experience", "skills"],
      "Downloadable CV": ["cv"],
    },
  },
  singletons: {
    profile: singleton({
      label: "Profile & About",
      path: "content/profile",
      format: json,
      schema: {
        name: fields.text({ label: "Name" }),
        headline: fields.text({ label: "Hero headline" }),
        tagline: fields.text({ label: "Hero tagline", multiline: true }),
        about: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
          label: "About paragraphs",
          itemLabel: (p) => p.value.slice(0, 60) || "Paragraph",
        }),
        quickFacts: fields.array(
          fields.object({
            label: fields.text({ label: "Label" }),
            value: fields.text({ label: "Value" }),
          }),
          {
            label: "Quick facts",
            itemLabel: (p) => `${p.fields.label.value}: ${p.fields.value.value}`,
          }
        ),
        contactIntro: fields.text({ label: "Contact section text", multiline: true }),
        email: fields.text({ label: "Email" }),
        github: fields.text({ label: "GitHub URL" }),
        linkedin: fields.text({ label: "LinkedIn URL" }),
      },
    }),

    services: singleton({
      label: "Services (what I build)",
      path: "content/services",
      format: json,
      schema: {
        items: fields.array(
          fields.object({
            title: fields.text({ label: "Title" }),
            description: fields.text({ label: "Description", multiline: true }),
          }),
          { label: "Services", itemLabel: (p) => p.fields.title.value || "Service" }
        ),
      },
    }),

    projects: singleton({
      label: "Projects",
      path: "content/projects",
      format: json,
      schema: {
        items: fields.array(
          fields.object({
            title: fields.text({ label: "Title" }),
            description: fields.text({ label: "Description", multiline: true }),
            category: fields.select({
              label: "Category",
              options: [
                { label: "Web app", value: "Web app" },
                { label: "Mobile app", value: "Mobile app" },
                { label: "POS / Retail", value: "POS / Retail" },
                { label: "Club management", value: "Club management" },
                { label: "Data", value: "Data" },
                { label: "AI", value: "AI" },
                { label: "DevOps / Infrastructure", value: "DevOps / Infrastructure" },
                { label: "Backend service", value: "Backend service" },
                { label: "Other", value: "Other" },
              ],
              defaultValue: "Web app",
            }),
            status: fields.select({
              label: "Status",
              options: [
                { label: "Live", value: "live" },
                { label: "In progress", value: "in-progress" },
                { label: "Completed", value: "completed" },
              ],
              defaultValue: "completed",
            }),
            client: fields.text({
              label: "Client (optional)",
              description: "Leave empty for personal projects",
            }),
            technologies: fields.array(fields.text({ label: "Technology" }), {
              label: "Technologies",
              itemLabel: (p) => p.value,
            }),
            githubUrl: fields.text({ label: "GitHub URL (optional)" }),
            liveUrl: fields.text({ label: "Live URL (optional)" }),
          }),
          {
            label: "Projects",
            itemLabel: (p) =>
              `${p.fields.title.value || "Project"} (${p.fields.status.value})`,
          }
        ),
      },
    }),

    experience: singleton({
      label: "Experience",
      path: "content/experience",
      format: json,
      schema: {
        items: fields.array(
          fields.object({
            title: fields.text({ label: "Job title" }),
            company: fields.text({ label: "Company" }),
            period: fields.text({ label: "Period", description: "e.g. 2024 August - Present" }),
            description: fields.text({ label: "Description", multiline: true }),
            achievements: fields.array(fields.text({ label: "Achievement", multiline: true }), {
              label: "Key achievements",
              itemLabel: (p) => p.value.slice(0, 60) || "Achievement",
            }),
          }),
          {
            label: "Experience",
            itemLabel: (p) => `${p.fields.title.value} @ ${p.fields.company.value}`,
          }
        ),
      },
    }),

    skills: singleton({
      label: "Skills",
      path: "content/skills",
      format: json,
      schema: {
        categories: fields.array(
          fields.object({
            name: fields.text({ label: "Category name" }),
            skills: fields.array(
              fields.object({
                name: fields.text({ label: "Skill" }),
                level: fields.integer({
                  label: "Level (0-100)",
                  defaultValue: 70,
                  validation: { min: 0, max: 100 },
                }),
              }),
              {
                label: "Skills",
                itemLabel: (p) => `${p.fields.name.value} (${p.fields.level.value})`,
              }
            ),
          }),
          { label: "Skill categories", itemLabel: (p) => p.fields.name.value || "Category" }
        ),
      },
    }),
    cv: singleton({
      label: "CV (PDF download)",
      path: "content/cv",
      format: json,
      schema: {
        title: fields.text({ label: "Title under your name" }),
        phone: fields.text({ label: "Phone (leave empty to hide)" }),
        location: fields.text({ label: "Location" }),
        summary: fields.text({ label: "Professional summary", multiline: true }),
        coreSkills: fields.array(
          fields.object({
            label: fields.text({ label: "Group" }),
            value: fields.text({ label: "Skills", multiline: true }),
          }),
          { label: "Core technical skills", itemLabel: (p) => p.fields.label.value || "Skill group" }
        ),
        projects: fields.array(
          fields.object({
            title: fields.text({ label: "Title" }),
            subtitle: fields.text({ label: "Subtitle", description: "e.g. Personal Project" }),
            bullets: fields.array(fields.text({ label: "Point", multiline: true }), {
              label: "Points",
              itemLabel: (p) => p.value.slice(0, 60) || "Point",
            }),
          }),
          { label: "Projects (CV only)", itemLabel: (p) => p.fields.title.value || "Project" }
        ),
      },
    }),
  },
});
