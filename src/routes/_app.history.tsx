import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, FileText, Sparkles, ListChecks } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/_app/history")({
  component: HistoryPage,
});

type Tab = "All" | "Notes" | "Summaries" | "Quizzes";

const items = [
  { kind: "Notes", title: "Organic Chemistry · Ch. 7", meta: "12 pages · Chemistry", when: "Today" },
  { kind: "Summaries", title: "Linear Algebra — Eigenvalues", meta: "Detailed · 320 words", when: "Today" },
  { kind: "Quizzes", title: "Cell Biology · Mitosis", meta: "10 MCQs · Scored 9/10", when: "Yesterday" },
  { kind: "Notes", title: "WWII timeline notes", meta: "Voice 6:12 · History", when: "2 days" },
  { kind: "Summaries", title: "Cell Biology · Mitosis", meta: "Short · 110 words", when: "3 days" },
  { kind: "Quizzes", title: "Organic Chemistry · Ch. 7", meta: "8 T/F · Scored 7/8", when: "4 days" },
];

function HistoryPage() {
  const [tab, setTab] = useState<Tab>("All");
  const [q, setQ] = useState("");

  const filtered = items.filter(
    (i) =>
      (tab === "All" || i.kind === tab) &&
      i.title.toLowerCase().includes(q.toLowerCase()),
  );

  const icon = (k: string) =>
    k === "Notes" ? FileText : k === "Summaries" ? Sparkles : ListChecks;

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">
          Library
        </div>
        <h1 className="text-display text-4xl md:text-5xl mt-2">
          Everything you've studied.
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search your library…"
            className="pl-9 bg-surface border-transparent"
          />
        </div>
        <div className="flex rounded-full border p-1 bg-card">
          {(["All", "Notes", "Summaries", "Quizzes"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`text-xs px-3 py-1.5 rounded-full transition ${
                tab === t
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((it) => {
          const Icon = icon(it.kind);
          return (
            <Card key={it.title + it.kind} className="p-5 flex gap-4 hover:-translate-y-0.5 transition">
              <div className="h-11 w-11 rounded-lg bg-primary/10 text-primary grid place-items-center shrink-0">
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  {it.kind}
                </div>
                <h3 className="font-serif text-lg mt-1 truncate">{it.title}</h3>
                <div className="text-xs text-muted-foreground mt-1">{it.meta}</div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-[10px] text-muted-foreground">{it.when}</span>
                <Button size="sm" variant="ghost">Open</Button>
              </div>
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center text-muted-foreground py-12">
          Nothing matches that search yet.
        </div>
      )}
    </div>
  );
}
