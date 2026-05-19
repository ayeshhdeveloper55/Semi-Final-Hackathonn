import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Upload,
  Sparkles,
  ListChecks,
  Flame,
  Clock,
  TrendingUp,
  FileText,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/_app/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">
            Tuesday, May 19
          </div>
          <h1 className="text-display text-4xl md:text-5xl mt-2">
            Welcome back, <span className="italic text-primary">Sana.</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            You're on a 6-day streak. Two quizzes are waiting for review.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild>
            <Link to="/upload">
              <Upload className="h-4 w-4" /> Upload notes
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/summary">
              <Sparkles className="h-4 w-4" /> New summary
            </Link>
          </Button>
        </div>
      </div>

      {/* stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Flame, label: "Day streak", val: "6", trend: "+1 today" },
          { icon: FileText, label: "Notes uploaded", val: "24", trend: "+3 this week" },
          { icon: Sparkles, label: "Summaries", val: "18", trend: "+5 this week" },
          { icon: ListChecks, label: "Avg quiz score", val: "82%", trend: "+4% ↑" },
        ].map((s) => (
          <Card key={s.label} className="p-5">
            <div className="flex items-center justify-between">
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary grid place-items-center">
                <s.icon className="h-4 w-4" />
              </div>
              <span className="text-[10px] text-primary">{s.trend}</span>
            </div>
            <div className="font-serif text-4xl mt-4">{s.val}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      {/* main grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl">Recent uploads</h2>
            <Link to="/history" className="text-xs text-primary flex items-center gap-1">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {[
              ["Organic Chemistry · Ch. 7", "12 pages", "2 min ago", "Chemistry"],
              ["Linear Algebra · Eigenvalues", "8 pages", "Yesterday", "Math"],
              ["WWII timeline notes", "Voice · 6 min", "2 days ago", "History"],
              ["Cell Biology — Mitosis", "5 pages", "3 days ago", "Biology"],
            ].map(([t, p, when, tag]) => (
              <div key={t} className="py-3 flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-surface grid place-items-center">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{t}</div>
                  <div className="text-xs text-muted-foreground">
                    {p} · {when}
                  </div>
                </div>
                <span className="hidden sm:inline-flex text-[10px] uppercase tracking-wider text-muted-foreground border rounded-full px-2 py-0.5">
                  {tag}
                </span>
                <Button size="sm" variant="ghost">
                  Open
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <h2 className="font-serif text-2xl">This week</h2>
          </div>
          <div className="mt-6 grid grid-cols-7 gap-2 h-32 items-end">
            {[40, 70, 30, 90, 55, 80, 60].map((v, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div
                  className="w-full rounded-md bg-gradient-to-t from-primary/30 to-primary"
                  style={{ height: `${v}%` }}
                />
                <span className="text-[10px] text-muted-foreground">
                  {["M", "T", "W", "T", "F", "S", "S"][i]}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Study time</span>
              <span className="font-medium">6h 42m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Quizzes taken</span>
              <span className="font-medium">9</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Mastery</span>
              <span className="font-medium text-primary">72%</span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-4 w-4 text-primary" />
          <h2 className="font-serif text-2xl">Recent activity</h2>
        </div>
        <ul className="space-y-3 text-sm">
          {[
            ["Generated quiz", "Organic Chemistry · 10 MCQs", "just now"],
            ["AI summary created", "Linear Algebra · Eigenvalues", "1h ago"],
            ["Quiz completed", "Cell Biology · scored 9/10", "yesterday"],
            ["Notes uploaded", "WWII timeline — voice recording", "2 days ago"],
          ].map(([a, d, w]) => (
            <li key={d as string} className="flex items-center gap-4">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <div className="flex-1">
                <span className="font-medium">{a}</span>{" "}
                <span className="text-muted-foreground">— {d}</span>
              </div>
              <span className="text-xs text-muted-foreground">{w}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
