import { User } from "lucide-react";

const team = [
  { id: "2300032962", name: "Divi Yaswanthi" },
  { id: "2300031383", name: "Atmakuri Sathvika" },
  { id: "2300032689", name: "Medisetty Sharmila Priyadarshini" },
  { id: "2300033026", name: "Koppisetti Prabhat Sai Sriharsha" },
  { id: "2300033308", name: "Achanta Sruthi" },
];

const TeamSection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs font-mono text-primary tracking-widest uppercase">Team</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          The <span className="text-primary">Researchers</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {team.map(({ id, name }) => (
            <div
              key={id}
              className="p-5 rounded-xl bg-card border border-border hover:border-glow transition-colors duration-300 text-center group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                <User className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1 leading-tight">{name}</h3>
              <span className="text-xs font-mono text-muted-foreground">{id}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Department of Computer Science & Engineering —{" "}
            <span className="text-primary">KL University</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
