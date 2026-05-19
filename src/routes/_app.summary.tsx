import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Copy, Download, FileText } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/_app/summary")({
  component: SummaryPage,
});

const sources = [
  "Organic Chemistry · Ch. 7",
  "Linear Algebra · Eigenvalues",
  "Cell Biology — Mitosis",
];

const presets = ["Short", "Detailed", "Key points", "Outline"];

function SummaryPage() {
  const [mode, setMode] = useState("Key points");
  const [source, setSource] = useState(sources[0]);

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">
          AI Summary
        </div>
        <h1 className="text-display text-4xl md:text-5xl mt-2">
          Distill the chapter in <span className="italic text-primary">seconds.</span>
        </h1>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        <Card className="p-5 h-fit">
          <h3 className="font-serif text-lg mb-3">Source</h3>
          <div className="space-y-1">
            {sources.map((s) => (
              <button
                key={s}
                onClick={() => setSource(s)}
                className={`w-full text-left text-sm rounded-md px-3 py-2 flex items-center gap-2 transition ${
                  source === s
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-surface text-foreground/80"
                }`}
              >
                <FileText className="h-3.5 w-3.5" /> {s}
              </button>
            ))}
          </div>

          <h3 className="font-serif text-lg mt-6 mb-3">Length</h3>
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p}
                onClick={() => setMode(p)}
                className={`text-xs rounded-full px-3 py-1.5 border transition ${
                  mode === p
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border hover:bg-surface"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <Button className="w-full mt-6">
            <Sparkles className="h-4 w-4" /> Regenerate
          </Button>
        </Card>

        <Card className="p-8">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                {mode} summary
              </div>
              <h2 className="font-serif text-3xl mt-1">{source}</h2>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">
                <Copy className="h-3.5 w-3.5" /> Copy
              </Button>
              <Button size="sm" variant="outline">
                <Download className="h-3.5 w-3.5" /> Export
              </Button>
            </div>
          </div>

          <div className="mt-8 space-y-6 text-[15px] leading-relaxed">
            <p className="text-foreground/90">
              Chapter 7 covers the chemistry of <strong>alkenes</strong> — their
              structure, properties, and the addition reactions that define
              their reactivity. The chapter builds toward predicting products
              with confidence using a few core rules.
            </p>

            <div>
              <h3 className="font-serif text-xl mb-3">Highlights</h3>
              <ul className="space-y-2.5">
                {[
                  "Alkenes contain a C=C double bond, made of one sigma and one pi bond.",
                  "Electrophilic addition is the dominant reaction pattern.",
                  "Markovnikov's rule: the H adds to the carbon with more H's already.",
                  "Halogenation gives anti addition via a cyclic halonium intermediate.",
                  "Hydroboration-oxidation gives the anti-Markovnikov alcohol, syn.",
                ].map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-xl mb-3">Key terms</h3>
              <div className="flex flex-wrap gap-2">
                {["electrophile", "carbocation", "regioselectivity", "stereochemistry", "halonium"].map(
                  (t) => (
                    <span
                      key={t}
                      className="text-xs rounded-full bg-surface px-3 py-1 text-foreground/80"
                    >
                      {t}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
