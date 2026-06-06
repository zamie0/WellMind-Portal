import { createFileRoute } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Check, X, FileText, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { API_BASE_URL, apiRequest } from "@/lib/apiClient";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/counselors")({ component: AdminCounselors });

type CounselorCard = {
  id: string;
  name: string;
  specialization: string;
  rating: number;
  status: string;
  clients: number;
  certificateUrl?: string;
};

function resolveCertificateUrl(certificateUrl?: string) {
  if (!certificateUrl) {
    return undefined;
  }

  const normalizedUrl = certificateUrl.trim();
  if (!normalizedUrl) {
    return undefined;
  }

  if (/^(https?:|data:|blob:)/i.test(normalizedUrl)) {
    return normalizedUrl;
  }

  if (API_BASE_URL) {
    const normalizedPath = normalizedUrl.startsWith("/") ? normalizedUrl : `/${normalizedUrl}`;
    return `${API_BASE_URL}${normalizedPath}`;
  }

  return normalizedUrl;
}

function AdminCounselors() {
  const [items, setItems] = useState<CounselorCard[]>([]);
  const [previewCertificateUrl, setPreviewCertificateUrl] = useState<string | null>(null);

  const loadCounselors = async () => {
    try {
      const response = await apiRequest<{
        counselors: Array<{
          id: string;
          name?: string;
          displayName?: string;
          specializations?: string[];
          rating?: number;
          status: string;
          certificateUrl?: string;
        }>;
      }>("/api/counselor");

      setItems(
        response.counselors.map((c) => ({
          id: c.id,
          name: c.name || c.displayName || "Counselor",
          specialization: c.specializations?.join(", ") || "General Counseling",
          rating: c.rating || 0,
          status: c.status === "approved" ? "Approved" : c.status === "rejected" ? "Rejected" : "Pending",
          clients: 0,
          certificateUrl: resolveCertificateUrl(c.certificateUrl),
        })),
      );
    } catch {
      setItems([]);
    }
  };

  useEffect(() => {
    void loadCounselors();
  }, []);

  const approveCounselor = async (counselorId: string) => {
    try {
      await apiRequest(`/api/counselor/${counselorId}/approve`, {
        method: "PATCH",
      });
      toast.success("Counselor approved.");
      await loadCounselors();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to approve counselor");
    }
  };

  const rejectCounselor = async (counselorId: string) => {
    try {
      await apiRequest(`/api/counselor/${counselorId}/reject`, {
        method: "PATCH",
      });
      toast.success("Counselor rejected.");
      await loadCounselors();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to reject counselor");
    }
  };

  return (
    <div className="space-y-5">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(c=>(
        <div key={c.id} className="rounded-2xl bg-card shadow-soft p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="font-semibold">{c.name}</div>
              <div className="text-sm text-muted-foreground">{c.specialization}</div>
            </div>
            <Badge variant={c.status==="Approved"?"default":"secondary"}>{c.status}</Badge>
          </div>
          <div className="flex items-center gap-4 mt-3 text-sm">
            <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-[hsl(var(--honey))] text-[hsl(var(--honey))]"/> {c.rating}</span>
            <span className="text-muted-foreground">{c.clients} clients</span>
          </div>

          {/* Certificate Section */}
          {c.certificateUrl && (
            <div className="mt-4 p-3 rounded-lg bg-[hsl(var(--muted))] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[hsl(var(--primary))]" />
                <span className="text-xs font-medium">Certificate</span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCertificateUrl(c.certificateUrl ?? null)}
                className="text-[hsl(var(--primary))] hover:text-[hsl(var(--primary-dark))] transition-colors"
                aria-label="Preview certificate"
              >
                <Download className="h-4 w-4" />
              </button>
            </div>
          )}

          {c.status==="Pending" ? (
            <div className="flex gap-2 mt-4">
              <Button size="sm" className="flex-1 bg-[hsl(var(--primary))]" onClick={() => approveCounselor(c.id)}><Check className="h-4 w-4 mr-1"/>Approve</Button>
              <Button size="sm" variant="outline" className="flex-1" onClick={() => rejectCounselor(c.id)}><X className="h-4 w-4 mr-1"/>Reject</Button>
            </div>
          ) : c.status === "Rejected" ? (
            <Button size="sm" variant="ghost" className="mt-4 w-full" disabled>Rejected</Button>
          ) : (
            <Button size="sm" variant="ghost" className="mt-4 w-full">View profile</Button>
          )}
        </div>
      ))}
      </div>

      <Dialog open={Boolean(previewCertificateUrl)} onOpenChange={(open) => !open && setPreviewCertificateUrl(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Certificate Preview</DialogTitle>
            <DialogDescription>Review uploaded counselor credentials.</DialogDescription>
          </DialogHeader>

          {previewCertificateUrl?.startsWith("data:image/") ? (
            <img src={previewCertificateUrl} alt="Counselor certificate" className="w-full max-h-[70vh] object-contain rounded-md" />
          ) : (
            <iframe
              src={previewCertificateUrl || ""}
              title="Counselor certificate"
              className="w-full h-[70vh] rounded-md border"
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
