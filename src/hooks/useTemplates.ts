import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type DbTemplate = Database["public"]["Tables"]["templates"]["Row"];

export interface TemplateField {
  id: string;
  label: string;
  value: string;
  type: "text" | "textarea" | "date";
}

export interface Template {
  id: string;
  title: string;
  category: string;
  premium: boolean;
  rating: number;
  downloads: number;
  color: string;
  fields: TemplateField[];
  content: string;
}

const mapTemplate = (t: DbTemplate): Template => ({
  id: t.id,
  title: t.title,
  category: t.category,
  premium: t.premium,
  rating: Number(t.rating) || 4.5,
  downloads: t.downloads || 0,
  color: t.color || "from-emerald-400 to-teal-500",
  fields: (t.fields as unknown as TemplateField[]) || [],
  content: t.content,
});

export const useTemplates = (category?: string) => {
  return useQuery({
    queryKey: ["templates", category],
    queryFn: async () => {
      let query = supabase.from("templates").select("*").order("downloads", { ascending: false });
      if (category && category !== "All") {
        query = query.eq("category", category);
      }
      const { data, error } = await query;
      if (error) throw error;
      return (data || []).map(mapTemplate);
    },
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase.from("categories").select("*").order("name");
      if (error) throw error;
      return data || [];
    },
  });
};
