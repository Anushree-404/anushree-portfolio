import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Trophy } from "lucide-react";

/**
 * Projects Section Component
 * Design: Glassmorphism + Gradient Depth
 * Features: Glassmorphic cards, tech stack badges, hover animations
 */
export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "RehabAR",
      description: "AR-based physiotherapy assistant that provides real-time guidance and posture correction using MediaPipe and Unity.",
      techStack: ["Blender", "Maya", "Unity", "MediaPipe", "Python", "Flask"],
      achievement: "Runner-Up, Virtuovation 2.0 Hackathon, BNMIT 2026",
      featured: true,
      links: {
        github: "https://github.com/Anushree-404/RehabAR",
        demo: "https://github.com/Anushree-404/RehabAR",
      },
    },
    {
      id: 2,
      title: "Lost and Found System",
      description: "Campus web application for reporting and tracking lost and found items with real-time notifications.",
      techStack: ["HTML", "CSS", "JavaScript", "Node.js", "PHP"],
      links: {
        github: "",
        demo: "",
      },
    },
    {
      id: 3,
      title: "QRCodeGenerator",
      description: "Dynamic QR code generator with customizable styling and batch generation capabilities.",
      techStack: ["HTML", "CSS", "JavaScript"],
      links: {
        github: "https://github.com/Anushree-404/QRCodeGenerator",
        demo: "https://github.com/Anushree-404/QRCodeGenerator",
      },
    },
    {
      id: 4,
      title: "To-Do List",
      description: "Feature-rich task management application with local storage persistence and category organization.",
      techStack: ["HTML", "CSS", "JavaScript"],
      links: {
        github: "https://github.com/Anushree-404/To-Do-List",
        demo: "https://github.com/Anushree-404/To-Do-List",
      },
    },
    {
      id: 5,
      title: "Digital Clock",
      description: "Real-time digital clock with 24-hour toggle, timezone support, and smooth animations.",
      techStack: ["HTML", "CSS", "JavaScript"],
      links: {
        github: "https://github.com/Anushree-404/digital-Clock",
        demo: "https://github.com/Anushree-404/digital-Clock",
      },
    },
  ];

  return (
    <section id="projects" className="relative py-20 md:py-32 bg-background overflow-hidden">
      {/* Background gradient elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-secondary mx-auto rounded-full" />
        </div>

        {/* Featured Project */}
        {projects[0] && (
          <div className="mb-16 animate-fade-in-up flex justify-center">
            <div className="w-full max-w-5xl">
            <div className="glass-card p-8 md:p-12 hover-lift group">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Trophy className="w-6 h-6 text-accent" />
                    <h3 className="font-display text-3xl md:text-4xl text-foreground">
                      {projects[0].title}
                    </h3>
                  </div>
                  <p className="text-sm text-accent font-semibold">
                    {projects[0].achievement}
                  </p>
                </div>
              </div>
            </div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {projects[0].description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {projects[0].techStack.map((tech) => (
                  <Badge
                    key={tech}
                    className="px-3 py-1 bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-4">
                <Button
                  asChild
                  className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
                >
                  <a href={projects[0].links.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-accent text-accent hover:bg-accent/10 gap-2"
                >
                  <a href={projects[0].links.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                    View Project
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.slice(1).map((project, index) => (
            <div
              key={project.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${(index + 1) * 0.1}s` }}
            >
              <div className="glass-card p-6 h-full flex flex-col hover-lift group">
                <h3 className="font-display text-2xl text-foreground mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <Badge
                      key={tech}
                      className="px-2 py-1 text-xs bg-secondary/20 text-secondary border border-secondary/30"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.techStack.length > 3 && (
                    <Badge className="px-2 py-1 text-xs bg-muted text-muted-foreground border border-border">
                      +{project.techStack.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Only show buttons if links exist */}
                {(project.links.github || project.links.demo) && (
                  <div className="flex gap-2">
                    {project.links.github && (
                      <Button
                        asChild
                        size="sm"
                        className="bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    )}
                    {project.links.demo && (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="border-accent text-accent hover:bg-accent/10"
                      >
                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}