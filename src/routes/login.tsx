import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { setAuth, type Role } from "@/lib/auth";
import { apiRequest } from "@/lib/apiClient";
import { Sparkles, ShieldCheck, Brain, HeartPulse } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — WellMind" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("admin");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    try {
      if (role === "admin") {
        if (email.trim().toLowerCase() !== "adminlogin.com" || password !== "admin123") {
          toast.error("Invalid admin email or password.");
          return;
        }

        setAuth({ email: "adminlogin.com", name: "Admin", role: "admin" });
      } else {
        const response = await apiRequest<{
          counselor: { email: string; name?: string; displayName?: string; role: "counselor" };
        }>("/api/counselor/login", {
          method: "POST",
          body: JSON.stringify({ email, password }),
        });

        setAuth({
          email: response.counselor.email,
          name: response.counselor.name || response.counselor.displayName || "Counselor",
          role: "counselor",
        });
      }

      toast.success(`Welcome back`);
      navigate({ to: role === "admin" ? "/admin" : "/counselor" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Login failed");
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-gradient-to-br from-slate-50 via-white to-emerald-50">

      {/* LEFT PANEL */}
      <div className="hidden md:flex flex-col justify-between p-10 relative overflow-hidden">

        {/* soft glow */}
        <div className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-emerald-300/30 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[400px] h-[400px] bg-sky-300/30 blur-[120px] rounded-full" />

        <Link to="/" className="flex items-center gap-2 z-10">
          <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-semibold text-lg">WellMind</span>
        </Link>

        <div className="z-10 max-w-sm">
          <h2 className="text-4xl font-bold leading-tight">
            Welcome back to your
            <span className="text-emerald-600 block">
              calm space
            </span>
          </h2>

          <p className="mt-4 text-slate-600">
            Continue your mental wellness journey with AI insights,
            mood tracking, and professional support.
          </p>

          <div className="mt-8 space-y-3 text-sm text-slate-600">

            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-violet-500" />
              AI-powered emotional insights
            </div>

            <div className="flex items-center gap-2">
              <HeartPulse className="h-4 w-4 text-red-500" />
              Daily mood & health tracking
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Private & secure data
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

          <div className="mb-6">
            <h1 className="text-2xl font-semibold">Sign in</h1>
            <p className="text-sm text-slate-500">
              Access your WellMind account
            </p>
          </div>

          {/* EMAIL */}
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@wellmind.app"
              className="rounded-xl"
            />
          </div>

          {/* PASSWORD */}
          <div className="space-y-2 mt-4">
            <Label>Password</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="rounded-xl"
            />
          </div>

          {/* ROLE SELECTOR (UPGRADED UI) */}
          <div className="mt-6">
            <Label>Select role</Label>

            <div className="grid grid-cols-2 gap-3 mt-3">

              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`p-4 rounded-2xl border transition text-left hover:shadow-md ${
                  role === "admin"
                    ? "border-emerald-500 bg-emerald-50"
                    : "bg-white"
                }`}
              >
                <div className="font-medium">Admin</div>
                <div className="text-xs text-slate-500">
                  Manage system
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRole("counselor")}
                className={`p-4 rounded-2xl border transition text-left hover:shadow-md ${
                  role === "counselor"
                    ? "border-emerald-500 bg-emerald-50"
                    : "bg-white"
                }`}
              >
                <div className="font-medium">Counselor</div>
                <div className="text-xs text-slate-500">
                  Help patients
                </div>
              </button>

            </div>
          </div>

          {/* SUBMIT */}
          <Button
            type="submit"
            className="w-full mt-6 rounded-full bg-emerald-600 hover:bg-emerald-700"
          >
            Login
          </Button>

          {/* LINKS */}
          <div className="mt-5 flex justify-between text-sm">
            <Link
              to="/forgot-password"
              className="text-slate-500 hover:text-slate-800"
            >
              Forgot password?
            </Link>

            <Link
              to="/register"
              className="text-emerald-600 font-medium"
            >
              Join as counselor
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}
