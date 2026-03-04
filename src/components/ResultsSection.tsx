import { CheckCircle, TrendingUp, Target, BarChart3 } from "lucide-react";

const metrics = [
  { label: "Random Forest", accuracy: "99.38%", icon: BarChart3 },
  { label: "Decision Tree", accuracy: "98.92%", icon: TrendingUp },
  { label: "SVM", accuracy: "97.85%", icon: Target },
  { label: "Overall Detection", accuracy: "98.72%", icon: CheckCircle },
];

const ResultsSection = () => {
  return (
    <section className="py-24 px-6 bg-grid">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs font-mono text-primary tracking-widest uppercase">Results</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-foreground">
          Detection <span className="text-primary">Performance</span>
        </h2>

        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
          The classifiers achieved high accuracy, precision, and recall. Decision Tree and SVM 
          showed the best overall performance in identifying ransomware at its pre-encryption stage.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {metrics.map(({ label, accuracy, icon: Icon }) => (
            <div
              key={label}
              className="p-6 rounded-xl bg-card border border-border text-center hover:border-glow transition-colors duration-300 glow-primary"
            >
              <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold font-mono text-primary mb-1">{accuracy}</div>
              <div className="text-xs text-muted-foreground font-medium">{label}</div>
            </div>
          ))}
        </div>

        {/* Key findings */}
        <div className="p-6 rounded-xl bg-card border border-glow glow-primary">
          <h3 className="text-lg font-semibold text-foreground mb-4">Key Findings</h3>
          <ul className="space-y-3">
            {[
              "Pre-encryption phase of ransomware accurately identified in most cases",
              "Outperformed traditional detection techniques in early-stage identification",
              "Enhanced Temporal Data Correlation effectively captures behavioral patterns",
              "Layered security strategies proven critical in combating ransomware",
            ].map((finding) => (
              <li key={finding} className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground">{finding}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
