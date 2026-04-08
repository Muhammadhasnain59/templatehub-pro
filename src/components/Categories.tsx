import { Megaphone, FileUser, Briefcase, Share2, Scale, GraduationCap } from "lucide-react";

const categories = [
  { icon: Megaphone, label: "Ishtahaar / اشتہار", desc: "Job ads, promotions, announcements", count: 48 },
  { icon: FileUser, label: "Job Applications", desc: "CVs, cover letters, resignation", count: 35 },
  { icon: Briefcase, label: "Business Documents", desc: "Invoices, contracts, proposals", count: 42 },
  { icon: Share2, label: "Social Media", desc: "Banners, captions, post templates", count: 30 },
  { icon: Scale, label: "Legal / Official", desc: "Affidavits, govt applications", count: 22 },
  { icon: GraduationCap, label: "Educational", desc: "Assignments, project reports", count: 28 },
];

const Categories = () => {
  return (
    <section id="categories" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Browse Categories</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Find the perfect template for your needs — from professional documents to social media content.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <div
              key={cat.label}
              className="group bg-card rounded-xl p-5 md:p-6 card-shadow hover:card-shadow-hover transition-all duration-300 cursor-pointer border border-border hover:border-primary/30 hover:-translate-y-1"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                <cat.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-sm md:text-base">{cat.label}</h3>
              <p className="text-xs text-muted-foreground mt-1">{cat.desc}</p>
              <span className="inline-block mt-3 text-xs font-medium text-primary">{cat.count} templates →</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
