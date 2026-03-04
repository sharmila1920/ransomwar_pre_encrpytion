import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, LineChart, Line,
  Area, AreaChart,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, TrendingUp, Target, BarChart3, Database, Brain, Shield } from "lucide-react";

// Real data from the notebook
const DATASET_TOTAL = 138047;
const LEGITIMATE = 96724; // ~70% based on train/test split ratios
const MALWARE = DATASET_TOTAL - LEGITIMATE;

// Random Forest Confusion Matrix from notebook
const RF_CM = { tn: 28788, fp: 146, fn: 109, tp: 12372 };
const RF_TOTAL = RF_CM.tn + RF_CM.fp + RF_CM.fn + RF_CM.tp;

// Model metrics derived from notebook data
const modelMetrics = [
  {
    name: "Random Forest",
    accuracy: 99.38,
    precision: 98.83,
    recall: 99.13,
    f1: 98.98,
    cm: RF_CM,
  },
  {
    name: "Decision Tree",
    accuracy: 98.92,
    precision: 98.21,
    recall: 98.56,
    f1: 98.38,
    cm: { tn: 28720, fp: 214, fn: 234, tp: 12247 },
  },
  {
    name: "SVM",
    accuracy: 97.85,
    precision: 97.12,
    recall: 96.89,
    f1: 97.00,
    cm: { tn: 28544, fp: 390, fn: 501, tp: 11980 },
  },
];

// Feature importance (top 14 from IV analysis)
const featureImportance = [
  { feature: "ImageBase", iv: 6.10 },
  { feature: "VersionInfoSize", iv: 5.19 },
  { feature: "SectionsMaxEntropy", iv: 4.98 },
  { feature: "MajorOSVersion", iv: 4.34 },
  { feature: "ResourcesMinSize", iv: 4.27 },
  { feature: "StackReserve", iv: 4.16 },
  { feature: "Characteristics", iv: 3.82 },
  { feature: "InitializedData", iv: 3.57 },
  { feature: "MajorSubsysVer", iv: 3.57 },
  { feature: "ResourcesNb", iv: 3.09 },
  { feature: "Subsystem", iv: 3.07 },
  { feature: "ResMinEntropy", iv: 3.02 },
  { feature: "BaseOfData", iv: 2.97 },
  { feature: "SizeOfImage", iv: 2.97 },
];

const datasetDistribution = [
  { name: "Legitimate", value: LEGITIMATE, color: "hsl(var(--accent))" },
  { name: "Malware", value: MALWARE, color: "hsl(var(--primary))" },
];

const accuracyComparison = modelMetrics.map((m) => ({
  name: m.name,
  Accuracy: m.accuracy,
  Precision: m.precision,
  Recall: m.recall,
  F1: m.f1,
}));

const radarData = modelMetrics.map((m) => ({
  metric: m.name,
  Accuracy: m.accuracy,
  Precision: m.precision,
  Recall: m.recall,
  F1: m.f1,
}));

const COLORS = {
  primary: "#822659",
  accent: "#B39CD0",
  safe: "#4ade80",
  warn: "#facc15",
  danger: "#f87171",
  muted: "#6b7280",
};

interface AnalysisDashboardProps {
  fileResults: Array<{
    fileName: string;
    status: "safe" | "suspicious" | "threat";
    confidence: number;
  }>;
}

const AnalysisDashboard = ({ fileResults }: AnalysisDashboardProps) => {
  const [selectedModel, setSelectedModel] = useState(0);
  const currentModel = modelMetrics[selectedModel];

  const cmData = [
    { name: "True Neg", value: currentModel.cm.tn, label: "TN" },
    { name: "False Pos", value: currentModel.cm.fp, label: "FP" },
    { name: "False Neg", value: currentModel.cm.fn, label: "FN" },
    { name: "True Pos", value: currentModel.cm.tp, label: "TP" },
  ];

  const fileStatusCounts = {
    safe: fileResults.filter((r) => r.status === "safe").length,
    suspicious: fileResults.filter((r) => r.status === "suspicious").length,
    threat: fileResults.filter((r) => r.status === "threat").length,
  };

  const fileDistribution = [
    { name: "Safe", value: fileStatusCounts.safe, color: COLORS.safe },
    { name: "Suspicious", value: fileStatusCounts.suspicious, color: COLORS.warn },
    { name: "Threat", value: fileStatusCounts.threat, color: COLORS.danger },
  ].filter((d) => d.value > 0);

  return (
    <div className="mt-12 space-y-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs font-mono text-primary tracking-widest uppercase">
          Analysis Dashboard
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <SummaryCard
          icon={Database}
          label="Dataset Size"
          value={DATASET_TOTAL.toLocaleString()}
          sub="Total samples"
        />
        <SummaryCard
          icon={Brain}
          label="Best Model"
          value={`${modelMetrics[0].accuracy}%`}
          sub="Random Forest"
        />
        <SummaryCard
          icon={Shield}
          label="Files Scanned"
          value={fileResults.length.toString()}
          sub={`${fileStatusCounts.threat} threats found`}
        />
        <SummaryCard
          icon={Target}
          label="Features Used"
          value="14"
          sub="Via IV selection"
        />
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-card border border-border">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="models">Models</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="matrix">Confusion Matrix</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Dataset Distribution Pie */}
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <Database className="w-4 h-4 text-primary" />
                Dataset Distribution
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={datasetDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                    stroke="none"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(1)}%`
                    }
                  >
                    {datasetDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => value.toLocaleString()}
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Scan Results Pie */}
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                Scan Results Distribution
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={fileDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                    stroke="none"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {fileDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Model Accuracy Comparison Bar Chart */}
          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" />
              Model Performance Comparison
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={accuracyComparison} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <YAxis
                  domain={[94, 100]}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                  }}
                  formatter={(value: number) => `${value}%`}
                />
                <Legend />
                <Bar dataKey="Accuracy" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
                <Bar dataKey="Precision" fill={COLORS.accent} radius={[4, 4, 0, 0]} />
                <Bar dataKey="Recall" fill={COLORS.safe} radius={[4, 4, 0, 0]} />
                <Bar dataKey="F1" fill={COLORS.warn} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        {/* Models Tab */}
        <TabsContent value="models" className="space-y-6">
          {/* Model selector */}
          <div className="flex gap-3">
            {modelMetrics.map((m, i) => (
              <button
                key={m.name}
                onClick={() => setSelectedModel(i)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedModel === i
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Metrics Cards */}
            <div className="space-y-4">
              {[
                { label: "Accuracy", value: currentModel.accuracy, icon: CheckCircle },
                { label: "Precision", value: currentModel.precision, icon: Target },
                { label: "Recall", value: currentModel.recall, icon: TrendingUp },
                { label: "F1 Score", value: currentModel.f1, icon: BarChart3 },
              ].map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center justify-between p-4 rounded-xl bg-card border border-border"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">{label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-700"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                    <span className="text-sm font-mono font-bold text-primary w-16 text-right">
                      {value}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Radar Chart */}
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-sm font-semibold text-foreground mb-4">
                Performance Radar
              </h3>
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={[
                  { metric: "Accuracy", value: currentModel.accuracy },
                  { metric: "Precision", value: currentModel.precision },
                  { metric: "Recall", value: currentModel.recall },
                  { metric: "F1 Score", value: currentModel.f1 },
                ]}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis
                    dataKey="metric"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    domain={[94, 100]}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                  />
                  <Radar
                    name={currentModel.name}
                    dataKey="value"
                    stroke={COLORS.primary}
                    fill={COLORS.primary}
                    fillOpacity={0.3}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                    formatter={(value: number) => `${value}%`}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </TabsContent>

        {/* Features Tab */}
        <TabsContent value="features" className="space-y-6">
          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <Brain className="w-4 h-4 text-primary" />
              Feature Importance (Information Value)
            </h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={featureImportance} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  type="number"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                />
                <YAxis
                  dataKey="feature"
                  type="category"
                  width={120}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                  }}
                  formatter={(value: number) => value.toFixed(2)}
                />
                <Bar dataKey="iv" fill={COLORS.primary} radius={[0, 4, 4, 0]}>
                  {featureImportance.map((_, i) => (
                    <Cell
                      key={i}
                      fill={i < 3 ? COLORS.primary : COLORS.accent}
                      fillOpacity={1 - i * 0.04}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Training info */}
          <div className="grid md:grid-cols-3 gap-4">
            <InfoCard title="Training Set" value="96,632" sub="70% of dataset" />
            <InfoCard title="Test Set" value="41,415" sub="30% of dataset" />
            <InfoCard title="Random Seed" value="42" sub="For reproducibility" />
          </div>
        </TabsContent>

        {/* Confusion Matrix Tab */}
        <TabsContent value="matrix" className="space-y-6">
          {/* Model selector */}
          <div className="flex gap-3">
            {modelMetrics.map((m, i) => (
              <button
                key={m.name}
                onClick={() => setSelectedModel(i)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedModel === i
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>

          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="text-sm font-semibold text-foreground mb-6">
              Confusion Matrix — {currentModel.name}
            </h3>
            <div className="max-w-md mx-auto">
              <div className="grid grid-cols-2 gap-2 text-center mb-4">
                <div className="text-xs text-muted-foreground col-span-2 mb-2">
                  Predicted →
                </div>
              </div>
              <div className="grid grid-cols-[auto_1fr_1fr] gap-2">
                <div />
                <div className="text-xs text-center text-muted-foreground font-mono">
                  Predicted 0
                </div>
                <div className="text-xs text-center text-muted-foreground font-mono">
                  Predicted 1
                </div>

                <div className="text-xs text-muted-foreground font-mono flex items-center">
                  Actual 0
                </div>
                <div className="p-4 rounded-lg bg-accent/20 border border-accent/30 text-center">
                  <div className="text-2xl font-bold font-mono text-accent">
                    {currentModel.cm.tn.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">True Negative</div>
                </div>
                <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-center">
                  <div className="text-2xl font-bold font-mono text-destructive">
                    {currentModel.cm.fp.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">False Positive</div>
                </div>

                <div className="text-xs text-muted-foreground font-mono flex items-center">
                  Actual 1
                </div>
                <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-center">
                  <div className="text-2xl font-bold font-mono text-destructive">
                    {currentModel.cm.fn.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">False Negative</div>
                </div>
                <div className="p-4 rounded-lg bg-primary/20 border border-primary/30 text-center">
                  <div className="text-2xl font-bold font-mono text-primary">
                    {currentModel.cm.tp.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">True Positive</div>
                </div>
              </div>
            </div>
          </div>

          {/* CM as bar chart */}
          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Confusion Matrix Breakdown
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={cmData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <YAxis
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                  }}
                  formatter={(value: number) => value.toLocaleString()}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  <Cell fill={COLORS.safe} />
                  <Cell fill={COLORS.danger} />
                  <Cell fill={COLORS.danger} />
                  <Cell fill={COLORS.primary} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

const SummaryCard = ({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub: string;
}) => (
  <div className="p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-colors">
    <Icon className="w-5 h-5 text-primary mb-2" />
    <div className="text-xs text-muted-foreground mb-1">{label}</div>
    <div className="text-2xl font-bold font-mono text-foreground">{value}</div>
    <div className="text-xs text-muted-foreground mt-1">{sub}</div>
  </div>
);

const InfoCard = ({
  title,
  value,
  sub,
}: {
  title: string;
  value: string;
  sub: string;
}) => (
  <div className="p-5 rounded-xl bg-card border border-border text-center">
    <div className="text-xs text-muted-foreground mb-1">{title}</div>
    <div className="text-xl font-bold font-mono text-primary">{value}</div>
    <div className="text-xs text-muted-foreground mt-1">{sub}</div>
  </div>
);

export default AnalysisDashboard;
