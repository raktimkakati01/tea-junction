import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Trash2, X, Check, ImageOff } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { getGalleryImages, saveGalleryImages, generateId, type GalleryImage } from "@/lib/admin-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/gallery")({
  beforeLoad: () => {
    if (!isAdminLoggedIn()) {
      throw redirect({ to: "/admin/login" });
    }
  },
  component: AdminGallery,
});

function AdminGallery() {
  const [images, setImages] = useState<GalleryImage[]>(getGalleryImages);
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({ url: "", alt: "" });
  const [imgErrors, setImgErrors] = useState<Set<string>>(new Set());

  function persist(next: GalleryImage[]) {
    setImages(next);
    saveGalleryImages(next);
  }

  function handleAdd() {
    if (!form.url.trim()) return;
    persist([...images, { id: generateId(), url: form.url.trim(), alt: form.alt.trim() || "Gallery image" }]);
    setForm({ url: "", alt: "" });
    setOpen(false);
  }

  function handleDelete(id: string) {
    persist(images.filter((i) => i.id !== id));
    setDeleteId(null);
  }

  function handleImgError(id: string) {
    setImgErrors((prev) => new Set(prev).add(id));
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold text-foreground">Gallery</h1>
            <p className="mt-1 text-sm text-muted-foreground">{images.length} photos</p>
          </div>
          <Button onClick={() => setOpen(true)} className="gap-2">
            <Plus size={16} /> Add Photo
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img) => (
            <div
              key={img.id}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]"
            >
              {imgErrors.has(img.id) ? (
                <div className="flex h-48 items-center justify-center bg-secondary text-muted-foreground">
                  <div className="text-center">
                    <ImageOff size={32} className="mx-auto mb-2 opacity-40" />
                    <p className="text-xs">Image unavailable</p>
                  </div>
                </div>
              ) : (
                <img
                  src={img.url}
                  alt={img.alt}
                  onError={() => handleImgError(img.id)}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div className="p-3">
                <p className="text-sm font-medium text-foreground truncate">{img.alt}</p>
                <p className="mt-0.5 text-xs text-muted-foreground truncate">{img.url}</p>
              </div>
              <button
                onClick={() => setDeleteId(img.id)}
                className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-background/80 text-muted-foreground opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        {images.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No gallery images yet. Click "Add Photo" to get started.
          </div>
        )}
      </div>

      {/* Add Photo Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Add Gallery Photo</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label>Image URL</Label>
              <Input
                value={form.url}
                onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
                placeholder="https://example.com/image.jpg"
                autoFocus
              />
            </div>
            <div className="space-y-1.5">
              <Label>Caption / Alt Text</Label>
              <Input
                value={form.alt}
                onChange={(e) => setForm((f) => ({ ...f, alt: e.target.value }))}
                placeholder="e.g. Fresh brewed masala chai"
              />
            </div>

            {form.url && (
              <div className="overflow-hidden rounded-xl border border-border">
                <img
                  src={form.url}
                  alt="preview"
                  className="h-36 w-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <Button onClick={handleAdd} disabled={!form.url.trim()} className="flex-1 gap-2">
                <Check size={16} /> Add Photo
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
            <DialogTitle className="font-display">Remove Photo?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">This will remove the photo from the gallery.</p>
          <div className="flex gap-3 pt-2">
            <Button variant="destructive" onClick={() => deleteId && handleDelete(deleteId)} className="flex-1">
              Remove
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
