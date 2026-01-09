const skillCategories = [
  {
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java", "SQL", "HTML/CSS"],
  },
  {
    title: "Frontend",
    skills: ["React", "Vue.js", "Next.js", "Tailwind CSS", "Sass", "Framer Motion"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "Django", "REST APIs", "GraphQL", "PostgreSQL"],
  },
  {
    title: "Tools & Others",
    skills: ["Git", "Docker", "AWS", "Figma", "Jest", "Agile/Scrum"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-primary text-sm">// skills</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            My <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Technologies and tools I've worked with and continue to learn.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="bg-card rounded-xl border border-border p-6 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="font-mono text-primary text-sm mb-4">
                {`{ ${category.title} }`}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-md hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Currently Learning */}
        <div className="mt-12 text-center">
          <div className="inline-block px-6 py-4 bg-card rounded-xl border border-border">
            <p className="text-muted-foreground">
              <span className="text-primary font-mono">Currently learning:</span>{" "}
              <span className="text-foreground">Rust, Three.js, and System Design</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
