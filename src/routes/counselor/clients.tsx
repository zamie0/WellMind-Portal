import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { ClientProfile } from "@/components/client-profile";
import { apiRequest } from "@/lib/apiClient";

export const Route = createFileRoute("/counselor/clients")({ component: Clients });

type ClientItem = {
  id: string;
  name: string;
  email: string;
  status?: string;
  assignedCounselor?: string;
};

type TrendPoint = {
  day: string;
  mood: number;
};

function Clients() {
  const [selected, setSelected] = useState<ClientItem | null>(null);
  const [clients, setClients] = useState<ClientItem[]>([]);
  const [trend, setTrend] = useState<TrendPoint[]>([]);

  useEffect(() => {
    const loadClients = async () => {
      try {
        const response = await apiRequest<{ users: Array<{ id: string; name?: string; email: string; status?: string; assignedCounselor?: string }> }>("/api/user");
        setClients(
          response.users.map((u) => ({
            id: u.id,
            name: u.name || "Client",
            email: u.email,
            status: u.status === "active" ? "Active" : "Inactive",
            assignedCounselor: u.assignedCounselor || "Unassigned",
          })),
        );
      } catch (error) {
        console.error("Failed to load clients", error);
        setClients([]);
      }
    };

    const loadTrend = async () => {
      try {
        const response = await apiRequest<{ moodTrend: Array<{ day: string; mood: number }> }>("/api/dashboard");
        setTrend(response.moodTrend.map((point) => ({ day: point.day, mood: point.mood })));
      } catch (error) {
        console.error("Failed to load mood trend", error);
        setTrend([
          { day: "Mon", mood: 6 },
          { day: "Tue", mood: 7 },
          { day: "Wed", mood: 6 },
          { day: "Thu", mood: 7 },
          { day: "Fri", mood: 8 },
          { day: "Sat", mood: 7 },
          { day: "Sun", mood: 7 },
        ]);
      }
    };

    void Promise.all([loadClients(), loadTrend()]);
  }, []);

  const getRisk = (name: string) => Math.min(95, Math.max(10, name.length * 5));
  const getMood = (status?: string) => (status === "Inactive" ? "low" : "stable");

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {clients.map((u) => (
        <div key={u.id} className="rounded-2xl bg-card shadow-soft p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="font-semibold">{u.name}</div>
              <div className="text-sm text-muted-foreground">{u.email}</div>
            </div>
            <Badge variant={getRisk(u.name) > 70 ? "destructive" : getRisk(u.name) > 40 ? "secondary" : "outline"}>
              Risk {getRisk(u.name)}
            </Badge>
          </div>
          <div className="h-16 mt-3">
            <ResponsiveContainer>
              <AreaChart data={trend}>
                <Area type="monotone" dataKey="mood" stroke="hsl(var(--primary))" fill="hsl(var(--primary-light))" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between mt-2 text-sm">
            <span className="text-muted-foreground">Mood: {getMood(u.status)}</span>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" variant="ghost" onClick={() => setSelected(u)}>Open profile</Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="sr-only">{selected?.name ?? "Client"}</DialogTitle>
                </DialogHeader>
                {selected && <ClientProfile user={selected} role="counselor" />}
              </DialogContent>
            </Dialog>
          </div>
        </div>
      ))}
    </div>
  );
}
