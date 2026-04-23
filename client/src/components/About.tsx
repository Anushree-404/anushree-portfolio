import { Badge } from "@/components/ui/badge";
import { BookOpen, Bot, Code2 } from "lucide-react";

export default function About() {
  const skills = [
    "Python", "Java", "Google Cloud",
    "AI", "LLM", "Data Analysis",
    "Web Development", "Network Security",
  ];

  const focuses = [
    { icon: <Code2 className="w-6 h-6" />, label: "Full-Stack Development", color: "text-accent border-accent/30 bg-accent/10" },
    { icon: <Bot className="w-6 h-6" />, label: "GenAI", color: "text-secondary border-secondary/30 bg-secondary/10" },
    { icon: <BookOpen className="w-6 h-6" />, label: "Continuous Learning", color: "text-accent border-accent/30 bg-accent/10" },
  ];

  return (
    <section id="about" className="relative py-20 md:py-32 bg-background overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">

          {/* Section Title */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-accent to-secondary mx-auto rounded-full" />
          </div>

          {/* Bio + Photo */}
          
            <div className="animate-fade-in-up space-y-6">
              <p className="text-lg text-foreground leading-relaxed">
                I'm a passionate Computer Science Engineering student at Alva's Institute of Engineering and Technology, Moodbidri. With a strong foundation in full-stack development and emerging technologies, I'm dedicated to building innovative solutions that solve real-world problems.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My journey in tech has been marked by continuous learning and hands-on experience. From developing AR-based applications to building scalable web platforms, I bring creativity and technical excellence to every project.
              </p>
            </div>

            
          

          {/* Education Card */}
          {/* Education Card */}
<div className="glass-card p-6 mt-10 mb-8 animate-fade-in-up hover-lift">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-accent" />
              <h3 className="font-display text-xl text-foreground font-bold">Education</h3>
            </div>
            <p className="text-accent font-semibold text-lg mb-1">
              B.E. in Computer Science and Engineering
            </p>
            <p className="text-foreground mb-1">
              Alva's Institute of Engineering and Technology, Moodbidri
            </p>
            <p className="text-muted-foreground text-sm">Expected Graduation: 2027</p>
          </div>

          {/* Focus Areas */}
          <div className="grid grid-cols-3 gap-4 mb-10 animate-fade-in-up">
            {focuses.map((item) => (
              <div
                key={item.label}
                className={`glass-card p-5 flex flex-col items-center justify-center gap-3 text-center border hover-lift ${item.color}`}
              >
                {item.icon}
                <p className="font-semibold text-sm text-foreground">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Technical Skills */}
          <div className="animate-fade-in-up">
            <div className="glass-card p-8 hover-lift">
              <h3 className="font-display text-xl text-foreground font-bold mb-6">
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    className="px-4 py-2 text-sm font-semibold bg-muted text-foreground border border-border hover:bg-accent/20 hover:text-accent hover:border-accent/40 transition-smooth cursor-pointer"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}