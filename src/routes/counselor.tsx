import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell, type NavItem } from "@/components/dashboard-shell";
import {
  LayoutDashboard, Users, CalendarDays, Video, Activity,
  AlertTriangle, FileText, User,
} from "lucide-react";

const items: NavItem[] = [
  { title: "Dashboard", url: "/counselor", icon: LayoutDashboard },
  { title: "My Clients", url: "/counselor/clients", icon: Users },
  { title: "Appointments", url: "/counselor/appointments", icon: CalendarDays },
  { title: "Sessions", url: "/counselor/sessions", icon: Video },
  { title: "Health Insights", url: "/counselor/insights", icon: Activity },
  { title: "Alerts", url: "/counselor/alerts", icon: AlertTriangle },
  { title: "Notes & Reports", url: "/counselor/notes", icon: FileText },
  { title: "Profile", url: "/counselor/profile", icon: User },
];

export const Route = createFileRoute("/counselor")({
  component: () => <DashboardShell items={items} role="counselor" brandLabel="Counselor" />,
});
