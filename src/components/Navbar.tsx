import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#visit" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-forest/95 backdrop-blur-xl shadow-[0_4px_30px_oklch(0.135_0.045_148/0.4)] py-3"
          : "bg-transparent py-5",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a
          href="#home"
          className="font-display text-2xl font-semibold tracking-tight text-parchment"
        >
          Tea <span className="italic text-tea-gold">Junction</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm font-medium tracking-wide text-parchment/75 transition-colors hover:text-parchment"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-tea-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Admin link — desktop */}
        <a
          href="/admin/login"
          className="hidden items-center gap-1.5 rounded-full border border-parchment/20 px-4 py-1.5 font-body text-xs font-medium text-parchment/60 transition-all hover:border-tea-gold/50 hover:text-tea-gold md:flex"
        >
          <Lock size={11} />
          Admin
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-parchment md:hidden"
        >
          <div className="space-y-1.5">
            <span className={cn("block h-px w-6 bg-current transition-all", open && "translate-y-2 rotate-45")} />
            <span className={cn("block h-px w-6 bg-current transition-all", open && "opacity-0")} />
            <span className={cn("block h-px w-6 bg-current transition-all", open && "-translate-y-2 -rotate-45")} />
          </div>
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mx-6 mt-2 overflow-hidden rounded-2xl bg-forest/95 backdrop-blur-xl border border-parchment/10 md:hidden"
        >
          <div className="flex flex-col p-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-parchment/75 transition-colors hover:bg-parchment/5 hover:text-parchment"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/admin/login"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-tea-gold/70 transition-colors hover:bg-parchment/5 hover:text-tea-gold"
            >
              <Lock size={13} /> Admin Portal
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
