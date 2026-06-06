import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell, type NavItem } from "@/components/dashboard-shell";
import {
  LayoutDashboard, Users, Stethoscope, CalendarDays, Activity,
  AlertTriangle, Heart, FileBarChart, Settings,
} from "lucide-react";

const items: NavItem[] = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Users", url: "/admin/users", icon: Users },
  { title: "Counselors", url: "/admin/counselors", icon: Stethoscope },
  { title: "Appointments", url: "/admin/appointments", icon: CalendarDays },
  { title: "Health Insights", url: "/admin/insights", icon: Activity },
  { title: "Alerts & Risk", url: "/admin/alerts", icon: AlertTriangle },
  { title: "Community", url: "/admin/community", icon: Heart },
  { title: "Reports", url: "/admin/reports", icon: FileBarChart },
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

export const Route = createFileRoute("/admin")({
  component: () => <DashboardShell items={items} role="admin" brandLabel="Admin" />,
});
