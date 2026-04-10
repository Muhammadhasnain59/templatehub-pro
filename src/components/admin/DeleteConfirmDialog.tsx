import { useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import type { Template } from "@/hooks/useTemplates";

interface Props {
  template: Template;
  onClose: () => void;
}

const DeleteConfirmDialog = ({ template, onClose }: Props) => {
  const [deleting, setDeleting] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const { error } = await supabase.from("templates").delete().eq("id", template.id);
      if (error) throw error;
      toast({ title: "Template deleted" });
      queryClient.invalidateQueries({ queryKey: ["templates"] });
      onClose();
    } catch (err: unknown) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm p-4">
      <div className="bg-card rounded-xl shadow-xl w-full max-w-sm p-6 border border-border space-y-4">
        <h3 className="font-bold text-foreground">Delete Template</h3>
        <p className="text-sm text-muted-foreground">
          Are you sure you want to delete <strong>{template.title}</strong>? This cannot be undone.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
            {deleting ? "Deleting…" : "Delete"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmDialog;
