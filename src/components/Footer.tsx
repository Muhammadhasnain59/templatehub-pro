import { FileText } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground/70 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg hero-gradient flex items-center justify-center">
                <FileText className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-primary-foreground">TemplateHub PK</span>
            </div>
            <p className="text-sm">Professional templates for Pakistan's growing digital workforce.</p>
          </div>

          <div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-3">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Job Ads</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">CVs & Letters</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Business Docs</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Social Media</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-3">Payment Methods</h4>
            <ul className="space-y-2 text-sm">
              <li>JazzCash</li>
              <li>EasyPaisa</li>
              <li>Debit / Credit Card</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-xs">
          © {new Date().getFullYear()} TemplateHub PK. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
