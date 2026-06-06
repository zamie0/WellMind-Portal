import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";

export const Route = createFileRoute("/admin/reports")({ component: Reports });

function Reports() {
  const rows = [
    { name: "User engagement", desc: "Active users, retention, churn", size: "1.2 MB" },
    { name: "Counselor performance", desc: "Sessions, ratings, response time", size: "820 KB" },
    { name: "Health insights summary", desc: "Sleep, heart, mood aggregates", size: "650 KB" },
    { name: "Risk & alerts", desc: "AI risk score distribution", size: "440 KB" },
  ];
  return (
    <div className="space-y-3">
      {rows.map(r=>(
        <div key={r.name} className="rounded-2xl bg-card shadow-soft p-5 flex items-center gap-4">
          <div>
            <div className="font-semibold">{r.name}</div>
            <div className="text-sm text-muted-foreground">{r.desc} · {r.size}</div>
          </div>
          <div className="ml-auto flex gap-2">
            <Button variant="outline"><FileDown className="h-4 w-4 mr-1"/>CSV</Button>
            <Button className="bg-[hsl(var(--primary))]"><FileDown className="h-4 w-4 mr-1"/>PDF</Button>
          </div>
        </div>
      ))}
    </div>
  );
}
