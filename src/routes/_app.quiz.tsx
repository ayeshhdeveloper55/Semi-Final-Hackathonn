import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, RotateCcw, Sparkles, CheckCircle2, XCircle } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/_app/quiz")({
  component: QuizPage,
});

type Q = {
  q: string;
  options: string[];
  answer: number;
};

const quiz: Q[] = [
  {
    q: "Which rule predicts the major product of HX addition to an alkene?",
    options: ["Zaitsev's rule", "Markovnikov's rule", "Hund's rule", "Le Chatelier's principle"],
    answer: 1,
  },
  {
    q: "Hydroboration-oxidation of an alkene yields:",
    options: [
      "Markovnikov alcohol with anti addition",
      "Anti-Markovnikov alcohol with syn addition",
      "An alkyl halide",
      "An epoxide",
    ],
    answer: 1,
  },
  {
    q: "Halogenation of an alkene proceeds via:",
    options: [
      "A free-radical chain",
      "An open carbocation",
      "A cyclic halonium ion",
      "An enolate intermediate",
    ],
    answer: 2,
  },
];

function QuizPage() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>(Array(quiz.length).fill(null));
  const [done, setDone] = useState(false);
  const [time, setTime] = useState(180);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setTime((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [done]);

  const score = picked.reduce<number>(
    (acc, p, idx) => (p === quiz[idx].answer ? acc + 1 : acc),
    0,
  );
  const mm = String(Math.floor(time / 60)).padStart(2, "0");
  const ss = String(time % 60).padStart(2, "0");

  if (done) {
    const pct = Math.round((score / quiz.length) * 100);
    return (
      <div className="p-6 md:p-8 max-w-3xl mx-auto">
        <Card className="p-10 text-center">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">
            Quiz complete
          </div>
          <h1 className="text-display text-6xl mt-3">{pct}%</h1>
          <p className="mt-3 text-muted-foreground">
            You answered {score} out of {quiz.length} correctly.
          </p>
          <div className="mt-8 space-y-3 text-left">
            {quiz.map((qq, idx) => {
              const ok = picked[idx] === qq.answer;
              return (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-lg bg-surface"
                >
                  {ok ? (
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                  )}
                  <div className="text-sm">
                    <div className="font-medium">{qq.q}</div>
                    <div className="text-muted-foreground mt-1">
                      Correct: {qq.options[qq.answer]}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex justify-center gap-2">
            <Button
              onClick={() => {
                setI(0);
                setPicked(Array(quiz.length).fill(null));
                setDone(false);
                setTime(180);
              }}
            >
              <RotateCcw className="h-4 w-4" /> Retry quiz
            </Button>
            <Button variant="outline">
              <Sparkles className="h-4 w-4" /> Generate new
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const q = quiz[i];
  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">
            Quiz · Organic Chemistry
          </div>
          <h1 className="text-display text-3xl mt-1">
            Question <span className="text-primary">{i + 1}</span> of {quiz.length}
          </h1>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-medium">
          <Clock className="h-4 w-4 text-primary" />
          {mm}:{ss}
        </div>
      </div>

      <div className="h-1 rounded-full bg-surface overflow-hidden">
        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${((i + 1) / quiz.length) * 100}%` }}
        />
      </div>

      <Card className="p-8">
        <p className="text-xl font-serif">{q.q}</p>
        <div className="mt-6 space-y-2">
          {q.options.map((opt, idx) => {
            const active = picked[i] === idx;
            return (
              <button
                key={idx}
                onClick={() =>
                  setPicked((arr) => arr.map((v, j) => (j === i ? idx : v)))
                }
                className={`w-full text-left rounded-lg border px-4 py-3 transition flex items-center gap-3 ${
                  active
                    ? "border-primary bg-primary/5"
                    : "border-border hover:bg-surface"
                }`}
              >
                <span
                  className={`h-5 w-5 rounded-full border grid place-items-center text-[10px] ${
                    active ? "border-primary bg-primary text-primary-foreground" : "border-border"
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-sm">{opt}</span>
              </button>
            );
          })}
        </div>
      </Card>

      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={() => setI((n) => Math.max(0, n - 1))}
          disabled={i === 0}
        >
          Previous
        </Button>
        {i < quiz.length - 1 ? (
          <Button onClick={() => setI((n) => n + 1)} disabled={picked[i] === null}>
            Next question
          </Button>
        ) : (
          <Button onClick={() => setDone(true)} disabled={picked[i] === null}>
            Finish quiz
          </Button>
        )}
      </div>
    </div>
  );
}
