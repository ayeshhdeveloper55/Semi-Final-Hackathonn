import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BookOpen } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — StudyBuddy AI" },
      { name: "description", content: "Sign in to your StudyBuddy AI workspace." },
    ],
  }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background">
      <div className="hidden md:flex relative overflow-hidden bg-surface/60 p-12 flex-col justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground grid place-items-center">
            <BookOpen className="h-4 w-4" />
          </div>
          <span className="font-serif text-2xl">StudyBuddy</span>
        </Link>
        <div className="relative">
          <div className="absolute -top-10 -left-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <blockquote className="font-serif text-3xl leading-tight max-w-md relative">
            "It feels like having a tutor that already read every page I haven't."
          </blockquote>
          <p className="text-sm text-muted-foreground mt-4">— Aarav, Year 3 Med</p>
        </div>
        <div className="text-xs text-muted-foreground">© 2026 StudyBuddy AI</div>
      </div>

      <div className="flex items-center justify-center p-8">
        <Card className="p-8 w-full max-w-md">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">
            Welcome back
          </div>
          <h1 className="text-display text-4xl mt-2">Sign in</h1>
          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              nav({ to: "/dashboard" });
            }}
          >
            <div>
              <Label className="text-xs">Email</Label>
              <Input type="email" required defaultValue="sana@studybuddy.ai" className="mt-1.5" />
            </div>
            <div>
              <div className="flex justify-between">
                <Label className="text-xs">Password</Label>
                <Link to="/login" className="text-xs text-primary hover:underline">
                  Forgot?
                </Link>
              </div>
              <Input type="password" required defaultValue="demo1234" className="mt-1.5" />
            </div>
            <Button type="submit" className="w-full h-11">Sign in</Button>
            <Button type="button" variant="outline" className="w-full h-11">
              Continue with Google
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-6 text-center">
            New here?{" "}
            <Link to="/signup" className="text-primary hover:underline">
              Create an account
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
