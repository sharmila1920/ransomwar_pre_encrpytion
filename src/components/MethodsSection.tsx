import { FlaskConical, Brain, Clock, Search } from "lucide-react";

const methods = [
  {
    icon: FlaskConical,
    phase: "Phase 1",
    title: "Dataset Collection",
    description:
      "Ransomware samples executed in a controlled sandbox environment to collect raw behavioral data safely.",
  },
  {
    icon: Clock,
    phase: "Phase 2",
    title: "Enhanced Temporal Data Correlation (ETDC)",
    description:
      "Monitors timestamps of cryptographic APIs, IRPs, and system behaviors to correlate temporal patterns indicative of ransomware.",
  },
  {
    icon: Search,
    phase: "Phase 3",
    title: "Advanced Analysis Integration",
    description:
      "Detects obfuscation, packing, and anti-analysis techniques used by modern ransomware to evade traditional scanners.",
  },
  {
    icon: Brain,
    phase: "Phase 4",
    title: "Feature Extraction & ML",
    description:
      "Creates a pre-encryption feature vector from temporal API correlations to train machine learning models for early-stage detection.",
  },
];

const MethodsSection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs font-mono text-primary tracking-widest uppercase">Methodology</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-foreground">
          How It <span className="text-primary">Works</span>
        </h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-12">
            {methods.map(({ icon: Icon, phase, title, description }, i) => (
              <div
                key={phase}
                className={`relative flex flex-col md:flex-row items-start gap-6 ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1.5 mt-6 glow-primary z-10" />

                {/* Card */}
                <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <div className="p-6 rounded-xl bg-card border border-border hover:border-glow transition-colors duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-xs font-mono text-primary">{phase}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
                  </div>
                </div>

                {/* Spacer */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodsSection;
