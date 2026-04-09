import { useState } from "react";
import { Download, Eye, Lock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTemplates } from "@/hooks/useTemplates";
import type { Template } from "@/hooks/useTemplates";
import TemplatePreviewModal from "@/components/TemplatePreviewModal";
import { Skeleton } from "@/components/ui/skeleton";

const filterOptions = ["All", "Job Applications", "Business Documents", "Ishtahaar", "Social Media", "Legal / Official", "Educational"];

const TemplateGrid = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  const { data: templates = [], isLoading } = useTemplates(activeFilter);

  return (
    <>
      <section id="templates" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Popular Templates</h2>
            <p className="mt-3 text-muted-foreground">Handpicked templates trusted by thousands of users across Pakistan.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {filterOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setActiveFilter(opt)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  activeFilter === opt
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-card rounded-xl overflow-hidden border border-border">
                  <Skeleton className="h-40 w-full" />
                  <div className="p-4 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
              {templates.map((t) => (
                <div
                  key={t.id}
                  className="group bg-card rounded-xl overflow-hidden border border-border card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                  onClick={() => setSelectedTemplate(t)}
                >
                  <div className={`relative h-40 bg-gradient-to-br ${t.color} flex items-center justify-center`}>
                    <div className="w-20 h-28 bg-background/80 rounded-md shadow-sm border border-border/50" />
                    {t.premium && (
                      <Badge className="absolute top-3 right-3 premium-gradient text-primary-foreground border-0 text-[10px] font-semibold gap-1">
                        <Lock className="w-3 h-3" /> Premium
                      </Badge>
                    )}
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <Button size="sm" variant="secondary" className="shadow-lg gap-1.5">
                        <Eye className="w-4 h-4" /> Preview
                      </Button>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-foreground text-sm leading-tight">{t.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{t.category}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-secondary text-secondary" />
                        <span className="text-xs font-medium text-foreground">{t.rating}</span>
                        <span className="text-xs text-muted-foreground">• {t.downloads.toLocaleString()}</span>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTemplate(t);
                        }}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Button variant="outline" size="lg">View All Templates →</Button>
          </div>
        </div>
      </section>

      <TemplatePreviewModal
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
      />
    </>
  );
};

export default TemplateGrid;
