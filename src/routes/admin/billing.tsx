import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Plus, Minus, X, QrCode, Banknote, CheckCircle, Clock } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import {
  getBills, saveBills, getTables, saveTables, getMenuItems, getUpiId, setUpiId,
  generateId, minutesAgo,
  type Bill, type BillItem, type CafeTable,
} from "@/lib/admin-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/admin/billing")({
  beforeLoad: () => { if (!isAdminLoggedIn()) throw redirect({ to: "/admin/login" }); },
  component: AdminBilling,
});

function AdminBilling() {
  const [bills, setBills]         = useState<Bill[]>(getBills);
  const [tables, setTables]       = useState<CafeTable[]>(getTables);
  const [menuItems]               = useState(getMenuItems);
  const [upiId, setUpiIdState]    = useState(getUpiId);

  // Dialogs
  const [createOpen, setCreateOpen]       = useState(false);
  const [selectedBill, setSelectedBill]   = useState<Bill | null>(null);
  const [payMode, setPayMode]             = useState<"cash" | "upi" | null>(null);
  const [upiSettingsOpen, setUpiSettings] = useState(false);
  const [upiDraft, setUpiDraft]           = useState(getUpiId);

  // New bill form
  const [selectedTableId, setSelectedTableId] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});

  const openBills = bills.filter((b) => b.status === "open");
  const paidToday = bills.filter(
    (b) => b.status === "paid" && b.paidAt?.startsWith(new Date().toISOString().slice(0, 10))
  );
  const availableTables = tables.filter((t) => t.status === "available");

  function persist(next: Bill[], nextTables?: CafeTable[]) {
    setBills(next);
    saveBills(next);
    if (nextTables) { setTables(nextTables); saveTables(nextTables); }
  }

  function cartTotal() {
    return menuItems.reduce(
      (sum, item) => sum + item.price * (cart[item.id] ?? 0), 0
    );
  }

  function createBill() {
    if (!selectedTableId || cartTotal() === 0) return;
    const table = tables.find((t) => t.id === selectedTableId)!;
    const items: BillItem[] = menuItems
      .filter((m) => (cart[m.id] ?? 0) > 0)
      .map((m) => ({ menuItemId: m.id, name: m.name, price: m.price, qty: cart[m.id] }));

    const newBill: Bill = {
      id: generateId(),
      tableId: table.id,
      tableNumber: table.number,
      items,
      total: cartTotal(),
      status: "open",
      createdAt: new Date().toISOString(),
    };
    const updatedTables = tables.map((t) =>
      t.id === table.id ? { ...t, status: "occupied" as const } : t
    );
    persist([...bills, newBill], updatedTables);
    setCart({});
    setSelectedTableId("");
    setCreateOpen(false);
  }

  function markPaid(bill: Bill, method: "cash" | "upi") {
    const updatedTables = tables.map((t) =>
      t.id === bill.tableId ? { ...t, status: "available" as const } : t
    );
    const updatedBills = bills.map((b) =>
      b.id === bill.id
        ? { ...b, status: "paid" as const, paymentMethod: method, paidAt: new Date().toISOString() }
        : b
    );
    persist(updatedBills, updatedTables);
    setSelectedBill(null);
    setPayMode(null);
  }

  function upiQrUrl(amount: number, billId: string) {
    const data = `upi://pay?pa=${encodeURIComponent(upiId || "teajunction@upi")}&pn=Tea+Junction&am=${amount}&cu=INR&tn=Bill-${billId}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(data)}`;
  }

  function saveUpi() {
    setUpiId(upiDraft);
    setUpiIdState(upiDraft);
    setUpiSettings(false);
  }

  function adjCart(id: string, delta: number) {
    setCart((prev) => {
      const next = { ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  }

  const todayCash = paidToday.filter((b) => b.paymentMethod === "cash").reduce((s, b) => s + b.total, 0);
  const todayUpi  = paidToday.filter((b) => b.paymentMethod === "upi").reduce((s, b) => s + b.total, 0);

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-semibold text-forest">Billing</h1>
            <p className="mt-1 font-body text-sm text-forest/50">
              {openBills.length} open · ₹{todayCash + todayUpi} collected today
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setUpiSettings(true)}
              className="rounded-xl border border-border px-4 py-2.5 font-body text-sm text-forest/60 transition hover:border-tea-gold hover:text-tea-gold"
            >
              <QrCode size={14} className="mr-1.5 inline" /> UPI Settings
            </button>
            <button
              onClick={() => setCreateOpen(true)}
              className="rounded-xl bg-tea-gold px-5 py-2.5 font-body text-sm font-semibold text-forest hover:opacity-90"
            >
              + New Bill
            </button>
          </div>
        </div>

        {/* Today's summary */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Total Today",  value: `₹${todayCash + todayUpi}`, note: `${paidToday.length} bills` },
            { label: "Cash",         value: `₹${todayCash}`,  note: `${paidToday.filter(b=>b.paymentMethod==="cash").length} bills` },
            { label: "UPI / QR",     value: `₹${todayUpi}`,   note: `${paidToday.filter(b=>b.paymentMethod==="upi").length} bills` },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <p className="font-body text-xs text-forest/50">{s.label}</p>
              <p className="mt-1 font-display text-2xl font-semibold text-forest">{s.value}</p>
              <p className="font-body text-xs text-forest/40">{s.note}</p>
            </div>
          ))}
        </div>

        {/* Open bills */}
        <div>
          <p className="mb-3 font-body text-xs font-semibold uppercase tracking-widest text-forest/50">
            Open Bills ({openBills.length})
          </p>
          {openBills.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center font-body text-sm text-forest/40">
              No open bills. Click "+ New Bill" to start.
            </div>
          ) : (
            <div className="space-y-3">
              {openBills.map((bill) => (
                <div
                  key={bill.id}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 shadow-[var(--shadow-soft)]"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-lg font-semibold text-parchment"
                    style={{ background: "var(--color-forest)" }}
                  >
                    T{bill.tableNumber}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-sm font-medium text-forest">
                      Table {bill.tableNumber} &nbsp;·&nbsp; {bill.items.length} item{bill.items.length !== 1 ? "s" : ""}
                    </p>
                    <p className="font-body text-xs text-forest/40 flex items-center gap-1">
                      <Clock size={11} /> {minutesAgo(bill.createdAt)}
                    </p>
                  </div>
                  <p className="font-display text-xl font-semibold text-forest">₹{bill.total}</p>
                  <button
                    onClick={() => { setSelectedBill(bill); setPayMode(null); }}
                    className="rounded-xl bg-tea-gold/10 px-4 py-2 font-body text-sm font-semibold text-tea-gold transition hover:bg-tea-gold/20"
                  >
                    Pay
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Paid today */}
        {paidToday.length > 0 && (
          <div>
            <p className="mb-3 font-body text-xs font-semibold uppercase tracking-widest text-forest/50">
              Paid Today ({paidToday.length})
            </p>
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
              {paidToday.slice().reverse().map((bill, i) => (
                <div
                  key={bill.id}
                  className="flex items-center gap-4 px-5 py-3.5"
                  style={{ borderTop: i > 0 ? "1px solid oklch(0.88 0.02 88)" : "none" }}
                >
                  <div className="flex-1">
                    <p className="font-body text-sm text-forest">
                      Table {bill.tableNumber} &nbsp;·&nbsp; {bill.items.length} item{bill.items.length !== 1 ? "s" : ""}
                    </p>
                    <p className="font-body text-xs text-forest/40">
                      {bill.paidAt ? new Date(bill.paidAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) : ""}
                    </p>
                  </div>
                  <p className="font-display text-lg font-semibold text-forest">₹{bill.total}</p>
                  <span
                    className={`rounded-full px-3 py-1 font-body text-xs font-semibold ${
                      bill.paymentMethod === "upi"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-leaf/10 text-leaf"
                    }`}
                  >
                    {bill.paymentMethod === "upi" ? "UPI" : "Cash"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Create Bill Dialog ── */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display">New Bill</DialogTitle>
          </DialogHeader>
          <div className="space-y-5 pt-2">
            <div className="space-y-1.5">
              <Label>Select Table</Label>
              <Select value={selectedTableId} onValueChange={setSelectedTableId}>
                <SelectTrigger><SelectValue placeholder="Choose a table…" /></SelectTrigger>
                <SelectContent>
                  {availableTables.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      Table {t.number} ({t.location}, {t.seats} seats)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {availableTables.length === 0 && (
                <p className="text-xs text-destructive">All tables are occupied.</p>
              )}
            </div>

            {/* Menu items */}
            <div>
              <Label className="mb-2 block">Add Items</Label>
              <div className="max-h-64 overflow-y-auto space-y-2 rounded-xl border border-border p-3">
                {menuItems.filter((m) => m.available).map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-sm font-medium text-forest truncate">{item.name}</p>
                      <p className="font-body text-xs text-forest/50">₹{item.price}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => adjCart(item.id, -1)}
                        disabled={!cart[item.id]}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-border text-forest/60 disabled:opacity-30 hover:border-tea-gold hover:text-tea-gold"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-6 text-center font-body text-sm font-medium text-forest">
                        {cart[item.id] ?? 0}
                      </span>
                      <button
                        onClick={() => adjCart(item.id, 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-border text-forest/60 hover:border-tea-gold hover:text-tea-gold"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {cartTotal() > 0 && (
              <div className="flex items-center justify-between rounded-xl bg-secondary px-4 py-3">
                <span className="font-body text-sm font-medium text-forest">Total</span>
                <span className="font-display text-xl font-semibold text-tea-gold">₹{cartTotal()}</span>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                onClick={createBill}
                disabled={!selectedTableId || cartTotal() === 0}
                className="flex-1 bg-tea-gold text-forest hover:bg-tea-gold/90 font-semibold"
              >
                Create Bill
              </Button>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Pay Dialog ── */}
      <Dialog open={!!selectedBill} onOpenChange={(o) => { if (!o) { setSelectedBill(null); setPayMode(null); } }}>
        <DialogContent className="sm:max-w-sm">
          {selectedBill && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display">Table {selectedBill.tableNumber} — Bill</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-1">
                {/* Items */}
                <div className="rounded-xl border border-border divide-y divide-border">
                  {selectedBill.items.map((item) => (
                    <div key={item.menuItemId} className="flex justify-between px-4 py-2.5 text-sm">
                      <span className="text-forest font-medium">{item.name} × {item.qty}</span>
                      <span className="text-forest/70">₹{item.price * item.qty}</span>
                    </div>
                  ))}
                  <div className="flex justify-between px-4 py-3 font-semibold">
                    <span className="font-body text-forest">Total</span>
                    <span className="font-display text-xl text-tea-gold">₹{selectedBill.total}</span>
                  </div>
                </div>

                {/* Payment options */}
                {!payMode && (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setPayMode("cash")}
                      className="flex flex-col items-center gap-2 rounded-xl border-2 border-leaf/40 p-4 transition hover:border-leaf hover:bg-leaf/5"
                    >
                      <Banknote size={24} className="text-leaf" />
                      <span className="font-body text-sm font-semibold text-forest">Cash</span>
                    </button>
                    <button
                      onClick={() => setPayMode("upi")}
                      className="flex flex-col items-center gap-2 rounded-xl border-2 border-blue-300/60 p-4 transition hover:border-blue-400 hover:bg-blue-50"
                    >
                      <QrCode size={24} className="text-blue-500" />
                      <span className="font-body text-sm font-semibold text-forest">UPI / QR</span>
                    </button>
                  </div>
                )}

                {payMode === "cash" && (
                  <div className="space-y-3 text-center">
                    <p className="font-body text-sm text-forest/60">Collect <span className="font-semibold text-forest">₹{selectedBill.total}</span> in cash</p>
                    <Button
                      className="w-full bg-leaf text-white hover:bg-leaf/90 gap-2"
                      onClick={() => markPaid(selectedBill, "cash")}
                    >
                      <CheckCircle size={16} /> Mark as Cash Paid
                    </Button>
                    <button onClick={() => setPayMode(null)} className="font-body text-xs text-forest/40 hover:text-forest">← Back</button>
                  </div>
                )}

                {payMode === "upi" && (
                  <div className="space-y-3 text-center">
                    {upiId ? (
                      <>
                        <p className="font-body text-xs text-forest/50">Customer scans to pay ₹{selectedBill.total}</p>
                        <div className="flex justify-center">
                          <img
                            src={upiQrUrl(selectedBill.total, selectedBill.id)}
                            alt="UPI QR Code"
                            className="h-52 w-52 rounded-xl border border-border"
                          />
                        </div>
                        <p className="font-body text-xs text-forest/40">UPI: {upiId}</p>
                        <Button
                          className="w-full bg-blue-600 text-white hover:bg-blue-700 gap-2"
                          onClick={() => markPaid(selectedBill, "upi")}
                        >
                          <CheckCircle size={16} /> Confirm Payment Received
                        </Button>
                      </>
                    ) : (
                      <div className="rounded-xl bg-secondary p-4">
                        <p className="font-body text-sm text-forest/70">Set your UPI ID first to generate QR codes.</p>
                        <button
                          onClick={() => { setSelectedBill(null); setUpiSettings(true); }}
                          className="mt-2 font-body text-sm font-semibold text-tea-gold hover:underline"
                        >
                          Set UPI ID →
                        </button>
                      </div>
                    )}
                    <button onClick={() => setPayMode(null)} className="font-body text-xs text-forest/40 hover:text-forest">← Back</button>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* ── UPI Settings Dialog ── */}
      <Dialog open={upiSettingsOpen} onOpenChange={setUpiSettings}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display">UPI Settings</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label>Your UPI ID</Label>
              <Input
                value={upiDraft}
                onChange={(e) => setUpiDraft(e.target.value)}
                placeholder="yourname@upi or 9876543210@upi"
                autoFocus
              />
              <p className="font-body text-xs text-forest/50">
                This is pre-filled in every QR code. Customers scan to pay you directly via Google Pay / PhonePe.
              </p>
            </div>
            <div className="flex gap-3">
              <Button onClick={saveUpi} className="flex-1 bg-tea-gold text-forest font-semibold hover:bg-tea-gold/90">Save</Button>
              <Button variant="outline" onClick={() => setUpiSettings(false)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
