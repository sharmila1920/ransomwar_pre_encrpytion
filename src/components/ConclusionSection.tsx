import { Shield } from "lucide-react";

const ConclusionSection = () => {
  return (
    <section className="py-24 px-6 bg-grid">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center gap-3 mb-4 justify-center">
          <div className="h-px w-16 bg-border" />
          <span className="text-xs font-mono text-primary tracking-widest uppercase">Conclusion</span>
          <div className="h-px w-16 bg-border" />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">
          Prevention Over <span className="text-primary">Cure</span>
        </h2>

        <div className="p-8 rounded-2xl bg-card border border-glow glow-primary mb-8">
          <Shield className="w-12 h-12 text-primary mx-auto mb-6 animate-float" />
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            This project highlights the critical importance of layered security strategies in combating 
            ransomware. While a cure for ransomware may not exist, prevention and timely response can 
            minimize damage. Continuous monitoring and adaptive defense mechanisms are essential to 
            address the rapidly changing tactics used by attackers.
          </p>
        </div>

        {/* References */}
        <div className="mt-16 text-left">
          <h3 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">References</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary font-mono">[1]</span>
              U. Urooj et al. (2021) SAI, 120, pp. 120–126.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-mono">[2]</span>
              J. Ispahany et al. (2025) arXiv, 2501.01089.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ConclusionSection;
