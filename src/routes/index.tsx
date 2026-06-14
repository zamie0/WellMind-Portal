import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Activity,
  Brain,
  Download,
  HeartPulse,
  LogIn,
  Moon,
  Smile,
  Stethoscope,
  Sparkles,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Star,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WellMind — Your Mental Health Companion" },
      {
        name: "description",
        content:
          "AI-powered mental wellness tracking, sleep insights, and licensed counseling in one calm space.",
      },
      {
        property: "og:title",
        content: "WellMind — Your Mental Health Companion",
      },
      {
        property: "og:description",
        content:
          "Track moods, sleep, and heart rate. Get AI insights and connect with counselors.",
      },
    ],
  }),
  component: Index,
});

const apkDownloadPath = "/downloads/app-release-unsigned.apk";
const apkDownloadName = "WellMind-Mobile.apk";

function Index() {
  const features = [
    {
      icon: Smile,
      title: "Mood Tracking",
      desc: "Daily emotional check-ins with smart trends and reflection insights.",
    },
    {
      icon: Moon,
      title: "Sleep Monitoring",
      desc: "Understand your sleep quality and improve rest over time.",
    },
    {
      icon: HeartPulse,
      title: "Heart Rate Insights",
      desc: "Track stress signals and body awareness throughout the day.",
    },
    {
      icon: Brain,
      title: "AI Wellness Coach",
      desc: "Personalized mental health insights powered by mindful AI.",
    },
    {
      icon: Stethoscope,
      title: "Counseling Access",
      desc: "Book licensed counselors privately and securely.",
    },
    {
      icon: ShieldCheck,
      title: "Private & Secure",
      desc: "End-to-end encrypted data designed for trust and safety.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah L.",
      text: "WellMind helped me understand my stress patterns in a way I never could before.",
    },
    {
      name: "Daniel K.",
      text: "My sleep improved within two weeks just by following the insights.",
    },
    {
      name: "Aisha R.",
      text: "Booking a counselor was simple and felt completely private.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900 relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-emerald-300/30 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-sky-300/30 blur-[120px] rounded-full" />
      </div>

      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/60 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-emerald-500 flex items-center justify-center text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-semibold text-lg">WellMind</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features">Features</a>
            <a href="#preview">App</a>
            <a href="#testimonials">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost" size="sm">
                <LogIn className="h-4 w-4 mr-1" />
                Login
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            AI-powered mental wellness platform
          </div>

          <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight">
            Feel Better,  
            <span className="text-emerald-600 block">
              One Day at a Time
            </span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-xl">
            Track mood, sleep, and heart signals. Get AI insights and connect
            with licensed counselors — all in one calm, secure space.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full bg-emerald-600 hover:bg-emerald-700">
              <a href={apkDownloadPath} download={apkDownloadName}>
                <Download className="h-4 w-4 mr-2" />
                Download APK
              </a>
            </Button>

            <Link to="/login">
              <Button size="lg" variant="outline" className="rounded-full">
                <LogIn className="h-4 w-4 mr-2" />
                Login
              </Button>
            </Link>
          </div>

          {/* TRUST */}
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Private by design
            </div>
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-violet-500" />
              AI insights
            </div>
            <div className="flex items-center gap-2">
              <HeartPulse className="h-4 w-4 text-red-500" />
              Health tracking
            </div>
          </div>
        </div>

        {/* RIGHT HERO CARD */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-200/40 to-sky-200/40 blur-3xl rounded-full" />

          <div className="relative grid gap-4">
            <div className="backdrop-blur-xl bg-white/70 border rounded-3xl p-6 shadow-xl">
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Smile className="h-4 w-4" /> Mood Score
              </div>
              <div className="text-3xl font-bold mt-2">8.4</div>
              <div className="text-xs text-emerald-600 mt-1">
                +14% this week
              </div>
            </div>

            <div className="backdrop-blur-xl bg-white/70 border rounded-3xl p-6 shadow-xl">
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <HeartPulse className="h-4 w-4" /> Heart Rate
              </div>
              <div className="text-3xl font-bold mt-2">
                72 <span className="text-sm text-slate-500">bpm</span>
              </div>
            </div>

            <div className="backdrop-blur-xl bg-white/70 border rounded-3xl p-6 shadow-xl">
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Moon className="h-4 w-4" /> Sleep
              </div>
              <div className="text-2xl font-bold mt-2">7h 48m</div>
              <div className="h-2 bg-slate-200 rounded-full mt-3 overflow-hidden">
                <div className="h-full w-[75%] bg-emerald-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Everything you need for better mental health
        </h2>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-3xl bg-white border shadow-sm hover:shadow-xl transition"
            >
              <f.icon className="h-6 w-6 text-emerald-600" />
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center">What users say</h2>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white border rounded-3xl p-6 shadow-sm">
              <div className="flex gap-1 text-yellow-500">
                <Star className="h-4 w-4" />
                <Star className="h-4 w-4" />
                <Star className="h-4 w-4" />
                <Star className="h-4 w-4" />
                <Star className="h-4 w-4" />
              </div>
              <p className="mt-4 text-slate-600">"{t.text}"</p>
              <div className="mt-4 font-semibold">{t.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* APP PREVIEW */}
      <section id="preview" className="max-w-6xl mx-auto px-6 py-20">
        <div className="rounded-3xl bg-emerald-600 text-white p-12 md:p-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-bold">Designed for calm living</h2>
            <p className="mt-4 opacity-90">
              A simple mobile experience that fits into your daily routine.
            </p>
            <Button asChild className="mt-6 bg-white text-emerald-700 hover:bg-slate-100 rounded-full">
              <a href={apkDownloadPath} download={apkDownloadName}>
                <Download className="h-4 w-4 mr-2" />
                Download APK
              </a>
            </Button>
          </div>

          <div className="grid gap-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white/20 border border-white/30 rounded-2xl p-6"
              >
                Screen {i}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-10">FAQ</h2>

        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>Is my data private?</AccordionTrigger>
            <AccordionContent>
              Yes. Your data is encrypted and never sold or shared.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger>Are counselors licensed?</AccordionTrigger>
            <AccordionContent>
              All counselors are verified and licensed professionals.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger>Can AI replace therapy?</AccordionTrigger>
            <AccordionContent>
              No. AI provides insights, but therapy is done by humans.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-slate-900 text-white rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-bold">Start your wellness journey today</h2>
          <p className="mt-3 text-slate-300">
            Track. Reflect. Improve your mental wellbeing.
          </p>

          <Button className="mt-8 bg-emerald-500 hover:bg-emerald-600 rounded-full">
            Get Started Free
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-white">
        <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-semibold text-lg">WellMind</div>
            <p className="text-slate-500 mt-2">
              Your mental health companion.
            </p>
          </div>

          <div>
            <div className="font-semibold mb-2">Links</div>
            <div className="text-slate-500 space-y-1">
              <div>Features</div>
              <div>Privacy</div>
              <div>Terms</div>
            </div>
          </div>

          <div>
            <div className="font-semibold mb-2">Contact</div>
            <div className="flex items-center gap-2 text-slate-500">
              <Mail className="h-4 w-4" />
              support@wellmind.app
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-slate-400 py-4 border-t">
          © {new Date().getFullYear()} WellMind
        </div>
      </footer>
    </div>
  );
}
