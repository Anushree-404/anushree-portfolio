import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      id: 1,
      title: "IBM Web Development",
      issuer: "IBM",
      description:
        "Comprehensive web development fundamentals and best practices",
      icon: "🌐",
    },
    {
      id: 2,
      title: "IBM Networking",
      issuer: "IBM",
      description: "Network architecture and protocols fundamentals",
      icon: "🔗",
    },
    {
      id: 3,
      title: "Deloitte Cyber Simulation",
      issuer: "Deloitte",
      description:
        "Cybersecurity threat analysis and response simulation",
      icon: "🔐",
    },
    {
      id: 4,
      title: "Google Networking",
      issuer: "Google",
      description:
        "Cloud networking and infrastructure essentials",
      icon: "☁️",
    },
    {
      id: 5,
      title: "Google Cloud Digital Leader",
      issuer: "Google Cloud",
      description:
        "Digital transformation and cloud strategy",
      icon: "🚀",
    },
    {
      id: 6,
      title: "Java FullStack",
      issuer: "Board Infinity",
      description:
        "Complete Java full-stack development certification",
      icon: "☕",
    },
  ];

  return (
    <section
      id="certifications"
      className="relative py-20 md:py-32 bg-background overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            <span className="gradient-text">Certifications</span> & Credentials
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-secondary mx-auto rounded-full" />
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">

          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-accent to-secondary opacity-30"></div>

          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className={`relative flex items-start md:items-center mb-12 animate-fade-in-up ${
                index % 2 === 0
                  ? "md:flex-row"
                  : "md:flex-row-reverse"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-background shadow-lg z-10"></div>

              {/* Card */}
              <div className="ml-12 md:ml-0 md:w-1/2">
                <div className="glass-card p-6 hover-lift group transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,240,255,0.15)]">
                  
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-3xl">{cert.icon}</div>
                    <Award className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl text-foreground mb-2">
                    {cert.title}
                  </h3>

                  {/* Issuer */}
                  <Badge className="w-fit mb-3 bg-accent/20 text-accent border border-accent/30">
                    {cert.issuer}
                  </Badge>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 max-w-5xl mx-auto">
          {[
            { label: "Certifications", value: "6+" },
            { label: "Skills Mastered", value: "8+" },
            { label: "Projects Completed", value: "10+" },
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-card p-8 text-center hover-lift animate-fade-in-up"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              <p className="text-4xl md:text-5xl font-display gradient-text mb-2">
                {stat.value}
              </p>
              <p className="text-muted-foreground font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}