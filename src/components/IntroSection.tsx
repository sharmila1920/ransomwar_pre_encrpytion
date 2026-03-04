import { AlertTriangle, FileWarning, ShieldAlert } from "lucide-react";

const IntroSection = () => {
  return (
    <section className="py-24 px-6 bg-grid">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs font-mono text-primary tracking-widest uppercase">Introduction</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          The Growing Threat of <span className="text-primary">Ransomware</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: AlertTriangle,
              title: "The Threat",
              description:
                "Ransomware attacks pose a critical threat to data integrity and organizational security, often leading to severe financial losses.",
            },
            {
              icon: FileWarning,
              title: "The Problem",
              description:
                "Traditional detection methods respond after encryption has begun, leaving victims with little recourse to recover their data.",
            },
            {
              icon: ShieldAlert,
              title: "Our Solution",
              description:
                "Early detection by monitoring unusual file activity, process execution, and resource usage patterns before encryption starts.",
            },
          ].map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="p-6 rounded-xl bg-card border border-border hover:border-glow transition-colors duration-300 glow-primary"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
