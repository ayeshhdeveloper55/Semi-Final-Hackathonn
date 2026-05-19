import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Flame, Trophy, Star, Camera, Award } from "lucide-react";

export const Route = createFileRoute("/_app/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      <Card className="p-8 overflow-hidden relative">
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
        <div className="flex flex-wrap items-center gap-6 relative">
          <div className="relative">
            <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-primary to-chart-4 text-primary-foreground grid place-items-center font-serif text-5xl">
              S
            </div>
            <button className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-card border grid place-items-center hover:bg-surface">
              <Camera className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex-1 min-w-[200px]">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Student profile
            </div>
            <h1 className="text-display text-4xl mt-1">Sana Verma</h1>
            <p className="text-muted-foreground text-sm">
              Computer Science · Year 2 · Joined March 2026
            </p>
          </div>
          <div className="flex gap-3">
            <Stat icon={Flame} label="Streak" val="6 d" />
            <Stat icon={Trophy} label="Badges" val="8" />
            <Stat icon={Star} label="Mastery" val="72%" />
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <Card className="p-6">
          <h2 className="font-serif text-2xl mb-5">Account settings</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Full name" defaultValue="Sana Verma" />
            <Field label="Email" defaultValue="sana@studybuddy.ai" />
            <Field label="University" defaultValue="IIT Delhi" />
            <Field label="Field of study" defaultValue="Computer Science" />
          </div>
          <h3 className="font-serif text-lg mt-8 mb-3">Preferences</h3>
          <div className="space-y-3">
            <Toggle label="Daily study reminders" on />
            <Toggle label="Weekly progress email" on />
            <Toggle label="Dark mode" />
          </div>
          <div className="mt-8 flex gap-2">
            <Button>Save changes</Button>
            <Button variant="ghost">Cancel</Button>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Award className="h-4 w-4 text-primary" />
            <h2 className="font-serif text-2xl">Achievements</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              ["First Upload", true],
              ["7-day streak", true],
              ["Quiz Pro", true],
              ["Night Owl", true],
              ["100 Cards", false],
              ["Marathon", false],
            ].map(([n, got]) => (
              <div
                key={n as string}
                className={`aspect-square rounded-xl border grid place-items-center text-center p-2 ${
                  got
                    ? "bg-primary/10 border-primary/30 text-foreground"
                    : "bg-surface/40 border-dashed text-muted-foreground opacity-60"
                }`}
              >
                <div>
                  <Trophy className="h-5 w-5 mx-auto" />
                  <div className="text-[10px] mt-2 leading-tight">{n}</div>
                </div>
              </div>
            ))}
          </div>

          <h3 className="font-serif text-lg mt-8 mb-3">Learning stats</h3>
          <div className="space-y-3 text-sm">
            {[
              ["Notes uploaded", 24, 50],
              ["Summaries generated", 18, 30],
              ["Quizzes completed", 12, 25],
            ].map(([l, v, max]) => (
              <div key={l as string}>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{l}</span>
                  <span>
                    {v}/{max}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-surface overflow-hidden mt-1">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${((v as number) / (max as number)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  val,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  val: string;
}) {
  return (
    <div className="rounded-xl bg-surface px-4 py-3 text-center min-w-[80px]">
      <Icon className="h-4 w-4 text-primary mx-auto" />
      <div className="font-serif text-xl mt-1">{val}</div>
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <div>
      <Label className="text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </Label>
      <Input defaultValue={defaultValue} className="mt-2 bg-surface border-transparent" />
    </div>
  );
}

function Toggle({ label, on }: { label: string; on?: boolean }) {
  return (
    <label className="flex items-center justify-between rounded-lg bg-surface/60 px-4 py-3 cursor-pointer">
      <span className="text-sm">{label}</span>
      <span
        className={`h-5 w-9 rounded-full relative transition ${
          on ? "bg-primary" : "bg-border"
        }`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition ${
            on ? "left-[18px]" : "left-0.5"
          }`}
        />
      </span>
    </label>
  );
}
