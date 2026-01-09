import { Code2, Lightbulb, Users, Zap } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, well-documented code that others can easily understand and build upon.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    description: "Approaching complex challenges with creative solutions and a systematic debugging mindset.",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Collaborating effectively in agile environments and contributing to team success.",
  },
  {
    icon: Zap,
    title: "Fast Learner",
    description: "Quickly adapting to new technologies and frameworks to deliver results.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-primary text-sm">// about me</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Get To Know <span className="text-gradient">Me</span>
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text Content */}
          <div className="space-y-6">
            <div className="p-6 bg-card rounded-xl border border-border card-hover">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm an <span className="text-foreground font-medium">Experienced Software Engineer</span> from 
                Wilmington, DE with a passion for full-stack development. I graduated from Zip Code Wilmington in 2017 and have previously worked at Barclay's and J.P. Morgan Chase. I am currently employed at Zip Code Wilmington.
              </p>
            </div>
            
            <div className="p-6 bg-card rounded-xl border border-border card-hover">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I have <span className="text-foreground font-medium">9 years of experience</span> working with Java, Spring, Solidity, and many other related technologies. I am particularly passionate
                about <span className="text-primary">smart contract development</span> and helping others to get started in their careers.
              </p>
            </div>
            
            <div className="p-6 bg-card rounded-xl border border-border card-hover">
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding, you'll find me building relationships, meeting with interns, and learning more about areas that interest me.
              </p>
            </div>
          </div>
          
          {/* Right - Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="p-6 bg-card rounded-xl border border-border card-hover group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
