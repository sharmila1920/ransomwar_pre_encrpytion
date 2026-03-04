import { Shield, Lock, Eye, Cpu, Database, Activity } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center gradient-hero bg-grid overflow-hidden">
      {/* Hero background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: `url(${heroBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      {/* Floating orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-primary/5 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-accent/5 blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-glow bg-secondary/50 mb-8">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-sm font-mono text-primary">CSE Research Project</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          <span className="text-foreground">Ransomware</span>
          <br />
          <span className="text-primary glow-text">Pre-Encryption</span>
          <br />
          <span className="text-foreground">Detection</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
          Early detection of ransomware through unusual file activity, process execution, 
          and resource usage patterns — before encryption begins.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {[
            { icon: Eye, label: "Monitoring" },
            { icon: Cpu, label: "ML Models" },
            { icon: Database, label: "Sandbox Analysis" },
            { icon: Activity, label: "Early Detection" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-glow glow-primary"
            >
              <Icon className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">{label}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Lock className="w-4 h-4" />
          <span className="text-sm font-mono">Department of Computer Science & Engineering</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
