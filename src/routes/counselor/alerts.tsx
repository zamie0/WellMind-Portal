import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, MessageSquare, CalendarPlus } from "lucide-react";
import { apiRequest } from "@/lib/apiClient";

export const Route = createFileRoute("/counselor/alerts")({ component: AlertsRoute });

type AlertItem = {
  id: string;
  user: string;
  reason: string;
  severity: string;
};

function AlertsRoute() {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        const response = await apiRequest<{ alerts: AlertItem[] }>("/api/alert");
        setAlerts(response.alerts);
      } catch (error) {
        console.error("Failed to load alerts", error);
      }
    };
    void loadAlerts();
  }, []);

  return (
    <div className="space-y-3">
      {alerts.map((a) => (
        <div key={a.id} className="rounded-2xl bg-card shadow-soft p-5 flex items-center gap-4 flex-wrap">
          <div
            className={`h-12 w-12 rounded-xl flex items-center justify-center ${
              a.severity === "High"
                ? "bg-[hsl(var(--destructive)/0.15)] text-[hsl(var(--destructive))]"
                : "bg-[hsl(var(--accent-light))] text-[hsl(var(--accent-foreground))]"
            }`}
          >
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-48">
            <div className="font-medium">{a.user}</div>
            <div className="text-sm text-muted-foreground">{a.reason}</div>
          </div>
          <Badge variant={a.severity === "High" ? "destructive" : "secondary"}>{a.severity}</Badge>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <MessageSquare className="h-4 w-4 mr-1" />Contact
            </Button>
            <Button size="sm" className="bg-[hsl(var(--primary))]">
              <CalendarPlus className="h-4 w-4 mr-1" />Schedule
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
