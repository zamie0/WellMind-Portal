import { createFileRoute } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar } from "@/components/ui/calendar";
import { useState, useEffect } from "react";
import { apiRequest } from "@/lib/apiClient";

interface AppointmentItem {
  id: string;
  client: string;
  counselor: string;
  date: string;
  time: string;
  status: string;
}

export const Route = createFileRoute("/admin/appointments")({ component: AdminAppts });

function AdminAppts() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);

  useEffect(() => {
    const loadAppointments = async () => {
      try {
        const response = await apiRequest<{ appointments: AppointmentItem[] }>("/api/appointment");
        setAppointments(response.appointments);
      } catch (error) {
        console.error("Failed to load appointments", error);
      }
    };
    void loadAppointments();
  }, []);

  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-4">
      <div className="rounded-2xl bg-card shadow-soft p-5">
        <h3 className="font-semibold mb-4">Today's appointments</h3>
        <Table>
          <TableHeader><TableRow>
            <TableHead>Client</TableHead><TableHead>Counselor</TableHead>
            <TableHead>Date</TableHead><TableHead>Time</TableHead>
            <TableHead>Status</TableHead><TableHead className="text-right">Action</TableHead>
          </TableRow></TableHeader>
          <TableBody>
            {appointments.map(a=>(
              <TableRow key={a.id}>
                <TableCell className="font-medium">{a.client}</TableCell>
                <TableCell>{a.counselor}</TableCell>
                <TableCell>{a.date}</TableCell>
                <TableCell>{a.time}</TableCell>
                <TableCell><Badge variant={a.status==="Confirmed"?"default":"secondary"}>{a.status}</Badge></TableCell>
                <TableCell className="text-right"><Button variant="ghost" size="sm">Manage</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="rounded-2xl bg-card shadow-soft p-4">
        <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md" />
      </div>
    </div>
  );
}
