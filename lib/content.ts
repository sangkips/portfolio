import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "@/keystatic.config";

// Reads the JSON files in /content (edited through /keystatic).
const reader = createReader(process.cwd(), keystaticConfig);

export async function getContent() {
  const [profile, services, projects, experience, skills] = await Promise.all([
    reader.singletons.profile.readOrThrow(),
    reader.singletons.services.read(),
    reader.singletons.projects.read(),
    reader.singletons.experience.read(),
    reader.singletons.skills.read(),
  ]);
  return {
    profile,
    services: services?.items ?? [],
    projects: projects?.items ?? [],
    experience: experience?.items ?? [],
    skills: skills?.categories ?? [],
  };
}

export async function getCv() {
  const [profile, experience, cv] = await Promise.all([
    reader.singletons.profile.readOrThrow(),
    reader.singletons.experience.read(),
    reader.singletons.cv.readOrThrow(),
  ]);
  return { profile, experience: experience?.items ?? [], cv };
}
