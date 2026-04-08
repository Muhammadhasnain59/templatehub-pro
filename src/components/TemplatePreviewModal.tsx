import { useState, useRef, useMemo } from "react";
import { X, Download, Edit3, Eye, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import type { Template, TemplateField } from "@/data/templates";

interface Props {
  template: Template | null;
  onClose: () => void;
}

const TemplatePreviewModal = ({ template, onClose }: Props) => {
  const [mode, setMode] = useState<"preview" | "edit">("preview");
  const [fields, setFields] = useState<TemplateField[]>([]);
  const previewRef = useRef<HTMLDivElement>(null);

  // Reset fields when template changes
  useState(() => {
    if (template) {
      setFields(template.fields.map((f) => ({ ...f })));
      setMode("preview");
    }
  });

  const renderedContent = useMemo(() => {
    if (!template) return "";
    let html = template.content;
    fields.forEach((field) => {
      const escaped = field.value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      html = html.split(`{{${field.id}}}`).join(escaped);
    });
    return html;
  }, [template, fields]);

  const updateField = (id: string, value: string) => {
    setFields((prev) => prev.map((f) => (f.id === id ? { ...f, value } : f)));
  };

  const handleDownload = () => {
    const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${template?.title}</title>
<style>body{margin:0;padding:20px;background:#fff;}</style></head>
<body>${renderedContent}</body></html>`;

    const blob = new Blob([fullHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${template?.title?.replace(/\s+/g, "_") || "template"}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`<!DOCTYPE html><html><head><title>${template?.title}</title>
<style>body{margin:0;padding:20px;background:#fff;}@media print{body{padding:0;}}</style></head>
<body>${renderedContent}</body></html>`);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 300);
  };

  if (!template) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm p-4">
      <div className="bg-card rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden border border-border">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-bold text-foreground text-sm">{template.title}</h2>
              <p className="text-xs text-muted-foreground">{template.category}</p>
            </div>
            {template.premium && (
              <Badge className="premium-gradient text-primary-foreground border-0 text-[10px]">Premium</Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={mode === "preview" ? "default" : "outline"}
              onClick={() => setMode("preview")}
              className="gap-1.5"
            >
              <Eye className="w-4 h-4" /> Preview
            </Button>
            <Button
              size="sm"
              variant={mode === "edit" ? "default" : "outline"}
              onClick={() => setMode("edit")}
              className="gap-1.5"
            >
              <Edit3 className="w-4 h-4" /> Edit
            </Button>
            <button onClick={onClose} className="ml-2 p-1.5 rounded-lg hover:bg-muted transition-colors">
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex">
          {/* Edit Panel */}
          {mode === "edit" && (
            <div className="w-80 border-r border-border overflow-y-auto p-4 space-y-4 flex-shrink-0 bg-muted/30">
              <h3 className="text-sm font-semibold text-foreground">Edit Fields</h3>
              {fields.map((field) => (
                <div key={field.id}>
                  <Label className="text-xs text-muted-foreground mb-1.5 block">{field.label}</Label>
                  {field.type === "textarea" ? (
                    <Textarea
                      value={field.value}
                      onChange={(e) => updateField(field.id, e.target.value)}
                      rows={4}
                      className="text-sm"
                    />
                  ) : (
                    <Input
                      type={field.type}
                      value={field.value}
                      onChange={(e) => updateField(field.id, e.target.value)}
                      className="text-sm"
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Preview */}
          <div className="flex-1 overflow-y-auto bg-muted/20 p-6">
            <div
              ref={previewRef}
              className="bg-card rounded-lg shadow-sm border border-border mx-auto max-w-3xl"
              dangerouslySetInnerHTML={{ __html: renderedContent }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-border bg-muted/30">
          <p className="text-xs text-muted-foreground">
            Edit fields to customize, then download or print your template.
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleDownload} className="gap-1.5">
              <Download className="w-4 h-4" /> Download HTML
            </Button>
            <Button size="sm" onClick={handlePrint} className="gap-1.5">
              <Download className="w-4 h-4" /> Print / Save PDF
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatePreviewModal;
