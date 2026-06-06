import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { StatCard } from "@/components/dashboard-shell";
import { CalendarDays, Users, AlertTriangle, Smile } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/apiClient";

export const Route = createFileRoute("/counselor/")({ component: CounselorHome });

type DashboardStats = {
  totalUsers: number;
  totalCounselors: number;
  appointmentsToday: number;
  highRiskAlerts: number;
};

type TrendPoint = {
  day: string;
  mood: number;
  sleep: number;
  heart: number;
};

type AppointmentItem = {
  id: string;
  client: string;
  counselor: string;
  date: string;
  time: string;
  status: string;
};

type AlertItem = {
  id: string;
  user: string;
  severity: string;
  reason: string;
};

function CounselorHome() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalCounselors: 0,
    appointmentsToday: 0,
    highRiskAlerts: 0,
  });
  const [moodTrend, setMoodTrend] = useState<TrendPoint[]>([]);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await apiRequest<{ moodTrend: TrendPoint[]; stats: DashboardStats }>("/api/dashboard");
        setMoodTrend(response.moodTrend);
        setStats(response.stats);
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      }
    };

    const loadAppointments = async () => {
      try {
        const response = await apiRequest<{ appointments: AppointmentItem[] }>("/api/appointment");
        setAppointments(response.appointments);
      } catch (error) {
        console.error("Failed to load appointments", error);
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

    void Promise.all([loadDashboard(), loadAppointments(), loadAlerts()]);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Today appointments" value={stats.appointmentsToday.toString()} icon={CalendarDays} tone="sage" />
        <StatCard label="Total clients" value={stats.totalUsers.toString()} icon={Users} tone="sky" />
        <StatCard label="High-risk alerts" value={stats.highRiskAlerts.toString()} icon={AlertTriangle} tone="coral" />
        <StatCard label="Total counselors" value={stats.totalCounselors.toString()} icon={Smile} tone="honey" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl bg-card shadow-soft p-5">
          <h3 className="font-semibold mb-3">Client mood trend</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={moodTrend}>
                <defs>
                  <linearGradient id="cm" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Area type="monotone" dataKey="mood" stroke="hsl(var(--accent))" fill="url(#cm)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl bg-card shadow-soft p-5">
          <h3 className="font-semibold mb-3">Today</h3>
          <ul className="space-y-3">
            {appointments.filter((a) => a.date === "Today").map((a) => (
              <li key={a.id} className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">{a.client}</div>
                  <div className="text-xs text-muted-foreground">{a.time}</div>
                </div>
                <Badge variant={a.status === "Confirmed" ? "default" : "secondary"}>{a.status}</Badge>
              </li>
            ))}
            <li className="border-t pt-3">
              <div className="text-sm font-medium mb-1">Alerts</div>
              {alerts.slice(0, 2).map((a) => (
                <div key={a.id} className="text-xs text-muted-foreground">• {a.user} — {a.severity}</div>
              ))}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
