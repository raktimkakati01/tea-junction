const links = [
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#visit" },
];

export function Footer() {
  return (
    <footer style={{ background: "var(--color-forest)" }}>
      {/* Gold top rule */}
      <div className="h-px w-full bg-tea-gold/30" />

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <a href="#home" className="font-display text-2xl font-light text-parchment">
            Tea <em className="font-medium text-tea-gold">Junction</em>
          </a>

          <nav className="flex gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-body text-sm tracking-wide text-parchment/50 transition-colors hover:text-tea-gold"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-center gap-2 md:items-end">
            <p className="font-body text-xs tracking-wide text-parchment/35">
              © 2024 Tea Junction &nbsp;·&nbsp; Guwahati, Assam
            </p>
            <a
              href="/admin/login"
              className="font-body text-xs text-parchment/25 transition-colors hover:text-tea-gold/70"
            >
              Admin Portal →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
