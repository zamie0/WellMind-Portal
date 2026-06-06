import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Area, AreaChart, Bar, BarChart, Line, LineChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid,
} from "recharts";
import {
  Heart, Moon, Activity, Droplet, AlertTriangle, Bot, User as UserIcon,
  TrendingUp, Sparkles, FileText, CalendarDays,
} from "lucide-react";

const healthData = {
  sleep: [
    { day: "Mon", hours: 6.2 },
    { day: "Tue", hours: 6.8 },
    { day: "Wed", hours: 6.4 },
    { day: "Thu", hours: 7.0 },
    { day: "Fri", hours: 7.1 },
    { day: "Sat", hours: 7.6 },
    { day: "Sun", hours: 7.2 },
  ],
  heart: [
    { time: "8 AM", bpm: 78 },
    { time: "12 PM", bpm: 82 },
    { time: "4 PM", bpm: 79 },
    { time: "8 PM", bpm: 84 },
  ],
  spo2: [
    { day: "Mon", value: 96 },
    { day: "Tue", value: 97 },
    { day: "Wed", value: 97 },
    { day: "Thu", value: 98 },
    { day: "Fri", value: 97 },
  ],
  steps: [
    { day: "Mon", steps: 5600 },
    { day: "Tue", steps: 7300 },
    { day: "Wed", steps: 8100 },
    { day: "Thu", steps: 6800 },
    { day: "Fri", steps: 7600 },
  ],
};

const mindBuddyChat = [
  { role: "assistant", text: "How are you feeling today?", time: "09:24" },
  { role: "user", text: "A little tense, but okay.", time: "09:25" },
  { role: "assistant", text: "That sounds like a lot. Want to try a breathing exercise?", time: "09:26" },
];

const clientNotes = [
  { date: "Apr 22", author: "Counselor", text: "Recommended small evening walks.", },
  { date: "Apr 20", author: "MindBuddy", text: "Mood and sleep patterns are more stable.", },
];

const sessionHistory = [
  { date: "Mar 28", duration: "45 min", type: "Intake", summary: "Initial intake conversation" },
  { date: "Apr 15", duration: "30 min", type: "Follow-up", summary: "Follow-up check-in" },
];

const moodTrend = [
  { day: "Mon", mood: 6 },
  { day: "Tue", mood: 7 },
  { day: "Wed", mood: 6 },
  { day: "Thu", mood: 7 },
  { day: "Fri", mood: 8 },
  { day: "Sat", mood: 8 },
  { day: "Sun", mood: 7 },
];

export type ClientProfileUser = {
  id: string;
  name: string;
  email: string;
  risk: number;
  mood: string;
  counselor?: string;
  status?: string;
};

export function ClientProfile({
  user,
  role,
}: {
  user: ClientProfileUser;
  role: "admin" | "counselor";
}) {
  const [note, setNote] = useState("");
  const [reply, setReply] = useState("");

  const riskTone =
    user.risk > 70 ? "destructive" : user.risk > 40 ? "secondary" : "outline";
  const initials = user.name.split(" ").map((n) => n[0]).join("").slice(0, 2);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl bg-card shadow-soft p-5 flex items-start gap-4">
        <Avatar className="h-14 w-14">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">{initials}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="font-semibold text-lg">{user.name}</h2>
            <Badge variant={riskTone}>Risk {user.risk}</Badge>
            <Badge variant="outline">{user.mood}</Badge>
            {user.status && <Badge variant="secondary">{user.status}</Badge>}
          </div>
          <p className="text-sm text-muted-foreground truncate">{user.email}</p>
          {user.counselor && (
            <p className="text-xs text-muted-foreground mt-1">Counselor: {user.counselor}</p>
          )}
        </div>
      </div>

      {user.risk > 70 && (
        <Alert variant="destructive" className="rounded-2xl">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>High-risk indicators detected</AlertTitle>
          <AlertDescription>
            Combined smartwatch + MindBuddy signals suggest elevated stress. Recommend reaching out today.
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="rounded-2xl bg-muted/60 p-1 flex flex-wrap h-auto">
          <TabsTrigger value="overview" className="rounded-xl">Overview</TabsTrigger>
          <TabsTrigger value="health" className="rounded-xl">Health Data</TabsTrigger>
          <TabsTrigger value="mood" className="rounded-xl">Mood & Insights</TabsTrigger>
          <TabsTrigger value="chat" className="rounded-xl">MindBuddy</TabsTrigger>
          <TabsTrigger value="notes" className="rounded-xl">Notes & Sessions</TabsTrigger>
        </TabsList>

        {/* OVERVIEW */}
        <TabsContent value="overview" className="mt-4 space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Stat icon={<Moon className="h-4 w-4" />} label="Sleep avg" value="6.8h" tone="warn" />
            <Stat icon={<Heart className="h-4 w-4" />} label="Heart avg" value="82 bpm" />
            <Stat icon={<Droplet className="h-4 w-4" />} label="SpO₂" value="97%" />
            <Stat icon={<Activity className="h-4 w-4" />} label="Steps" value="7,360" />
          </div>
          <div className="rounded-2xl bg-card shadow-soft p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-primary" />
              <h3 className="font-semibold">AI summary</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {user.name.split(" ")[0]} shows mild sleep disruption and elevated heart rate spikes during evenings.
              MindBuddy conversations mention exam stress and one reported panic episode this week.
              Mood trend is gradually improving after introducing breathing exercises.
            </p>
          </div>
        </TabsContent>

        {/* HEALTH */}
        <TabsContent value="health" className="mt-4 grid md:grid-cols-2 gap-4">
          <ChartCard title="Sleep (hours)" icon={<Moon className="h-4 w-4" />}>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={healthData.sleep}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" fontSize={11} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Bar dataKey="hours" radius={[6, 6, 0, 0]} fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Heart rate (bpm)" icon={<Heart className="h-4 w-4 text-destructive" />} warn>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={healthData.heart}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" fontSize={11} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Line type="monotone" dataKey="bpm" stroke="hsl(var(--destructive))" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Oxygen (SpO₂ %)" icon={<Droplet className="h-4 w-4" />}>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={healthData.spo2}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" fontSize={11} />
                <YAxis domain={[90, 100]} fontSize={11} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.2)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Steps / activity" icon={<Activity className="h-4 w-4" />}>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={healthData.steps}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" fontSize={11} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Bar dataKey="steps" radius={[6, 6, 0, 0]} fill="hsl(var(--accent))" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </TabsContent>

        {/* MOOD & INSIGHTS */}
        <TabsContent value="mood" className="mt-4 space-y-4">
          <div className="rounded-2xl bg-card shadow-soft p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4 text-primary" />
              <h3 className="font-semibold">Mood trend (7d)</h3>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={moodTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" fontSize={11} />
                <YAxis domain={[0, 10]} fontSize={11} />
                <Tooltip />
                <Area type="monotone" dataKey="mood" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <InsightCard tone="warn" title="Risk level" value={user.risk > 70 ? "High" : user.risk > 40 ? "Moderate" : "Low"} desc="Combined signals" />
            <InsightCard title="Dominant emotion" value={user.mood} desc="Last 7 days" />
            <InsightCard title="Pattern" value="Evening anxiety" desc="HR spikes 8–10 PM" />
          </div>
        </TabsContent>

        {/* MINDBUDDY CHAT */}
        <TabsContent value="chat" className="mt-4 space-y-3">
          <div className="rounded-2xl bg-card shadow-soft p-4 max-h-[420px] overflow-y-auto space-y-3">
            {mindBuddyChat.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === "user" ? "" : "flex-row-reverse"}`}>
                <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${m.role === "user" ? "bg-muted" : "bg-primary/10 text-primary"}`}>
                  {m.role === "user" ? <UserIcon className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm ${m.role === "user" ? "bg-muted" : "bg-primary/10"}`}>
                  <p>{m.text}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{m.time}</p>
                </div>
              </div>
            ))}
          </div>
          {role === "counselor" && (
            <div className="rounded-2xl bg-card shadow-soft p-4 space-y-2">
              <p className="text-sm font-medium">Add a counselor note from this chat</p>
              <Textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Reflect on what MindBuddy surfaced..."
                className="rounded-xl"
              />
              <div className="flex justify-end">
                <Button size="sm" onClick={() => setReply("")}>Save insight</Button>
              </div>
            </div>
          )}
        </TabsContent>

        {/* NOTES & SESSIONS */}
        <TabsContent value="notes" className="mt-4 grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-card shadow-soft p-5 space-y-3">
            <div className="flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /><h3 className="font-semibold">Notes</h3></div>
            <ul className="space-y-2 text-sm">
              {clientNotes.map((n, i) => (
                <li key={i} className="rounded-xl bg-muted p-3">
                  <div className="text-xs text-muted-foreground">{n.date} · {n.author}</div>
                  <div>{n.text}</div>
                </li>
              ))}
            </ul>
            {role === "counselor" && (
              <div className="space-y-2">
                <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a new note..." className="rounded-xl" />
                <Button size="sm" onClick={() => setNote("")}>Add note</Button>
              </div>
            )}
          </div>
          <div className="rounded-2xl bg-card shadow-soft p-5">
            <div className="flex items-center gap-2 mb-3"><CalendarDays className="h-4 w-4 text-primary" /><h3 className="font-semibold">Session history</h3></div>
            <ul className="space-y-2 text-sm">
              {sessionHistory.map((s, i) => (
                <li key={i} className="flex items-center justify-between rounded-xl bg-muted p-3">
                  <span>{s.date}</span>
                  <span className="text-muted-foreground">{s.duration}</span>
                  <Badge variant="outline">{s.type}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Stat({ icon, label, value, tone }: { icon: React.ReactNode; label: string; value: string; tone?: "warn" }) {
  return (
    <div className={`rounded-2xl p-4 shadow-soft ${tone === "warn" ? "bg-destructive/10" : "bg-card"}`}>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">{icon}{label}</div>
      <div className="text-xl font-semibold mt-1">{value}</div>
    </div>
  );
}

function ChartCard({ title, icon, warn, children }: { title: string; icon: React.ReactNode; warn?: boolean; children: React.ReactNode }) {
  return (
    <div className={`rounded-2xl bg-card shadow-soft p-4 ${warn ? "ring-1 ring-destructive/30" : ""}`}>
      <div className="flex items-center gap-2 mb-2"><span>{icon}</span><h4 className="font-medium text-sm">{title}</h4></div>
      {children}
    </div>
  );
}

function InsightCard({ title, value, desc, tone }: { title: string; value: string; desc: string; tone?: "warn" }) {
  return (
    <div className={`rounded-2xl p-4 shadow-soft ${tone === "warn" ? "bg-destructive/10" : "bg-card"}`}>
      <div className="text-xs text-muted-foreground">{title}</div>
      <div className="text-lg font-semibold mt-1">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{desc}</div>
    </div>
  );
}