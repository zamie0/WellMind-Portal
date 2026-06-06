import { createFileRoute } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState, useEffect } from "react";
import { ClientProfile } from "@/components/client-profile";
import { apiRequest } from "@/lib/apiClient";

export const Route = createFileRoute("/admin/users")({
  component: AdminUsers,
});

interface UserData {
  id: string;
  email: string;
  name: string;
  status?: string;
}

function AdminUsers() {
  const [selected, setSelected] = useState<any | null>(null);
  const [userList, setUserList] = useState<any[]>([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await apiRequest<{ users: UserData[] }>("/api/user");
        const mappedUsers = response.users.map((u: UserData) => ({
          id: u.id,
          name: u.name || "User",
          email: u.email,
          risk: Math.floor(Math.random() * 100),
          mood: "stable",
          counselor: "Unassigned",
          status: u.status === "active" ? "Active" : "Inactive",
        }));
        setUserList(mappedUsers);
      } catch (error) {
        console.error("Failed to load users:", error);
        setUserList([]);
      }
    };
    loadUsers();
  }, []);

  return (
    <div className="rounded-2xl bg-card shadow-soft p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">All users</h3>
        <Badge variant="secondary">{userList.length} users</Badge>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead><TableHead>Email</TableHead>
            <TableHead>Risk</TableHead><TableHead>Mood</TableHead>
            <TableHead>Counselor</TableHead><TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {userList.map(u=>(
            <TableRow key={u.id}>
              <TableCell className="font-medium">{u.name}</TableCell>
              <TableCell className="text-muted-foreground">{u.email}</TableCell>
              <TableCell>
                <Badge variant={u.risk>70?"destructive":u.risk>40?"secondary":"outline"}>{u.risk}</Badge>
              </TableCell>
              <TableCell>{u.mood}</TableCell>
              <TableCell>{u.counselor}</TableCell>
              <TableCell><Badge variant={u.status==="Active"?"default":"outline"}>{u.status}</Badge></TableCell>
              <TableCell className="text-right">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="sm" onClick={()=>setSelected(u)}>View</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader><DialogTitle className="sr-only">{selected?.name ?? "Client"}</DialogTitle></DialogHeader>
                    {selected && (
                      <>
                        <ClientProfile user={selected} role="admin" />
                        <div className="flex gap-2 pt-2">
                          <Button className="flex-1">Assign counselor</Button>
                          <Button variant="outline" className="flex-1">Toggle status</Button>
                        </div>
                      </>
                    )}
                  </DialogContent>
                </Dialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
