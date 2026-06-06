import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, Upload, ShieldCheck, FileCheck2 } from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/apiClient";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [{ title: "Register as Counselor — WellMind" }],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [specialization, setSpecialization] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const normalizedName = fullName.trim();
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedSpecialization = specialization
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (!normalizedName || !normalizedEmail || !password || normalizedSpecialization.length === 0) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      let certificateUrl: string | undefined;

      // Convert certificate file to base64 if provided
      if (file) {
        try {
          certificateUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
        } catch (fileError) {
          console.error("Certificate conversion error:", fileError);
          toast.error("Failed to process certificate file");
          return;
        }
      }

      const payload = {
        fullName: normalizedName,
        displayName: normalizedName,
        email: normalizedEmail,
        password,
        specializations: normalizedSpecialization,
      };

      // Only include certificateUrl if it was successfully converted
      if (certificateUrl) {
        (payload as any).certificateUrl = certificateUrl;
      }

      await apiRequest("/api/counselor", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      toast.success("Registration submitted. Waiting for admin approval.");
      navigate({ to: "/login" });
    } catch (error) {
      console.error("Registration error:", error);
      toast.error(error instanceof Error ? error.message : "Registration failed");
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-gradient-to-br from-slate-50 via-white to-emerald-50">
      {/* LEFT PANEL */}
      <div className="hidden md:flex flex-col justify-between p-10 relative overflow-hidden">
        {/* background glow */}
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
            Join our
            <span className="text-emerald-600 block">counselor network</span>
          </h2>

          <p className="mt-4 text-slate-600">
            Help people improve their mental wellbeing through a secure, verified professional
            platform.
          </p>

          <div className="mt-8 space-y-3 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Verified professionals only
            </div>

            <div className="flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 text-sky-600" />
              Secure credential review
            </div>

            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-500" />
              AI-assisted patient matching
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-500 z-10">© {new Date().getFullYear()} WellMind</p>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex items-center justify-center p-6">
        <form
          onSubmit={submit}
          className="w-full max-w-md bg-white/70 backdrop-blur-xl border shadow-xl rounded-3xl p-6 md:p-8"
        >
          {/* COMPACT HEADER (FIXED FOR SCREEN FIT) */}
          <div className="mb-4">
            <h1 className="text-xl font-semibold">Counselor Registration</h1>
            <p className="text-xs text-slate-500 mt-1">Verification required</p>
          </div>

          {/* INPUTS */}
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <Label>Full name</Label>
              <Input
                value={fullName}
                onChange={(event: ChangeEvent<HTMLInputElement>) => setFullName(event.target.value)}
                placeholder="Dr. Jane Doe"
                className="rounded-xl"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
                placeholder="jane@clinic.com"
                className="rounded-xl"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(event: ChangeEvent<HTMLInputElement>) => setPassword(event.target.value)}
                placeholder="••••••••"
                className="rounded-xl"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Specialization</Label>
              <Input
                value={specialization}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  setSpecialization(event.target.value)
                }
                placeholder="CBT, Anxiety, Trauma..."
                className="rounded-xl"
                required
              />
            </div>
          </div>

          {/* FILE UPLOAD */}
          <div className="mt-5">
            <Label>Certificate</Label>

            <label className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-dashed p-4 cursor-pointer hover:bg-emerald-50 transition">
              <div className="flex items-center gap-3">
                <Upload className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-sm font-medium">Upload credentials</p>
                  <p className="text-xs text-slate-500">PDF / JPG / PNG</p>
                </div>
              </div>

              <span className="text-xs text-slate-500 truncate max-w-[120px]">
                {file ? file.name : "No file"}
              </span>

              <input
                type="file"
                className="hidden"
                accept=".pdf,image/*"
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setFile(e.target.files?.[0] ?? null)
                }
              />
            </label>
          </div>

          {/* SUBMIT */}
          <Button
            type="submit"
            className="w-full mt-6 rounded-full bg-emerald-600 hover:bg-emerald-700"
          >
            Submit for approval
          </Button>

          {/* LOGIN LINK */}
          <p className="text-center text-sm text-slate-500 mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-emerald-600 font-medium hover:text-emerald-700">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
