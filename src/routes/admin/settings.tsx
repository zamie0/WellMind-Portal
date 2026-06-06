import { createFileRoute } from "@tanstack/react-router";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/admin/settings")({ component: Settings });

function Settings() {
  const permissions = [
    "Manage users", "Manage counselors", "View reports",
    "Export data", "Approve registrations", "Send broadcast alerts",
  ];
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-card shadow-soft p-5">
        <h3 className="font-semibold">Admin role permissions</h3>
        <div className="space-y-3 mt-4">
          {permissions.map((p,i)=>(
            <div key={p} className="flex items-center justify-between">
              <Label>{p}</Label>
              <Switch defaultChecked={i!==5}/>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl bg-card shadow-soft p-5">
        <h3 className="font-semibold">System</h3>
        <p className="text-sm text-muted-foreground mt-2">Configure global preferences for WellMind.</p>
        <div className="space-y-3 mt-4">
          <div className="flex items-center justify-between"><Label>Email notifications</Label><Switch defaultChecked/></div>
          <div className="flex items-center justify-between"><Label>AI risk scoring</Label><Switch defaultChecked/></div>
          <div className="flex items-center justify-between"><Label>Auto-approve counselors</Label><Switch/></div>
        </div>
      </div>
    </div>
  );
}
