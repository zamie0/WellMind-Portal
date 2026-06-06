import { createFileRoute } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { useState, useEffect } from "react";
import { apiRequest } from "@/lib/apiClient";

interface AlertItem {
  id: string;
  user: string;
  severity: string;
  reason: string;
  time: string;
}

export const Route = createFileRoute("/admin/alerts")({ component: Alerts });

function Alerts() {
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
      {alerts.map(a=>(
        <div key={a.id} className="rounded-2xl bg-card shadow-soft p-5 flex items-center gap-4">
          <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${a.severity==="High"?"bg-[hsl(var(--destructive)/0.15)] text-[hsl(var(--destructive))]":"bg-[hsl(var(--accent-light))] text-[hsl(var(--accent-foreground))]"}`}>
            <AlertTriangle className="h-5 w-5"/>
          </div>
          <div className="flex-1">
            <div className="font-medium">{a.user}</div>
            <div className="text-sm text-muted-foreground">{a.reason} · {a.time}</div>
          </div>
          <Badge variant={a.severity==="High"?"destructive":"secondary"}>{a.severity}</Badge>
          <Button size="sm">Take action</Button>
        </div>
      ))}
    </div>
  );
}
