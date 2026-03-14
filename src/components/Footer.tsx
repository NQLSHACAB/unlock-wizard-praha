export const Footer = () => (
  <footer className="border-t border-border py-12 px-6">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <span className="font-display font-bold text-sm">
        FRP<span className="text-primary"> CZ</span>
      </span>
      <p className="text-muted-foreground text-xs">
        © {new Date().getFullYear()} FRP CZ Praha. Všechna práva vyhrazena.
      </p>
    </div>
  </footer>
);
