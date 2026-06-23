import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { getMenuItems, saveMenuItems, generateId, type MenuItem } from "@/lib/admin-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/admin/menu")({
  beforeLoad: () => {
    if (!isAdminLoggedIn()) {
      throw redirect({ to: "/admin/login" });
    }
  },
  component: AdminMenu,
});

const CATEGORIES = ["Beverages", "Snacks", "Meals", "Desserts", "Specials"];

const EMPTY_FORM: Omit<MenuItem, "id"> = {
  name: "",
  category: "Beverages",
  price: 0,
  description: "",
  available: true,
};

function AdminMenu() {
  const [items, setItems] = useState<MenuItem[]>(getMenuItems);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [form, setForm] = useState<Omit<MenuItem, "id">>(EMPTY_FORM);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  function persist(next: MenuItem[]) {
    setItems(next);
    saveMenuItems(next);
  }

  function openAdd() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setOpen(true);
  }

  function openEdit(item: MenuItem) {
    setEditing(item);
    setForm({ name: item.name, category: item.category, price: item.price, description: item.description, available: item.available });
    setOpen(true);
  }

  function handleSave() {
    if (!form.name.trim()) return;
    if (editing) {
      persist(items.map((i) => (i.id === editing.id ? { ...i, ...form } : i)));
    } else {
      persist([...items, { id: generateId(), ...form }]);
    }
    setOpen(false);
  }

  function handleDelete(id: string) {
    persist(items.filter((i) => i.id !== id));
    setDeleteId(null);
  }

  function toggleAvailable(id: string) {
    persist(items.map((i) => (i.id === id ? { ...i, available: !i.available } : i)));
  }

  const grouped = CATEGORIES.reduce<Record<string, MenuItem[]>>((acc, cat) => {
    const filtered = items.filter((i) => i.category === cat);
    if (filtered.length) acc[cat] = filtered;
    return acc;
  }, {});

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold text-foreground">Menu Items</h1>
            <p className="mt-1 text-sm text-muted-foreground">{items.length} items across {Object.keys(grouped).length} categories</p>
          </div>
          <Button onClick={openAdd} className="gap-2">
            <Plus size={16} /> Add Item
          </Button>
        </div>

        {Object.entries(grouped).map(([category, catItems]) => (
          <div key={category} className="rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] overflow-hidden">
            <div className="border-b border-border bg-secondary/40 px-6 py-3">
              <p className="text-sm font-semibold text-foreground">{category}</p>
            </div>
            <div className="divide-y divide-border">
              {catItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 px-6 py-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{item.name}</p>
                    {item.description && (
                      <p className="text-xs text-muted-foreground mt-0.5 truncate">{item.description}</p>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-foreground shrink-0">₹{item.price}</p>
                  <div className="flex items-center gap-1 shrink-0">
                    <Switch
                      checked={item.available}
                      onCheckedChange={() => toggleAvailable(item.id)}
                      className="scale-90"
                    />
                    <span className="text-xs text-muted-foreground w-20 hidden sm:block">
                      {item.available ? "Available" : "Unavailable"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => openEdit(item)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => setDeleteId(item.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No menu items yet. Click "Add Item" to get started.
          </div>
        )}
      </div>

      {/* Add / Edit Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">{editing ? "Edit Item" : "Add Menu Item"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label>Item Name</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Assam Masala Chai"
                autoFocus
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Price (₹)</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.price || ""}
                  onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))}
                  placeholder="30"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Description (optional)</Label>
              <Input
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Short description of the item"
              />
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={form.available}
                onCheckedChange={(v) => setForm((f) => ({ ...f, available: v }))}
              />
              <Label className="cursor-pointer">Available on menu</Label>
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSave} disabled={!form.name.trim()} className="flex-1 gap-2">
                <Check size={16} /> {editing ? "Save Changes" : "Add Item"}
              </Button>
              <Button variant="outline" onClick={() => setOpen(false)} className="gap-2">
                <X size={16} /> Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm Dialog */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display">Delete Item?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">This action cannot be undone.</p>
          <div className="flex gap-3 pt-2">
            <Button variant="destructive" onClick={() => deleteId && handleDelete(deleteId)} className="flex-1">
              Delete
            </Button>
            <Button variant="outline" onClick={() => setDeleteId(null)} className="flex-1">
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
