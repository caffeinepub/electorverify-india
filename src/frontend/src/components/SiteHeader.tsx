interface SiteHeaderProps {
  onShowResults: () => void;
}

export function SiteHeader({ onShowResults }: SiteHeaderProps) {
  return (
    <header className="bg-white border-b border-border shadow-xs sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-hidden="true">
            ☸
          </span>
          <div>
            <div className="font-bold text-navy text-lg leading-tight">
              ElectorVerify India
            </div>
            <div className="text-xs text-muted-foreground">
              Election Commission of India
            </div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {["Home", "About", "How it Works", "Help"].map((label) => (
            <button
              key={label}
              type="button"
              className="text-foreground hover:text-navy transition-colors bg-transparent border-none cursor-pointer"
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={onShowResults}
            className="px-4 py-1.5 rounded-md border border-navy text-navy text-sm font-semibold hover:bg-navy hover:text-white transition-colors"
            data-ocid="nav.admin_login.button"
          >
            Admin Login
          </button>
        </nav>
      </div>
    </header>
  );
}
