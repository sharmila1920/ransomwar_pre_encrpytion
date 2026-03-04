import { useState, useRef } from "react";
import { Upload, FileText, Shield, AlertTriangle, CheckCircle, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import AnalysisDashboard from "@/components/AnalysisDashboard";

interface ScanResult {
  fileName: string;
  status: "safe" | "suspicious" | "threat";
  confidence: number;
  details: string[];
}

const FileUploadSection = () => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [results, setResults] = useState<ScanResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files) {
      setFiles(Array.from(e.dataTransfer.files));
      setResults([]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
      setResults([]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setResults([]);
  };

  const simulateScan = () => {
    setScanning(true);
    setScanProgress(0);
    setResults([]);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanning(false);

          // Simulate results
          const simulatedResults: ScanResult[] = files.map((file) => {
            const rand = Math.random();
            const isSuspicious = rand > 0.7;
            const isThreat = rand > 0.9;
            return {
              fileName: file.name,
              status: isThreat ? "threat" : isSuspicious ? "suspicious" : "safe",
              confidence: Math.round(90 + Math.random() * 10),
              details: isThreat
                ? [
                    "Detected unusual file I/O patterns",
                    "Cryptographic API calls found",
                    "Rapid file enumeration detected",
                  ]
                : isSuspicious
                ? [
                    "Moderate file access frequency",
                    "Minor registry modifications observed",
                  ]
                : [
                    "No ransomware indicators found",
                    "File behavior within normal parameters",
                  ],
            };
          });
          setResults(simulatedResults);
          return 100;
        }
        return prev + 2;
      });
    }, 60);
  };

  const statusConfig = {
    safe: { icon: CheckCircle, color: "text-accent", bg: "bg-accent/10", label: "Safe" },
    suspicious: { icon: AlertTriangle, color: "text-yellow-400", bg: "bg-yellow-400/10", label: "Suspicious" },
    threat: { icon: Shield, color: "text-destructive", bg: "bg-destructive/10", label: "Threat Detected" },
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs font-mono text-primary tracking-widest uppercase">
            Live Demo
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          Upload & <span className="text-primary">Detect</span>
        </h2>

        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
          Upload a file to simulate pre-encryption ransomware detection analysis.
          Our system monitors behavioral patterns before encryption begins.
        </p>

        {/* Upload area */}
        <div
          className={`relative p-10 rounded-2xl border-2 border-dashed transition-all duration-300 text-center cursor-pointer ${
            dragActive
              ? "border-primary bg-primary/5 glow-primary"
              : "border-border hover:border-primary/40"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            className="hidden"
            onChange={handleChange}
          />
          <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
          <p className="text-foreground font-semibold mb-1">
            Drag & drop files here or click to browse
          </p>
          <p className="text-sm text-muted-foreground">
            Supports any file type • Max 10 files
          </p>
        </div>

        {/* File list */}
        {files.length > 0 && (
          <div className="mt-6 space-y-3">
            {files.map((file, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 rounded-xl bg-card border border-border"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(i);
                  }}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}

            <Button
              onClick={simulateScan}
              disabled={scanning}
              className="w-full mt-4"
              size="lg"
            >
              {scanning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  Run Detection Analysis
                </>
              )}
            </Button>
          </div>
        )}

        {/* Progress */}
        {scanning && (
          <div className="mt-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground font-mono">Analyzing behavioral patterns...</span>
              <span className="text-primary font-mono">{scanProgress}%</span>
            </div>
            <Progress value={scanProgress} className="h-2" />
          </div>
        )}

        {/* Results */}
        {results.length > 0 && (
          <div className="mt-8 space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Scan Results</h3>
            {results.map((result, i) => {
              const config = statusConfig[result.status];
              const StatusIcon = config.icon;
              return (
                <div
                  key={i}
                  className={`p-5 rounded-xl bg-card border border-border ${
                    result.status === "threat" ? "border-destructive/40" : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg ${config.bg} flex items-center justify-center`}>
                        <StatusIcon className={`w-5 h-5 ${config.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{result.fileName}</p>
                        <p className={`text-xs font-mono ${config.color}`}>{config.label}</p>
                      </div>
                    </div>
                    <span className="text-sm font-mono text-primary">
                      {result.confidence}% confidence
                    </span>
                  </div>
                  <ul className="space-y-1 ml-13">
                    {result.details.map((detail, j) => (
                      <li key={j} className="text-xs text-muted-foreground flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${config.bg.replace("/10", "")}`} />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}

        {/* Analysis Dashboard with charts */}
        {results.length > 0 && (
          <AnalysisDashboard
            fileResults={results.map((r) => ({
              fileName: r.fileName,
              status: r.status,
              confidence: r.confidence,
            }))}
          />
        )}
      </div>
    </section>
  );
};

export default FileUploadSection;
