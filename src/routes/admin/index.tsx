import { createFileRoute } from "@tanstack/react-router";
import { StatCard } from "@/components/dashboard-shell";
import { Users, Stethoscope, CalendarDays, AlertTriangle } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Bar, BarChart } from "recharts";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { apiRequest } from "@/lib/apiClient";

interface MoodTrendItem {
  day: string;
  mood: number;
  sleep: number;
  heart: number;
}

interface AlertItem {
  id: string;
  user: string;
  severity: string;
  reason: string;
  time: string;
}

interface DashboardStats {
  totalUsers: number;
  totalCounselors: number;
  appointmentsToday: number;
  highRiskAlerts: number;
}

export const Route = createFileRoute("/admin/")({
  component: AdminHome,
});

function AdminHome() {
  const [moodTrend, setMoodTrend] = useState<MoodTrendItem[]>([]);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalCounselors: 0,
    appointmentsToday: 0,
    highRiskAlerts: 0,
  });

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await apiRequest<{ moodTrend: MoodTrendItem[]; stats: DashboardStats }>("/api/dashboard");
        setMoodTrend(response.moodTrend);
        setStats(response.stats);
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      }
    };

    const loadAlerts = async () => {
      try {
        const response = await apiRequest<{ alerts: AlertItem[] }>("/api/alert");
        setAlerts(response.alerts);
      } catch (error) {
        console.error("Failed to load alerts", error);
      }
    };

    void loadDashboard();
    void loadAlerts();
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Users" value={stats.totalUsers.toString()} hint="Active users" icon={Users} tone="sage" />
        <StatCard label="Counselors" value={stats.totalCounselors.toString()} hint="Total approved" icon={Stethoscope} tone="sky" />
        <StatCard label="Appointments today" value={stats.appointmentsToday.toString()} hint="Today's schedule" icon={CalendarDays} tone="honey" />
        <StatCard label="High-risk Alerts" value={stats.highRiskAlerts.toString()} hint="Action required" icon={AlertTriangle} tone="coral" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl bg-card shadow-soft p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Mood trend — last 7 days</h3>
            <Badge variant="secondary">{moodTrend.length} days</Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={moodTrend}>
                <defs>
                  <linearGradient id="m" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))"/>
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))"/>
                <YAxis stroke="hsl(var(--muted-foreground))"/>
                <Tooltip />
                <Area type="monotone" dataKey="mood" stroke="hsl(var(--primary))" fill="url(#m)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl bg-card shadow-soft p-5">
          <h3 className="font-semibold mb-3">High-risk alerts</h3>
          <ul className="space-y-3">
            {alerts.map((a) => (
              <li key={a.id} className="flex items-start gap-3">
                <div className={`mt-1 h-2 w-2 rounded-full ${a.severity === "High" ? "bg-[hsl(var(--destructive))]" : "bg-[hsl(var(--accent))]"}`}/>
                <div className="text-sm flex-1">
                  <div className="font-medium">{a.user}</div>
                  <div className="text-muted-foreground">{a.reason}</div>
                  <div className="text-xs text-muted-foreground mt-1">{a.time}</div>
                </div>
                <Badge variant={a.severity === "High" ? "destructive" : "secondary"}>{a.severity}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl bg-card shadow-soft p-5">
        <h3 className="font-semibold mb-3">Sleep vs Heart rate (weekly)</h3>
        <div className="h-64">
          <ResponsiveContainer>
            <BarChart data={moodTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))"/>
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))"/>
              <YAxis stroke="hsl(var(--muted-foreground))"/>
              <Tooltip/>
              <Bar dataKey="sleep" fill="hsl(var(--primary))" radius={[8,8,0,0]} />
              <Bar dataKey="heart" fill="hsl(var(--accent))" radius={[8,8,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
