import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BookOpen } from "lucide-react";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create an account — StudyBuddy AI" },
      { name: "description", content: "Start your free StudyBuddy AI workspace." },
    ],
  }),
  component: Signup,
});

function Signup() {
  const nav = useNavigate();
  return (
    <div className="min-h-screen grid place-items-center bg-background p-6">
      <Card className="p-8 w-full max-w-md">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground grid place-items-center">
            <BookOpen className="h-4 w-4" />
          </div>
          <span className="font-serif text-2xl">StudyBuddy</span>
        </Link>
        <h1 className="text-display text-4xl mt-6">Create account</h1>
        <p className="text-sm text-muted-foreground mt-1">Free forever during beta.</p>
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            nav({ to: "/dashboard" });
          }}
        >
          <div>
            <Label className="text-xs">Full name</Label>
            <Input required className="mt-1.5" />
          </div>
          <div>
            <Label className="text-xs">Email</Label>
            <Input type="email" required className="mt-1.5" />
          </div>
          <div>
            <Label className="text-xs">Password</Label>
            <Input type="password" required className="mt-1.5" />
          </div>
          <Button type="submit" className="w-full h-11">Create account</Button>
        </form>
        <p className="text-xs text-muted-foreground mt-6 text-center">
          Already a student?{" "}
          <Link to="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
