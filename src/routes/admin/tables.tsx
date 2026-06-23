import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Users, Armchair, MapPin } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import {
  getTables, saveTables, getOpenBills, getBills,
  type CafeTable,
} from "@/lib/admin-data";

export const Route = createFileRoute("/admin/tables")({
  beforeLoad: () => { if (!isAdminLoggedIn()) throw redirect({ to: "/admin/login" }); },
  component: AdminTables,
});

function AdminTables() {
  const navigate = useNavigate();
  const [tables, setTables] = useState<CafeTable[]>(getTables);
  const openBills = getOpenBills();
  const allBills = getBills();

  const billForTable = (tableId: string) =>
    openBills.find((b) => b.tableId === tableId);

  const inside  = tables.filter((t) => t.location === "inside");
  const outside = tables.filter((t) => t.location === "outside");

  const occupied = tables.filter((t) => t.status === "occupied").length;
  const totalSeats = tables.reduce((s, t) => s + t.seats, 0);
  const occupiedSeats = tables
    .filter((t) => t.status === "occupied")
    .reduce((s, t) => s + t.seats, 0);

  function handleTableClick(table: CafeTable) {
    if (table.status === "occupied") {
      navigate({ to: "/admin/billing" });
    } else {
      navigate({ to: "/admin/billing" });
    }
  }

  function statusColor(t: CafeTable) {
    return t.status === "occupied"
      ? "border-tea-gold bg-tea-gold/10"
      : "border-leaf/40 bg-leaf/5 hover:border-leaf/70";
  }

  function TableCard({ t }: { t: CafeTable }) {
    const bill = billForTable(t.id);
    const todayBills = allBills.filter(
      (b) => b.tableId === t.id && b.paidAt?.startsWith(new Date().toISOString().slice(0, 10))
    );
    return (
      <button
        onClick={() => handleTableClick(t)}
        className={`group relative w-full rounded-2xl border-2 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] ${statusColor(t)}`}
      >
        {/* Status dot */}
        <span
          className={`absolute right-4 top-4 h-2.5 w-2.5 rounded-full ${
            t.status === "occupied" ? "bg-tea-gold animate-pulse" : "bg-leaf/60"
          }`}
        />

        <p className="font-display text-3xl font-light text-forest">T{t.number}</p>
        <div className="mt-2 flex items-center gap-1.5 text-xs text-forest/50">
          <Armchair size={12} /> {t.seats} seats
        </div>

        {bill ? (
          <div className="mt-3 rounded-lg bg-tea-gold/10 px-3 py-2">
            <p className="font-body text-xs font-semibold text-tea-gold">OPEN BILL</p>
            <p className="font-display text-lg font-semibold text-forest">₹{bill.total}</p>
            <p className="font-body text-xs text-forest/50">{bill.items.length} item{bill.items.length !== 1 ? "s" : ""}</p>
          </div>
        ) : (
          <div className="mt-3">
            <p className="font-body text-xs text-forest/40">
              {todayBills.length > 0 ? `${todayBills.length} bill${todayBills.length > 1 ? "s" : ""} today` : "Available"}
            </p>
          </div>
        )}
      </button>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold text-forest">Tables</h1>
            <p className="mt-1 font-body text-sm text-forest/50">
              {tables.length} tables · {totalSeats} seats · {occupied} occupied
            </p>
          </div>
          <button
            onClick={() => navigate({ to: "/admin/billing" })}
            className="rounded-xl bg-tea-gold px-5 py-2.5 font-body text-sm font-semibold text-forest transition-opacity hover:opacity-90"
          >
            + New Bill
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Total Tables", value: tables.length, icon: "🪑" },
            { label: "Occupied",     value: `${occupied}/${tables.length}`, icon: "🟡" },
            { label: "Seats in Use", value: `${occupiedSeats}/${totalSeats}`, icon: "👥" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <p className="text-xl">{s.icon}</p>
              <p className="mt-2 font-display text-2xl font-semibold text-forest">{s.value}</p>
              <p className="font-body text-xs text-forest/50">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Inside */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <MapPin size={14} className="text-tea-gold" />
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-forest/60">
              Inside — {inside.length} Tables · {inside.reduce((s, t) => s + t.seats, 0)} Seats
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {inside.map((t) => <TableCard key={t.id} t={t} />)}
          </div>
        </div>

        {/* Outside */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <MapPin size={14} className="text-leaf" />
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-forest/60">
              Outside — {outside.length} Tables · {outside.reduce((s, t) => s + t.seats, 0)} Seats
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {outside.map((t) => <TableCard key={t.id} t={t} />)}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 font-body text-xs text-forest/50">
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-leaf/60" /> Available</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-tea-gold" /> Occupied</span>
          <span className="flex items-center gap-1.5">Click any table to manage billing</span>
        </div>
      </div>
    </AdminLayout>
  );
}
