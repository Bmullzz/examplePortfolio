import { Mail, MapPin, Github, Linkedin, Twitter, FileText } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section Header */}
          <span className="font-mono text-primary text-sm">// let's connect</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-12">
            I'm currently looking for new opportunities and my inbox is always open. 
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail size={20} className="text-primary" />
              <a href="mailto:brian@zipcodewilmington.com" className="hover:text-foreground transition-colors">
                brian@zipcodewilmington.com
              </a>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={20} className="text-primary" />
              <span>Wilmington, DE</span>
            </div>
          </div>

          {/* CTA Button */}
          <a
            href="brian@zipcodewilmington.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all glow text-lg"
          >
            <Mail size={20} />
            Say Hello
          </a>

          {/* Social Links */}
          <div className="mt-16 pt-12 border-t border-border">
            <p className="text-sm text-muted-foreground mb-6">Find me on the web</p>
            <div className="flex items-center justify-center gap-6">
              <a
                href="https://github.com/bmullzz"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-card border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground transition-all hover:scale-110"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/b-mullin-dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-card border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground transition-all hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-card border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground transition-all hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter size={24} />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-card border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground transition-all hover:scale-110"
                aria-label="Resume"
              >
                <FileText size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
