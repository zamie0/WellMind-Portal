import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Camera, Mail, Phone, MapPin, Briefcase } from "lucide-react";
import { useRef, useState } from "react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/counselor/profile")({ component: Profile });

function Profile() {
  const user = useAuth();
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const fileRef = useRef<HTMLInputElement>(null);
  const [avatar, setAvatar] = useState<string | null>(null);

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setAvatar(reader.result as string);
    reader.readAsDataURL(f);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      {/* Header card with avatar */}
      <div className="rounded-2xl bg-card shadow-soft p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <div className="relative">
          <Avatar className="h-24 w-24 ring-4 ring-[hsl(var(--primary-light))]">
            {avatar ? (
              <img src={avatar} alt="avatar" className="h-full w-full object-cover" />
            ) : (
              <AvatarFallback className="bg-[hsl(var(--primary-light))] text-[hsl(var(--sage-dark))] text-2xl font-semibold">
                {(user?.name || "L").slice(0, 1)}
              </AvatarFallback>
            )}
          </Avatar>
          <button
            onClick={() => fileRef.current?.click()}
            className="absolute -bottom-1 -right-1 h-9 w-9 rounded-full bg-[hsl(var(--primary))] text-white flex items-center justify-center shadow-soft hover:scale-105 transition-transform"
            aria-label="Change photo"
          >
            <Camera className="h-4 w-4" />
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPick} />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-xl font-semibold">{user?.name || "Dr. Layla Hassan"}</h2>
          <p className="text-sm text-muted-foreground">Licensed Clinical Psychologist</p>
          <div className="mt-3 flex flex-wrap gap-2 justify-center sm:justify-start">
            <span className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-[hsl(var(--sage-light))] text-[hsl(var(--sage-dark))]">
              <Briefcase className="h-3 w-3" /> 12 yrs experience
            </span>
            <span className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-[hsl(var(--coral-light))] text-[hsl(var(--accent-foreground))]">
              Anxiety & Depression
            </span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Personal information */}
        <div className="rounded-2xl bg-card shadow-soft p-6 space-y-4">
          <h3 className="font-semibold text-lg">Personal information</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Full name</Label>
              <Input defaultValue={user?.name || "Dr. Layla Hassan"} className="rounded-xl"/>
            </div>
            <div className="space-y-1.5">
              <Label>Specialization</Label>
              <Input defaultValue="Anxiety & Depression" className="rounded-xl"/>
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Bio</Label>
              <Textarea
                defaultValue="Licensed clinical psychologist, 12 years experience helping clients build resilience."
                className="rounded-xl min-h-[88px]"
              />
            </div>
          </div>
        </div>

        {/* Contact details */}
        <div className="rounded-2xl bg-card shadow-soft p-6 space-y-4">
          <h3 className="font-semibold text-lg">Contact details</h3>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> Email</Label>
              <Input defaultValue={user?.email || "layla@wellmind.app"} className="rounded-xl"/>
            </div>
            <div className="space-y-1.5">
              <Label className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> Phone</Label>
              <Input defaultValue="+1 (555) 240-9931" className="rounded-xl"/>
            </div>
            <div className="space-y-1.5">
              <Label className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Location</Label>
              <Input defaultValue="San Francisco, CA" className="rounded-xl"/>
            </div>
          </div>
        </div>

        {/* Availability */}
        <div className="rounded-2xl bg-card shadow-soft p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-lg">Availability schedule</h3>
            <span className="text-xs text-muted-foreground">Toggle days you accept sessions</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {days.map((d,i)=>(
              <div key={d} className="flex items-center justify-between bg-[hsl(var(--muted))] rounded-xl px-4 py-3 transition-colors hover:bg-[hsl(var(--primary-light))]">
                <div>
                  <div className="font-medium">{d}</div>
                  <div className="text-xs text-muted-foreground">9:00 AM — 5:00 PM</div>
                </div>
                <Switch defaultChecked={i<5}/>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pb-2">
        <Button variant="outline" className="rounded-xl">Cancel</Button>
        <Button className="rounded-xl bg-[hsl(var(--primary))] hover:bg-[hsl(var(--sage-dark))] transition-colors">
          Save changes
        </Button>
      </div>
    </div>
  );
}
