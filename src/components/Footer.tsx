const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30 px-6 py-12 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-md gradient-primary flex items-center justify-center">
                <span className="text-[10px] font-bold text-primary-foreground font-mono">KP</span>
              </div>
              <span className="font-heading font-bold text-primary">KP Climate</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Transforming Indian Agriculture through Climate Intelligence, Data-Driven Advisory, and Sustainable Finance.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">Solutions</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Expert Advisory</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Climate Resilience</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Farmer Data Groups</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">Technology</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Agri-Tech</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Climate Finance</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">ESG Compliance</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">Company</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground font-mono">
            © 2026 KP Climate Advisory. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground font-mono">
            Built for India's Agricultural Future
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
