import { Link, useRouter } from "@tanstack/react-router";
import {
  LayoutDashboard, UtensilsCrossed, Images, LogOut,
  Menu, X, ExternalLink, Table2, Receipt, BarChart3,
} from "lucide-react";
import { useState } from "react";
import { adminLogout } from "@/lib/admin-auth";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/admin/",        label: "Dashboard",  icon: LayoutDashboard },
  { to: "/admin/tables",  label: "Tables",     icon: Table2 },
  { to: "/admin/billing", label: "Billing",    icon: Receipt },
  { to: "/admin/sales",   label: "Sales",      icon: BarChart3 },
  { to: "/admin/menu",    label: "Menu Items", icon: UtensilsCrossed },
  { to: "/admin/gallery", label: "Gallery",    icon: Images },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleLogout() {
    adminLogout();
    router.navigate({ to: "/admin/login" });
  }

  return (
    <div className="flex min-h-screen bg-parchment">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-forest/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 flex w-64 flex-col transition-transform duration-300 lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
        style={{ background: "var(--color-forest)" }}
      >
        <div className="flex items-center justify-between px-6 py-6" style={{ borderBottom: "1px solid oklch(0.22 0.055 148)" }}>
          <div>
            <p className="font-display text-xl font-light text-parchment">
              Tea <em className="font-medium text-tea-gold">Junction</em>
            </p>
            <p className="mt-0.5 font-body text-xs tracking-widest text-sage/60 uppercase">Admin Portal</p>
          </div>
          <button className="lg:hidden text-sage/60 hover:text-parchment" onClick={() => setSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <nav className="flex flex-col gap-0.5 p-4 flex-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              activeOptions={{ exact: to === "/admin/" }}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 font-body text-sm font-medium transition-all",
                "text-sage/70 hover:bg-parchment/5 hover:text-parchment",
                "[&.active]:bg-tea-gold/15 [&.active]:text-tea-gold",
              )}
            >
              <Icon size={17} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="p-4" style={{ borderTop: "1px solid oklch(0.22 0.055 148)" }}>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 font-body text-sm font-medium text-sage/60 transition-all hover:bg-red-900/20 hover:text-red-400"
          >
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col min-w-0">
        <header
          className="sticky top-0 z-10 flex items-center gap-4 px-6 py-4"
          style={{
            background: "oklch(0.975 0.014 88 / 0.92)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid oklch(0.88 0.02 88)",
          }}
        >
          <button className="lg:hidden text-forest/50 hover:text-forest" onClick={() => setSidebarOpen(true)}>
            <Menu size={20} />
          </button>
          <p className="font-body text-sm text-forest/50">
            Signed in as <span className="font-medium text-forest">Admin</span>
          </p>
          <div className="ml-auto">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 font-body text-xs text-tea-gold hover:underline underline-offset-4"
            >
              View site <ExternalLink size={11} />
            </a>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
