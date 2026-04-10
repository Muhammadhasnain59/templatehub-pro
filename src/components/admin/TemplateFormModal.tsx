import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useCategories } from "@/hooks/useTemplates";
import type { Template, TemplateField } from "@/hooks/useTemplates";

interface Props {
  template: Template | null;
  onClose: () => void;
}

const defaultField: TemplateField = { id: "", label: "", value: "", type: "text" };

const TemplateFormModal = ({ template, onClose }: Props) => {
  const isEdit = !!template;
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: categories } = useCategories();

  const [title, setTitle] = useState(template?.title || "");
  const [category, setCategory] = useState(template?.category || "");
  const [premium, setPremium] = useState(template?.premium || false);
  const [color, setColor] = useState(template?.color || "from-emerald-400 to-teal-500");
  const [content, setContent] = useState(template?.content || "");
  const [fields, setFields] = useState<TemplateField[]>(template?.fields || []);
  const [saving, setSaving] = useState(false);

  const addField = () => {
    setFields([...fields, { ...defaultField, id: `field_${Date.now()}` }]);
  };

  const updateField = (index: number, key: keyof TemplateField, value: string) => {
    setFields((prev) => prev.map((f, i) => (i === index ? { ...f, [key]: value } : f)));
  };

  const removeField = (index: number) => {
    setFields((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!title.trim() || !category.trim() || !content.trim()) {
      toast({ title: "Missing fields", description: "Title, category and content are required.", variant: "destructive" });
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        category: category.trim(),
        premium,
        color,
        content,
        fields: fields as unknown as Record<string, unknown>[],
      };

      if (isEdit) {
        const { error } = await supabase.from("templates").update(payload).eq("id", template.id);
        if (error) throw error;
        toast({ title: "Template updated" });
      } else {
        const { error } = await supabase.from("templates").insert(payload);
        if (error) throw error;
        toast({ title: "Template created" });
      }

      queryClient.invalidateQueries({ queryKey: ["templates"] });
      onClose();
    } catch (err: unknown) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm p-4">
      <div className="bg-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border border-border">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-bold text-foreground">{isEdit ? "Edit Template" : "New Template"}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-muted-foreground mb-1.5 block">Title</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Template title" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1.5 block">Category</Label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">Select category</option>
                {(categories || []).map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-muted-foreground mb-1.5 block">Gradient Color</Label>
              <Input value={color} onChange={(e) => setColor(e.target.value)} placeholder="from-emerald-400 to-teal-500" />
            </div>
            <div className="flex items-center gap-3 pt-5">
              <Switch checked={premium} onCheckedChange={setPremium} />
              <Label className="text-sm text-foreground">Premium Template</Label>
            </div>
          </div>

          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block">HTML Content</Label>
            <Textarea value={content} onChange={(e) => setContent(e.target.value)} rows={8} placeholder="<div>…</div>" className="font-mono text-xs" />
          </div>

          {/* Fields editor */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-xs text-muted-foreground">Editable Fields</Label>
              <Button variant="outline" size="sm" onClick={addField}>+ Add Field</Button>
            </div>
            <div className="space-y-3">
              {fields.map((field, i) => (
                <div key={i} className="flex items-end gap-2 p-3 rounded-lg bg-muted/30 border border-border">
                  <div className="flex-1">
                    <Label className="text-[10px] text-muted-foreground">ID</Label>
                    <Input value={field.id} onChange={(e) => updateField(i, "id", e.target.value)} className="text-xs h-8" />
                  </div>
                  <div className="flex-1">
                    <Label className="text-[10px] text-muted-foreground">Label</Label>
                    <Input value={field.label} onChange={(e) => updateField(i, "label", e.target.value)} className="text-xs h-8" />
                  </div>
                  <div className="flex-1">
                    <Label className="text-[10px] text-muted-foreground">Default Value</Label>
                    <Input value={field.value} onChange={(e) => updateField(i, "value", e.target.value)} className="text-xs h-8" />
                  </div>
                  <div className="w-24">
                    <Label className="text-[10px] text-muted-foreground">Type</Label>
                    <select
                      value={field.type}
                      onChange={(e) => updateField(i, "type", e.target.value)}
                      className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-xs"
                    >
                      <option value="text">text</option>
                      <option value="textarea">textarea</option>
                      <option value="date">date</option>
                    </select>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => removeField(i)}>
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 px-5 py-3 border-t border-border bg-muted/30">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Update" : "Create"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TemplateFormModal;
