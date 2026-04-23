/**
 * Footer Component
 * Design: Glassmorphism + Gradient Depth
 * Features: Minimal footer with copyright and social links
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-background border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Brand */}
            <div>
              <h3 className="font-display text-2xl text-foreground mb-2">
                Anushree <span className="gradient-text">Dhanashetti</span>
              </h3>
              <p className="text-muted-foreground">
                CSE Student | Web Developer | GenAI Enthusiast
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {[
                  { label: "About", id: "about" },
                  { label: "Projects", id: "projects" },
                  { label: "Contact", id: "contact" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className="text-muted-foreground hover:text-accent transition-smooth cursor-pointer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Connect</h4>
              <div className="flex gap-4">
                {[
                  { icon: "GitHub", href: "https://github.com/Anushree-404" },
                  { icon: "LinkedIn", href: "https://linkedin.com/in/anushree-dhanashetti" },
                  { icon: "Email", href: "mailto:anushreedhanashetti@gmail.com" },
                ].map((social) => (
                  <a
                    key={social.icon}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-smooth"
                    title={social.icon}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>© {currentYear} Anushree Dhanashetti. All rights reserved.</p>
            
          </div>
        </div>
      </div>
    </footer>
  );
}