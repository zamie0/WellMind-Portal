import { Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect, type ComponentType } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, LogOut, Settings, Sparkles, User as UserIcon, ChevronDown } from "lucide-react";
import { getAuth, setAuth, useAuth, type Role } from "@/lib/auth";

export interface NavItem {
  title: string;
  url: string;
  icon: ComponentType<{ className?: string }>;
}

export function DashboardShell({
  items,
  role,
  brandLabel,
}: {
  items: NavItem[];
  role: Role;
  brandLabel: string;
}) {
  const navigate = useNavigate();
  const user = useAuth();
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const u = getAuth();
    if (!u || u.role !== role) {
      navigate({ to: "/login" });
    }
  }, [navigate, role]);

  return (
    <SidebarProvider>
      <div className="h-screen flex w-full bg-[hsl(var(--background))] overflow-hidden">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 px-2 py-3">
              <div className="h-9 w-9 rounded-xl gradient-hero flex items-center justify-center text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <div className="font-semibold">WellMind</div>
                <div className="text-xs text-muted-foreground">{brandLabel}</div>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Menu</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => {
                    const active = path === item.url;
                    return (
                      <SidebarMenuItem key={item.url}>
                        <SidebarMenuButton asChild isActive={active}>
                          <Link to={item.url} className="flex items-center gap-2">
                            <item.icon className="h-4 w-4" />
                            <span>{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 flex flex-col min-w-0 h-screen">
          <header className="h-14 border-b bg-card flex items-center justify-between px-4 shrink-0 z-10">
            <div className="flex items-center gap-2">
              <h1 className="font-semibold capitalize">
                {path.split("/").filter(Boolean).slice(-1)[0] || "Dashboard"}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-[hsl(var(--primary-light))] transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[hsl(var(--destructive))]" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 rounded-full pl-1 pr-2 py-1 hover:bg-[hsl(var(--primary-light))] transition-colors focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-[hsl(var(--primary-light))] text-[hsl(var(--sage-dark))] font-semibold">
                        {(user?.name || "U").slice(0, 1)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block text-sm text-left">
                      <div className="font-medium leading-tight">{user?.name || "User"}</div>
                      <div className="text-xs text-muted-foreground capitalize">{role}</div>
                    </div>
                    <ChevronDown className="h-4 w-4 text-muted-foreground hidden md:block" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="w-60 rounded-2xl shadow-card border-[hsl(var(--border))] p-2 animate-dropdown-in"
                >
                  <DropdownMenuLabel className="px-3 py-2">
                    <div className="font-semibold">{user?.name || "User"}</div>
                    <div className="text-xs text-muted-foreground font-normal">
                      {user?.email || "—"}
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="rounded-lg cursor-pointer py-2.5 px-3 focus:bg-[hsl(var(--primary-light))]"
                    onClick={() =>
                      navigate({ to: role === "counselor" ? "/counselor/profile" : "/admin/settings" })
                    }
                  >
                    <UserIcon className="h-4 w-4 mr-2" /> View Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="rounded-lg cursor-pointer py-2.5 px-3 focus:bg-[hsl(var(--primary-light))]"
                    onClick={() =>
                      navigate({ to: role === "admin" ? "/admin/settings" : "/counselor/profile" })
                    }
                  >
                    <Settings className="h-4 w-4 mr-2" /> Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="rounded-lg cursor-pointer py-2.5 px-3 text-[hsl(var(--destructive))] focus:bg-[hsl(var(--destructive)/0.1)] focus:text-[hsl(var(--destructive))]"
                    onClick={() => {
                      setAuth(null);
                      navigate({ to: "/login" });
                    }}
                  >
                    <LogOut className="h-4 w-4 mr-2" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-4 md:p-6 animate-fade-in">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "sage",
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: ComponentType<{ className?: string }>;
  tone?: "sage" | "coral" | "sky" | "lavender" | "honey";
}) {
  const bg: Record<string, string> = {
    sage: "bg-[hsl(var(--sage-light))] text-[hsl(var(--sage-dark))]",
    coral: "bg-[hsl(var(--coral-light))] text-[hsl(var(--accent-foreground))]",
    sky: "bg-[hsl(var(--sky-light))] text-[hsl(200_70%_30%)]",
    lavender: "bg-[hsl(var(--lavender-light))] text-[hsl(270_50%_35%)]",
    honey: "bg-[hsl(var(--honey-light))] text-[hsl(40_60%_30%)]",
  };
  return (
    <div className="rounded-2xl bg-card shadow-soft p-5 flex items-center gap-4">
      <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${bg[tone]}`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <div className="text-sm text-muted-foreground">{label}</div>
        <div className="text-2xl font-semibold">{value}</div>
        {hint && <div className="text-xs text-muted-foreground mt-0.5">{hint}</div>}
      </div>
    </div>
  );
}