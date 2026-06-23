import { createFileRoute, redirect } from "@tanstack/react-router";
import { UtensilsCrossed, Images, Table2, Receipt, BarChart3, TrendingUp } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { getMenuItems, getGalleryImages, getTables, getBills, getExpenses, todayISO } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/")({
  beforeLoad: () => { if (!isAdminLoggedIn()) throw redirect({ to: "/admin/login" }); },
  component: AdminDashboard,
});

function AdminDashboard() {
  const menuItems    = getMenuItems();
  const gallery      = getGalleryImages();
  const tables       = getTables();
  const bills        = getBills();
  const expenses     = getExpenses();
  const today        = todayISO();

  const openBills    = bills.filter((b) => b.status === "open");
  const todayPaid    = bills.filter((b) => b.status === "paid" && b.paidAt?.startsWith(today));
  const todaySales   = todayPaid.reduce((s, b) => s + b.total, 0);
  const todayExp     = expenses.filter((e) => e.date.startsWith(today)).reduce((s, e) => s + e.amount, 0);
  const occupied     = tables.filter((t) => t.status === "occupied").length;

  const stats = [
    { label: "Open Bills",      value: openBills.length,   sub: "right now",           icon: Receipt,        to: "/admin/billing", color: "bg-tea-gold/10 text-tea-gold" },
    { label: "Tables Occupied", value: `${occupied}/7`,    sub: "of 7 tables",         icon: Table2,         to: "/admin/tables",  color: "bg-leaf/10 text-leaf" },
    { label: "Today's Sales",   value: `₹${todaySales}`,   sub: `${todayPaid.length} bills`, icon: TrendingUp, to: "/admin/sales", color: "bg-blue-100 text-blue-600" },
    { label: "Menu Items",      value: menuItems.length,   sub: `${menuItems.filter(i=>i.available).length} available`, icon: UtensilsCrossed, to: "/admin/menu", color: "bg-secondary text-secondary-foreground" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-3xl font-semibold text-forest">Dashboard</h1>
          <p className="mt-1 font-body text-sm text-forest/50">
            {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, value, sub, icon: Icon, to, color }) => (
            <Link
              key={label}
              to={to}
              className="group rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]"
            >
              <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                <Icon size={20} />
              </div>
              <p className="font-display text-2xl font-semibold text-forest">{value}</p>
              <p className="mt-0.5 font-body text-sm font-medium text-forest">{label}</p>
              <p className="font-body text-xs text-forest/40">{sub}</p>
            </Link>
          ))}
        </div>

        {/* Quick actions */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Today summary */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
            <h2 className="font-display text-lg font-semibold text-forest mb-4">Today at a Glance</h2>
            <div className="space-y-3">
              {[
                { label: "Sales",    value: `₹${todaySales}`,  color: "text-tea-gold" },
                { label: "Expenses", value: `₹${todayExp}`,    color: "text-destructive" },
                { label: "Profit",   value: `₹${todaySales - todayExp}`, color: todaySales - todayExp >= 0 ? "text-leaf" : "text-destructive" },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="font-body text-sm text-forest/60">{label}</span>
                  <span className={`font-display text-xl font-semibold ${color}`}>{value}</span>
                </div>
              ))}
            </div>
            <Link to="/admin/sales" className="mt-4 inline-block font-body text-xs text-tea-gold hover:underline underline-offset-4">
              Full report →
            </Link>
          </div>

          {/* Quick actions */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
            <h2 className="font-display text-lg font-semibold text-forest mb-4">Quick Actions</h2>
            <div className="space-y-1">
              {[
                { to: "/admin/billing", icon: Receipt,        label: "Create a new bill" },
                { to: "/admin/tables",  icon: Table2,         label: "View table layout" },
                { to: "/admin/sales",   icon: BarChart3,      label: "Add expense" },
                { to: "/admin/menu",    icon: UtensilsCrossed, label: "Update menu items" },
                { to: "/admin/gallery", icon: Images,         label: "Manage gallery" },
              ].map(({ to, icon: Icon, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="flex items-center gap-3 rounded-xl p-3 font-body text-sm text-forest/60 transition-colors hover:bg-secondary hover:text-forest"
                >
                  <Icon size={15} className="text-tea-gold" />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Open bills preview */}
        {openBills.length > 0 && (
          <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-forest">Open Bills</h2>
              <Link to="/admin/billing" className="font-body text-xs text-tea-gold hover:underline underline-offset-4">View all →</Link>
            </div>
            <div className="space-y-2">
              {openBills.slice(0, 4).map((bill) => (
                <div key={bill.id} className="flex items-center justify-between rounded-xl bg-secondary/50 px-4 py-3">
                  <span className="font-body text-sm text-forest">Table {bill.tableNumber} · {bill.items.length} items</span>
                  <span className="font-display text-base font-semibold text-tea-gold">₹{bill.total}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
