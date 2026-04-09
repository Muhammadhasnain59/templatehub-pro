import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export const useDownloads = () => {
  const { user } = useAuth();

  const trackDownload = async (templateId: string) => {
    if (!user) return;
    await supabase.from("downloads").insert({ user_id: user.id, template_id: templateId });
  };

  return { trackDownload };
};
