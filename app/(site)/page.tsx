import { Download, Github, Mail, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectCard from "@/components/project-card";
import SkillBadge from "@/components/skill-badge";
import ExperienceItem from "@/components/experience-item";
import ContactForm from "@/components/contact-form";
import { getContent } from "@/lib/content";

export default async function Home() {
  const { profile, services, projects, experience, skills } = await getContent();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="w-full border-b bg-background/95 backdrop-blur sticky top-0 z-40">
        <div className="w-full max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex h-16 items-center justify-between">
            <div className="font-bold text-xl">{profile.name}</div>
            <nav className="hidden md:flex items-center gap-6">
              <a
                href="#about"
                className="text-sm font-medium hover:text-primary"
              >
                About
              </a>
              <a
                href="#skills"
                className="text-sm font-medium hover:text-primary"
              >
                Skills
              </a>
              {services.length > 0 && (
                <a
                  href="#services"
                  className="text-sm font-medium hover:text-primary"
                >
                  Services
                </a>
              )}
              <a
                href="#projects"
                className="text-sm font-medium hover:text-primary"
              >
                Projects
              </a>
              <a
                href="#experience"
                className="text-sm font-medium hover:text-primary"
              >
                Experience
              </a>
              <a
                href="#contact"
                className="text-sm font-medium hover:text-primary"
              >
                Contact
              </a>
            </nav>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </a>
              </Button>
              <Button variant="ghost" size="icon">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <main>
        <div className="w-full max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 py-8">
          {/* Hero Section */}
          <section className="py-12 md:py-24 flex flex-col md:flex-row items-center justify-center text-center gap-8">
            <div className="flex-1">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                {profile.headline}
              </h1>
              <p className="mt-4 text-xl text-muted-foreground">
                {profile.tagline}
              </p>
              <div className="mt-8 flex gap-4 justify-center text-center">
                <Button>
                  <a href="#contact">Get in touch</a>
                </Button>
                <Button variant="outline" asChild>
                  <a
                    href="/cv.pdf"
                    download={`${profile.name.replace(/\s+/g, "_")}_CV.pdf`}
                  >
                    <Download className="h-4 w-4" />
                    Download CV
                  </a>
                </Button>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="py-12 border-t">
            <h2 className="text-3xl font-bold mb-8">About Me</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                {profile.about.map((paragraph, i) => (
                  <p key={i} className={`text-lg${i > 0 ? " mt-4" : ""}`}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Quick Facts</h3>
                <ul className="space-y-2">
                  {profile.quickFacts.map((fact) => (
                    <li key={fact.label} className="flex items-center gap-2">
                      <span className="text-xl font-semibold">{fact.label}:</span>
                      {fact.value}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="py-12 border-t">
            <h2 className="text-3xl font-bold mb-8">Skills</h2>

            <div className="space-y-8">
              {skills.map((category) => (
                <div key={category.name}>
                  <h3 className="text-xl font-semibold mb-4">{category.name}</h3>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill) => (
                      <SkillBadge
                        key={skill.name}
                        name={skill.name}
                        level={skill.level ?? 0}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Services Section */}
          {services.length > 0 && (
            <section id="services" className="py-12 border-t">
              <h2 className="text-3xl font-bold mb-8">What I Build</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <div key={service.title} className="bg-muted p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects Section */}
          <section id="projects" className="py-12 border-t">
            <h2 className="text-3xl font-bold mb-8">Projects</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  technologies={[...project.technologies]}
                  category={project.category}
                  status={project.status}
                  client={project.client || undefined}
                  githubUrl={project.githubUrl || undefined}
                  liveUrl={project.liveUrl || undefined}
                />
              ))}
            </div>
          </section>

          {/* Experience Section */}
          <section id="experience" className="py-12 border-t">
            <h2 className="text-3xl font-bold mb-8">Experience</h2>

            <div className="space-y-8">
              {experience.map((job) => (
                <ExperienceItem
                  key={`${job.title}-${job.company}`}
                  title={job.title}
                  company={job.company}
                  period={job.period}
                  description={job.description}
                  achievements={[...job.achievements]}
                />
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="py-12 border-t">
            <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-lg mb-4">{profile.contactIntro}</p>

                <div className="space-y-4 mt-6">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <a
                      href={`mailto:${profile.email}`}
                      className="hover:text-primary"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Github className="h-5 w-5 text-primary" />
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary"
                    >
                      {profile.github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-primary" />
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary"
                    >
                      {profile.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </a>
                  </div>
                </div>
              </div>
              <ContactForm />
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 md:py-0">
        <div className="w-full max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-4 md:h-16">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
