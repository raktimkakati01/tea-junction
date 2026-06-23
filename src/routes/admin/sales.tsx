import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, X, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import {
  getBills, getExpenses, saveExpenses, generateId, todayISO,
  type Expense,
} from "@/lib/admin-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/admin/sales")({
  beforeLoad: () => { if (!isAdminLoggedIn()) throw redirect({ to: "/admin/login" }); },
  component: AdminSales,
});

type Tab = "today" | "monthly";

const EXPENSE_CATEGORIES = ["supplies", "utilities", "salary", "maintenance", "other"] as const;

function AdminSales() {
  const [tab, setTab]         = useState<Tab>("today");
  const [expenses, setExp]    = useState<Expense[]>(getExpenses);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm]       = useState({ description: "", amount: "", category: "supplies" as Expense["category"] });

  const bills = getBills().filter((b) => b.status === "paid");
  const today = todayISO();
  const now   = new Date();

  // ── Today ──────────────────────────────────────────────────────────────────
  const todayBills    = bills.filter((b) => b.paidAt?.startsWith(today));
  const todaySales    = todayBills.reduce((s, b) => s + b.total, 0);
  const todayCash     = todayBills.filter((b) => b.paymentMethod === "cash").reduce((s, b) => s + b.total, 0);
  const todayUpi      = todayBills.filter((b) => b.paymentMethod === "upi").reduce((s, b) => s + b.total, 0);
  const todayExpenses = expenses.filter((e) => e.date.startsWith(today));
  const todayExpTotal = todayExpenses.reduce((s, e) => s + e.amount, 0);
  const todayProfit   = todaySales - todayExpTotal;

  // Hourly breakdown for today's chart
  const hourlyData = Array.from({ length: 16 }, (_, i) => {
    const hour = i + 7; // 7 AM to 10 PM
    const label = hour < 12 ? `${hour}am` : hour === 12 ? "12pm" : `${hour - 12}pm`;
    const sales = todayBills
      .filter((b) => b.paidAt && new Date(b.paidAt).getHours() === hour)
      .reduce((s, b) => s + b.total, 0);
    return { label, sales };
  });

  // ── Monthly ────────────────────────────────────────────────────────────────
  const year  = now.getFullYear();
  const month = now.getMonth();
  const monthPrefix = `${year}-${String(month + 1).padStart(2, "0")}`;

  const monthBills    = bills.filter((b) => b.paidAt?.startsWith(monthPrefix));
  const monthSales    = monthBills.reduce((s, b) => s + b.total, 0);
  const monthCash     = monthBills.filter((b) => b.paymentMethod === "cash").reduce((s, b) => s + b.total, 0);
  const monthUpi      = monthBills.filter((b) => b.paymentMethod === "upi").reduce((s, b) => s + b.total, 0);
  const monthExpenses = expenses.filter((e) => e.date.startsWith(monthPrefix));
  const monthExpTotal = monthExpenses.reduce((s, e) => s + e.amount, 0);
  const monthProfit   = monthSales - monthExpTotal;

  // Daily breakdown for monthly chart
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const dailyData = Array.from({ length: daysInMonth }, (_, i) => {
    const day   = String(i + 1).padStart(2, "0");
    const prefix = `${monthPrefix}-${day}`;
    const sales  = bills.filter((b) => b.paidAt?.startsWith(prefix)).reduce((s, b) => s + b.total, 0);
    return { label: String(i + 1), sales };
  });

  // ── Expense helpers ────────────────────────────────────────────────────────
  function addExpense() {
    if (!form.description || !form.amount) return;
    const next = [
      ...expenses,
      { id: generateId(), description: form.description, amount: Number(form.amount), category: form.category, date: new Date().toISOString() },
    ];
    setExp(next); saveExpenses(next);
    setForm({ description: "", amount: "", category: "supplies" });
    setAddOpen(false);
  }
  function deleteExpense(id: string) {
    const next = expenses.filter((e) => e.id !== id);
    setExp(next); saveExpenses(next);
  }

  const isToday = tab === "today";
  const sales        = isToday ? todaySales    : monthSales;
  const cashTotal    = isToday ? todayCash     : monthCash;
  const upiTotal     = isToday ? todayUpi      : monthUpi;
  const expTotal     = isToday ? todayExpTotal : monthExpTotal;
  const profit       = isToday ? todayProfit   : monthProfit;
  const billCount    = isToday ? todayBills.length : monthBills.length;
  const chartData    = isToday ? hourlyData : dailyData;
  const shownExpenses = isToday ? todayExpenses : monthExpenses;

  const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold text-forest">Sales & Expenses</h1>
            <p className="mt-1 font-body text-sm text-forest/50">
              {isToday ? new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }) : `${MONTH_NAMES[month]} ${year}`}
            </p>
          </div>
          {/* Tab switcher */}
          <div className="flex rounded-xl border border-border bg-card p-1">
            {(["today", "monthly"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-lg px-4 py-1.5 font-body text-sm font-medium capitalize transition ${
                  tab === t ? "bg-forest text-parchment" : "text-forest/60 hover:text-forest"
                }`}
              >
                {t === "today" ? "Today" : "Monthly"}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Sales",  value: `₹${sales}`,   icon: TrendingUp,   color: "text-tea-gold",   bg: "bg-tea-gold/10"  },
            { label: "Cash",         value: `₹${cashTotal}`, icon: Wallet,      color: "text-leaf",       bg: "bg-leaf/10"      },
            { label: "UPI / QR",     value: `₹${upiTotal}`,  icon: TrendingUp,  color: "text-blue-600",   bg: "bg-blue-50"      },
            { label: "Net Profit",   value: `₹${profit}`,    icon: profit >= 0 ? TrendingUp : TrendingDown, color: profit >= 0 ? "text-leaf" : "text-destructive", bg: profit >= 0 ? "bg-leaf/10" : "bg-destructive/10" },
          ].map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl ${bg}`}>
                <Icon size={18} className={color} />
              </div>
              <p className="font-display text-2xl font-semibold text-forest">{value}</p>
              <p className="font-body text-xs text-forest/50">{label} · {billCount} bills</p>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
          <p className="mb-5 font-body text-sm font-semibold text-forest">
            {isToday ? "Hourly Sales (7am – 10pm)" : `Daily Sales — ${MONTH_NAMES[month]} ${year}`}
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} barSize={isToday ? 14 : 10}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.02 88)" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "oklch(0.47 0.04 120)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "oklch(0.47 0.04 120)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}`} />
              <Tooltip
                formatter={(v: number) => [`₹${v}`, "Sales"]}
                contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.88 0.02 88)", fontFamily: "DM Sans" }}
              />
              <Bar dataKey="sales" fill="oklch(0.65 0.135 70)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Payment split */}
        {sales > 0 && (
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
            <p className="mb-4 font-body text-sm font-semibold text-forest">Payment Split</p>
            <div className="space-y-3">
              {[
                { label: "Cash",    amount: cashTotal, color: "bg-leaf" },
                { label: "UPI/QR",  amount: upiTotal,  color: "bg-blue-500" },
              ].map(({ label, amount, color }) => (
                <div key={label}>
                  <div className="mb-1 flex justify-between font-body text-xs text-forest/60">
                    <span>{label}</span>
                    <span>₹{amount} ({sales > 0 ? Math.round((amount / sales) * 100) : 0}%)</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className={`h-full rounded-full ${color} transition-all duration-700`}
                      style={{ width: `${sales > 0 ? (amount / sales) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Expenses */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-forest/50">
              Expenses ({shownExpenses.length}) — ₹{expTotal}
            </p>
            <button
              onClick={() => setAddOpen(true)}
              className="flex items-center gap-1.5 rounded-lg bg-tea-gold/10 px-3 py-1.5 font-body text-xs font-semibold text-tea-gold transition hover:bg-tea-gold/20"
            >
              <Plus size={12} /> Add Expense
            </button>
          </div>

          {shownExpenses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-8 text-center font-body text-sm text-forest/40">
              No expenses recorded {isToday ? "today" : "this month"}.
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
              {shownExpenses.slice().reverse().map((exp, i) => (
                <div
                  key={exp.id}
                  className="flex items-center gap-4 px-5 py-3.5"
                  style={{ borderTop: i > 0 ? "1px solid oklch(0.88 0.02 88)" : "none" }}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-sm font-medium text-forest truncate">{exp.description}</p>
                    <p className="font-body text-xs capitalize text-forest/40">{exp.category}</p>
                  </div>
                  <p className="font-display text-base font-semibold text-destructive shrink-0">−₹{exp.amount}</p>
                  <button
                    onClick={() => deleteExpense(exp.id)}
                    className="text-forest/30 hover:text-destructive transition shrink-0"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-border bg-secondary/40 px-5 py-3">
                <span className="font-body text-sm font-medium text-forest">Total Expenses</span>
                <span className="font-display text-lg font-semibold text-destructive">−₹{expTotal}</span>
              </div>
            </div>
          )}
        </div>

        {/* Profit summary */}
        <div
          className="rounded-2xl p-6"
          style={{ background: profit >= 0 ? "oklch(0.44 0.09 145 / 0.08)" : "oklch(0.577 0.245 27.325 / 0.08)", border: `1px solid ${profit >= 0 ? "oklch(0.44 0.09 145 / 0.3)" : "oklch(0.577 0.245 27.325 / 0.3)"}` }}
        >
          <p className="font-body text-sm text-forest/60">
            {isToday ? "Today's" : `${MONTH_NAMES[month]}`} Net Profit
          </p>
          <p className={`font-display text-4xl font-semibold mt-1 ${profit >= 0 ? "text-leaf" : "text-destructive"}`}>
            {profit >= 0 ? "+" : ""}₹{profit}
          </p>
          <p className="font-body text-xs text-forest/40 mt-1">
            ₹{sales} sales − ₹{expTotal} expenses
          </p>
        </div>
      </div>

      {/* Add Expense Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display">Add Expense</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Input
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="e.g. Tea leaves"
                autoFocus
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Amount (₹)</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.amount}
                  onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                  placeholder="500"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v as Expense["category"] }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {EXPENSE_CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={addExpense}
                disabled={!form.description || !form.amount}
                className="flex-1 bg-tea-gold text-forest font-semibold hover:bg-tea-gold/90"
              >
                Add
              </Button>
              <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
