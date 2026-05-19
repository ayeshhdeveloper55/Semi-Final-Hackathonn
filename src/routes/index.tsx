import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Sparkles,
  Upload,
  ListChecks,
  BookOpen,
  ArrowUpRight,
  GraduationCap,
  Star,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StudyBuddy AI — Your smart study companion" },
      {
        name: "description",
        content:
          "Upload notes, generate AI summaries, auto-build quizzes, and track your learning — all in one calm, modern study workspace.",
      },
      { property: "og:title", content: "StudyBuddy AI — Your smart study companion" },
      {
        property: "og:description",
        content:
          "AI summaries, instant quizzes, and progress tracking for students. Built for focused, modern learning.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* nav */}
      <header className="sticky top-0 z-40 backdrop-blur bg-background/70 border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground grid place-items-center">
              <BookOpen className="h-4 w-4" />
            </div>
            <span className="font-serif text-2xl tracking-tight">StudyBuddy</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <a href="#students" className="hover:text-foreground">For students</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/dashboard">
                Open app <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[520px] w-[820px] rounded-full bg-primary/10 blur-3xl" />
        </div>
        <div className="mx-auto max-w-5xl px-6 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary" />
            New · Gemini-powered summaries & quizzes
          </div>
          <h1 className="text-display mt-6 text-5xl md:text-7xl">
            Study smarter,
            <br />
            <span className="italic text-primary">not louder.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-balance text-base md:text-lg text-muted-foreground">
            Upload your notes and StudyBuddy AI turns them into bite-sized summaries,
            instant quizzes, and a personal progress log. A calm workspace for
            focused students.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button asChild size="lg" className="h-12 px-6">
              <Link to="/dashboard">Start studying free</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-6">
              <Link to="/upload">Upload a PDF</Link>
            </Button>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            Loved by 12,400+ students across 40 universities
          </div>
        </div>

        {/* preview card */}
        <div className="mx-auto max-w-5xl px-6 pb-24">
          <Card className="overflow-hidden border-border/60 shadow-[var(--shadow-soft)]">
            <div className="grid md:grid-cols-[1fr_1.4fr]">
              <div className="p-8 bg-surface/60 border-r border-border/60">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  Today
                </div>
                <h3 className="font-serif text-3xl mt-2">Organic Chemistry · Ch. 7</h3>
                <p className="text-sm text-muted-foreground mt-3">
                  12 pages · uploaded 2 min ago
                </p>
                <div className="mt-6 space-y-3">
                  {[
                    { label: "Summary", val: 100 },
                    { label: "Quiz generated", val: 100 },
                    { label: "Reviewed", val: 64 },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{s.label}</span>
                        <span>{s.val}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-surface mt-1 overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${s.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-8">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  AI Summary
                </div>
                <h4 className="font-serif text-2xl mt-2">
                  Key takeaways from your chapter
                </h4>
                <ul className="mt-5 space-y-3 text-sm text-foreground/90">
                  {[
                    "Alkenes undergo electrophilic addition; Markovnikov's rule predicts regiochemistry.",
                    "Halogenation proceeds via a cyclic halonium intermediate, giving anti addition.",
                    "Hydroboration-oxidation yields the anti-Markovnikov alcohol with syn stereochemistry.",
                  ].map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center gap-2">
                  <Button size="sm" variant="secondary">Generate quiz</Button>
                  <Button size="sm" variant="ghost">Download .md</Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* features */}
      <section id="features" className="border-t border-border/60 bg-surface/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-widest text-primary">Features</div>
            <h2 className="text-display text-4xl md:text-5xl mt-3">
              Everything a curious student needs.
            </h2>
            <p className="mt-4 text-muted-foreground">
              From the first highlighted line to the final practice quiz — one calm,
              connected workspace.
            </p>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {[
              {
                icon: Upload,
                title: "Smart Uploads",
                body: "Drop PDFs, DOCs, or images. We extract text, detect chapters, and store it tidy.",
              },
              {
                icon: Sparkles,
                title: "AI Summaries",
                body: "Short or detailed, key-points or outline — tuned to how you actually study.",
              },
              {
                icon: ListChecks,
                title: "Instant Quizzes",
                body: "MCQs and true/false generated from your notes. Timed, scored, retryable.",
              },
              {
                icon: GraduationCap,
                title: "Progress Tracking",
                body: "Streaks, mastery, and weekly reviews so you can see your growth.",
              },
              {
                icon: BookOpen,
                title: "Personal Library",
                body: "Search and filter every note, summary and quiz — yours, forever.",
              },
              {
                icon: Star,
                title: "Achievements",
                body: "Badges and milestones to keep the long study sessions actually fun.",
              },
            ].map((f) => (
              <Card key={f.title} className="p-6 hover:-translate-y-0.5 transition">
                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary grid place-items-center">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl mt-4">{f.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{f.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* how */}
      <section id="how" className="mx-auto max-w-5xl px-6 py-24">
        <div className="text-xs uppercase tracking-widest text-primary">How it works</div>
        <h2 className="text-display text-4xl md:text-5xl mt-3">Three steps. Real focus.</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {[
            ["01", "Upload", "Drag in PDFs, DOCs, or paste notes."],
            ["02", "Generate", "AI summarizes and builds a quiz instantly."],
            ["03", "Master", "Review, retry, and track your streak."],
          ].map(([n, t, b]) => (
            <div key={n}>
              <div className="font-serif text-5xl text-primary">{n}</div>
              <h3 className="font-serif text-2xl mt-3">{t}</h3>
              <p className="text-sm text-muted-foreground mt-2">{b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* cta */}
      <section id="students" className="border-t border-border/60">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <h2 className="text-display text-4xl md:text-6xl">
            Your next <span className="italic text-primary">A+</span> starts here.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Free while in beta. No credit card. Built by students, for students.
          </p>
          <Button asChild size="lg" className="mt-8 h-12 px-8">
            <Link to="/dashboard">Open StudyBuddy</Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-8 flex items-center justify-between text-xs text-muted-foreground">
          <span>© 2026 StudyBuddy AI</span>
          <span>Made with care for late-night learners.</span>
        </div>
      </footer>
    </div>
  );
}
