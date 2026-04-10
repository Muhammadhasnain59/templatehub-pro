import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Pencil, Trash2, LogOut, FileText, Shield, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useTemplates } from "@/hooks/useTemplates";
import { useAdminCheck } from "@/hooks/useAdminCheck";
import TemplateFormModal from "@/components/admin/TemplateFormModal";
import DeleteConfirmDialog from "@/components/admin/DeleteConfirmDialog";
import type { Template } from "@/hooks/useTemplates";

const Admin = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { data: templates, isLoading } = useTemplates();
  const { isAdmin, isLoading: checkingRole } = useAdminCheck();

  const [search, setSearch] = useState("");
  const [editTemplate, setEditTemplate] = useState<Template | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteTemplate, setDeleteTemplate] = useState<Template | null>(null);

  if (checkingRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Checking permissions…</p>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <Shield className="w-12 h-12 text-destructive" />
        <h1 className="text-xl font-bold text-foreground">Access Denied</h1>
        <p className="text-muted-foreground text-sm">You need admin privileges to view this page.</p>
        <Button variant="outline" onClick={() => navigate("/")} className="gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Button>
      </div>
    );
  }

  const filtered = (templates || []).filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="text-lg font-bold text-foreground">Admin Panel</span>
              <p className="text-xs text-muted-foreground">Manage templates</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-1.5">
              <ArrowLeft className="w-4 h-4" /> Site
            </Button>
            <Button variant="ghost" size="sm" onClick={signOut} className="gap-1.5">
              <LogOut className="w-4 h-4" /> Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <Input
            placeholder="Search templates…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
          <Button onClick={() => { setEditTemplate(null); setShowForm(true); }} className="gap-2">
            <Plus className="w-4 h-4" /> Add Template
          </Button>
        </div>

        {/* Table */}
        {isLoading ? (
          <p className="text-muted-foreground text-center py-12">Loading templates…</p>
        ) : (
          <div className="rounded-lg border border-border overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Title</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Category</th>
                  <th className="text-center px-4 py-3 font-medium text-muted-foreground">Premium</th>
                  <th className="text-center px-4 py-3 font-medium text-muted-foreground">Downloads</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground">{t.title}</td>
                    <td className="px-4 py-3 text-muted-foreground">{t.category}</td>
                    <td className="px-4 py-3 text-center">
                      {t.premium ? (
                        <Badge className="bg-primary/10 text-primary border-0 text-xs">Premium</Badge>
                      ) : (
                        <Badge variant="secondary" className="text-xs">Free</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center text-muted-foreground">{t.downloads}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => { setEditTemplate(t); setShowForm(true); }}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteTemplate(t)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">
                      No templates found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {showForm && (
        <TemplateFormModal
          template={editTemplate}
          onClose={() => { setShowForm(false); setEditTemplate(null); }}
        />
      )}

      {deleteTemplate && (
        <DeleteConfirmDialog
          template={deleteTemplate}
          onClose={() => setDeleteTemplate(null)}
        />
      )}
    </div>
  );
};

export default Admin;
