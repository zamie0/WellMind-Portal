import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, Mail, ShieldCheck, Brain } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [{ title: "Forgot Password — WellMind" }],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email.");
      return;
    }

    toast.success("Reset link sent to your email.");
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-gradient-to-br from-slate-50 via-white to-emerald-50">

      {/* LEFT PANEL */}
      <div className="hidden md:flex flex-col justify-between p-10 relative overflow-hidden">

        {/* glow background */}
        <div className="absolute -top-32 -left-32 w-[420px] h-[420px] bg-emerald-300/30 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[420px] h-[420px] bg-sky-300/30 blur-[120px] rounded-full" />

        <div className="flex items-center gap-2 z-10">
          <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-semibold text-lg">WellMind</span>
        </div>

        <div className="z-10 max-w-sm">
          <h2 className="text-4xl font-bold leading-tight">
            Forgot your
            <span className="text-emerald-600 block">
              password?
            </span>
          </h2>

          <p className="mt-4 text-slate-600">
            No worries. Enter your email and we’ll send you a secure link to reset your password.
          </p>

          <div className="mt-8 space-y-3 text-sm text-slate-600">

            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-sky-500" />
              Secure reset via email
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Protected account recovery
            </div>

            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-violet-500" />
              AI-assisted support system
            </div>

          </div>
        </div>

        <p className="text-xs text-slate-500 z-10">
          © {new Date().getFullYear()} WellMind
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex items-center justify-center p-6">

        <form
          onSubmit={submit}
          className="w-full max-w-md bg-white/70 backdrop-blur-xl border shadow-xl rounded-3xl p-8"
        >

          {/* HEADER */}
          <div className="mb-6">
            <h1 className="text-2xl font-semibold">
              Reset Password
            </h1>
            <p className="text-sm text-slate-500">
              We’ll send a reset link to your email
            </p>
          </div>

          {/* EMAIL */}
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@wellmind.app"
              className="rounded-xl"
            />
          </div>

          {/* BUTTON */}
          <Button
            type="submit"
            className="w-full mt-6 rounded-full bg-emerald-600 hover:bg-emerald-700"
          >
            Send reset link
          </Button>

          {/* BACK TO LOGIN */}
          <p className="text-center text-sm text-slate-500 mt-4">
            Remember your password?{" "}
            <Link
              to="/login"
              className="text-emerald-600 font-medium hover:text-emerald-700"
            >
              Sign in
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}