import { Search } from "lucide-react";
import heroPattern from "@/assets/hero-pattern.jpg";

const Hero = () => {
  return (
    <section className="relative pt-16 overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroPattern} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-gradient opacity-90" />
      </div>

      <div className="relative container mx-auto px-4 py-24 md:py-32 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-primary-foreground animate-fade-up leading-tight">
          Ready-Made Templates<br />
          <span className="opacity-90">for Every Need</span>
        </h1>

        <p className="mt-5 text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto animate-fade-up-delay">
          Professional templates for job ads, CVs, business documents, social media — all designed for Pakistan's professionals.
        </p>

        <div className="mt-8 max-w-xl mx-auto animate-fade-up-delay-2">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search templates... e.g. CV, Invoice, اشتہار"
              className="w-full h-13 pl-12 pr-4 rounded-xl bg-background text-foreground placeholder:text-muted-foreground shadow-lg text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3 animate-fade-up-delay-2">
          {["Job Ads", "CV Templates", "Invoices", "Social Media"].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-primary-foreground/20 text-primary-foreground border border-primary-foreground/20 hover:bg-primary-foreground/30 transition-colors cursor-pointer"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
