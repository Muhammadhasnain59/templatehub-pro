import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Free",
    price: "0",
    period: "",
    desc: "Get started with basic templates",
    features: ["50+ free templates", "Basic customization", "PDF download", "Email support"],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "499",
    period: "/mo",
    desc: "Unlock all templates & features",
    features: ["200+ premium templates", "Full customization", "All formats (PDF, DOCX)", "Priority support", "JazzCash & EasyPaisa"],
    cta: "Start Pro Plan",
    highlighted: true,
  },
  {
    name: "Pay Per Download",
    price: "99",
    period: "/template",
    desc: "Buy only what you need",
    features: ["Any premium template", "Full customization", "All formats", "One-time payment"],
    cta: "Browse Templates",
    highlighted: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Simple Pricing</h2>
          <p className="mt-3 text-muted-foreground">Pay with JazzCash, EasyPaisa, or card. All prices in PKR.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl p-6 border transition-all ${
                plan.highlighted
                  ? "bg-card border-primary shadow-lg scale-[1.02] ring-2 ring-primary/20"
                  : "bg-card border-border card-shadow"
              }`}
            >
              {plan.highlighted && (
                <span className="inline-block mb-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider premium-gradient text-primary-foreground">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{plan.desc}</p>
              <div className="mt-4 mb-5">
                <span className="text-3xl font-extrabold text-foreground">Rs. {plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <Button className="w-full" variant={plan.highlighted ? "default" : "outline"}>
                {plan.cta}
              </Button>
              <ul className="mt-5 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
