import { Trophy } from "lucide-react";

export default function Achievements() {
  const achievements = [
    {
      id: 1,
      title: "Runner-Up",
      event: "AR/VR Hackathon",
      organization: "BNMIT Bangalore",
      year: "2026",
      category: "Healthcare Domain",
      description:
        "Developed RehabAR, an innovative AR-based physiotherapy assistant that won recognition for its practical application and technical excellence.",
    },
  ];

  return (
    <section id="achievements" className="relative py-20 md:py-32 bg-background overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-secondary/5" />

      <div className="container mx-auto px-4 relative z-10">

        {/* Title */}
        <div className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Awards & <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-secondary mx-auto rounded-full" />
        </div>

        {/* MAIN CARD */}
        <div className="max-w-4xl mx-auto space-y-10">
          {achievements.map((achievement) => (
            <div key={achievement.id}>
              <div className="glass-card p-8 md:p-10 hover-lift">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">

                  {/* ICON */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-accent to-secondary rounded-full blur-xl opacity-40" />
                      <div className="relative bg-background rounded-full p-5 border border-accent/30">
                        <Trophy className="w-10 h-10 text-accent" />
                      </div>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="flex-1 text-center md:text-left space-y-4">
                    <div>
                      <h3 className="font-display text-3xl md:text-4xl text-foreground mb-2">
                        {achievement.title}
                      </h3>
                      <p className="text-lg text-accent font-semibold">
                        {achievement.event} • {achievement.year}
                      </p>
                    </div>

                    {/* TAGS */}
                    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                      <span className="px-4 py-2 bg-accent/20 text-accent border border-accent/30 rounded-full text-sm font-semibold">
                        {achievement.organization}
                      </span>
                      <span className="px-4 py-2 bg-secondary/20 text-secondary border border-secondary/30 rounded-full text-sm font-semibold">
                        {achievement.category}
                      </span>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto md:mx-0">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* HIGHLIGHTS */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 mt-16">
          {[
            {
              title: "Innovation",
              description: "Pioneering AR/VR solutions for healthcare and wellness",
            },
            {
              title: "Excellence",
              description: "Recognized for technical depth and creative problem-solving",
            },
          ].map((highlight, index) => (
            <div key={index} className="glass-card p-6 hover-lift text-center md:text-left">
              <h4 className="font-display text-xl text-foreground mb-2">
                {highlight.title}
              </h4>
              <p className="text-muted-foreground">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}