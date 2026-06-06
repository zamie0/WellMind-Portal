import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { apiRequest } from "@/lib/apiClient";

export const Route = createFileRoute("/counselor/appointments")({ component: CounselorAppointments });

type AppointmentItem = {
  id: string;
  client: string;
  counselor: string;
  date: string;
  time: string;
  status: string;
};

function CounselorAppointments() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);

  useEffect(() => {
    const loadAppointments = async () => {
      try {
        const response = await apiRequest<{ appointments: AppointmentItem[] }>("/api/appointment");
        setAppointments(response.appointments);
      } catch (error) {
        console.error("Failed to load appointments", error);
        setAppointments([]);
      }
    };
    void loadAppointments();
  }, []);

  return (
    <div className="grid lg:grid-cols-[320px_1fr] gap-4">
      <div className="rounded-2xl bg-card shadow-soft p-4">
        <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} />
      </div>
      <div className="space-y-3">
        {appointments.map((a) => (
          <div key={a.id} className="rounded-2xl bg-card shadow-soft p-4 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-[hsl(var(--primary-light))] text-[hsl(var(--sage-dark))] flex flex-col items-center justify-center">
              <span className="text-xs">{a.date}</span>
              <span className="text-sm font-semibold">{a.time.split(" ")[0]}</span>
            </div>
            <div className="flex-1">
              <div className="font-medium">{a.client}</div>
              <div className="text-sm text-muted-foreground">{a.time}</div>
              <div className="text-xs text-muted-foreground">with {a.counselor}</div>
            </div>
            <Badge variant={a.status === "Confirmed" ? "default" : "secondary"}>{a.status}</Badge>
            <div className="flex gap-1">
              <Button size="sm" className="bg-[hsl(var(--primary))]">Accept</Button>
              <Button size="sm" variant="outline">Reschedule</Button>
              <Button size="sm" variant="ghost">Reject</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
