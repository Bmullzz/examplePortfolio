import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "TaskFlow",
    description: "A full-stack task management app with real-time collaboration, drag-and-drop functionality, and team workspaces.",
    tech: ["React", "Node.js", "PostgreSQL", "Socket.io"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    title: "WeatherNow",
    description: "A beautiful weather application with 7-day forecasts, location-based data, and interactive maps.",
    tech: ["TypeScript", "React", "OpenWeather API", "Tailwind"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    title: "DevBlog",
    description: "A markdown-powered blog platform with syntax highlighting, tags, and SEO optimization.",
    tech: ["Next.js", "MDX", "Prisma", "Vercel"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    title: "Budget Tracker",
    description: "Personal finance app with expense categorization and monthly reports.",
    tech: ["React", "Chart.js", "Firebase"],
    github: "https://github.com",
  },
  {
    title: "Recipe Finder",
    description: "Search recipes by ingredients with dietary filters and save favorites.",
    tech: ["Vue.js", "Spoonacular API", "Vuex"],
    github: "https://github.com",
  },
  {
    title: "Portfolio v1",
    description: "My first portfolio website built while learning web development.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com",
  },
];

const Projects = () => {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-primary text-sm">// my work</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Here are some projects I've built that showcase my skills and passion for development.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {featuredProjects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-card rounded-xl border border-border p-6 card-hover flex flex-col"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <Folder className="w-10 h-10 text-primary" />
                <div className="flex items-center gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="GitHub"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="Live Demo"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 flex-grow">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs font-mono bg-code rounded text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-muted-foreground">
            Other Noteworthy Projects
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherProjects.map((project) => (
            <div
              key={project.title}
              className="bg-card/50 rounded-lg border border-border p-4 card-hover"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">{project.title}</h4>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github size={16} />
                  </a>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
              <div className="flex flex-wrap gap-1">
                {project.tech.map((tech) => (
                  <span key={tech} className="text-xs font-mono text-primary/70">
                    {tech}
                    {project.tech.indexOf(tech) < project.tech.length - 1 && " · "}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
