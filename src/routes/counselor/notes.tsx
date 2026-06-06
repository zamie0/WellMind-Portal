import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FileDown, Plus } from "lucide-react";

export const Route = createFileRoute("/counselor/notes")({ component: Notes });

function Notes() {
  const items = [
    { client: "Sara Ahmed", date: "May 22", text: "Worked on breathing exercises. Sleep improving." },
    { client: "Omar Khaled", date: "May 21", text: "Stable mood. Discussed work boundaries." },
    { client: "Nora Mahmoud", date: "May 20", text: "Increased anxiety. Recommend daily check-in." },
  ];
  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-4">
      <div className="space-y-3">
        {items.map((n,i)=>(
          <div key={i} className="rounded-2xl bg-card shadow-soft p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{n.client}</div>
                <div className="text-xs text-muted-foreground">{n.date}</div>
              </div>
              <Button variant="ghost" size="sm"><FileDown className="h-4 w-4 mr-1"/>Export</Button>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{n.text}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl bg-card shadow-soft p-5 h-fit">
        <h3 className="font-semibold flex items-center gap-2"><Plus className="h-4 w-4"/>New note</h3>
        <Textarea className="mt-3 min-h-40" placeholder="Write a private session note…"/>
        <Button className="mt-3 w-full bg-[hsl(var(--primary))]">Save</Button>
      </div>
    </div>
  );
}
