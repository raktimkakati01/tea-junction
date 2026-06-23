// ─── Menu ─────────────────────────────────────────────────────────────────────
export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  available: boolean;
}

// ─── Gallery ──────────────────────────────────────────────────────────────────
export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
}

// ─── Tables ───────────────────────────────────────────────────────────────────
export interface CafeTable {
  id: string;
  number: number;
  seats: number;
  location: "inside" | "outside";
  status: "available" | "occupied";
}

// ─── Bills ────────────────────────────────────────────────────────────────────
export interface BillItem {
  menuItemId: string;
  name: string;
  price: number;
  qty: number;
}

export interface Bill {
  id: string;
  tableId: string;
  tableNumber: number;
  items: BillItem[];
  total: number;
  status: "open" | "paid";
  paymentMethod?: "cash" | "upi";
  createdAt: string;   // ISO
  paidAt?: string;     // ISO
}

// ─── Expenses ─────────────────────────────────────────────────────────────────
export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: "supplies" | "utilities" | "salary" | "maintenance" | "other";
  date: string; // ISO
}

// ─── Storage keys ─────────────────────────────────────────────────────────────
const MENU_KEY    = "tj_menu_items";
const GALLERY_KEY = "tj_gallery_images";
const TABLES_KEY  = "tj_tables";
const BILLS_KEY   = "tj_bills";
const EXPENSE_KEY = "tj_expenses";
export const UPI_KEY = "tj_upi_id";

// ─── Defaults ─────────────────────────────────────────────────────────────────
const DEFAULT_MENU: MenuItem[] = [
  { id: "1", name: "Assam Masala Chai",  category: "Beverages", price: 30, description: "Classic Assam tea brewed with aromatic spices",      available: true },
  { id: "2", name: "Kulhad Chai",         category: "Beverages", price: 25, description: "Traditional chai served in an earthen kulhad",       available: true },
  { id: "3", name: "Cold Brew Tea",       category: "Beverages", price: 60, description: "Slow-steeped cold brew with a smooth finish",        available: true },
  { id: "4", name: "Green Tea",           category: "Beverages", price: 40, description: "Light and refreshing organic green tea",              available: true },
  { id: "5", name: "Samosa (2 pcs)",      category: "Snacks",    price: 20, description: "Crispy golden samosas with mint chutney",            available: true },
  { id: "6", name: "Veg Sandwich",        category: "Snacks",    price: 50, description: "Fresh veggies in toasted bread with chutney",        available: true },
  { id: "7", name: "Bread Pakora",        category: "Snacks",    price: 30, description: "Deep-fried bread stuffed with spiced potato",        available: true },
];

const DEFAULT_GALLERY: GalleryImage[] = [
  { id: "1", url: "https://itin-dev.wanderlogstatic.com/freeImage/QeFGVjGcQVymy7jhVtOLnYdJQcRmxWs1", alt: "Tea Junction interior" },
  { id: "2", url: "https://itin-dev.wanderlogstatic.com/freeImage/KZYHS0VLYinZETu12CIu1uoFmWbnYBbz", alt: "Fresh brewed tea" },
  { id: "3", url: "https://images.unsplash.com/photo-1646294567230-b56cb0cd1f5b?w=800&q=80",          alt: "Kulhad chai" },
  { id: "4", url: "https://images.unsplash.com/photo-1636920272028-c27f1ae474c3?w=800&q=80",          alt: "Masala chai with spices" },
  { id: "5", url: "https://itin-dev.wanderlogstatic.com/freeImage/C1pdVlw2sA6pwiPiuMJZZxsSoN80TvhY", alt: "Meals and Memories are made here" },
  { id: "6", url: "https://images.unsplash.com/photo-1625033405953-f20401c7d848?w=800&q=80",          alt: "Clay cup masala chai" },
];

// 7 tables: 4 inside (12 seats) + 3 outside (8 seats) = 20 seats
const DEFAULT_TABLES: CafeTable[] = [
  { id: "t1", number: 1, seats: 4, location: "inside",  status: "available" },
  { id: "t2", number: 2, seats: 4, location: "inside",  status: "available" },
  { id: "t3", number: 3, seats: 2, location: "inside",  status: "available" },
  { id: "t4", number: 4, seats: 2, location: "inside",  status: "available" },
  { id: "t5", number: 5, seats: 3, location: "outside", status: "available" },
  { id: "t6", number: 6, seats: 3, location: "outside", status: "available" },
  { id: "t7", number: 7, seats: 2, location: "outside", status: "available" },
];

// ─── Generic localStorage helpers (SSR-safe) ──────────────────────────────────
const isBrowser = typeof window !== "undefined";

function load<T>(key: string, fallback: T): T {
  if (!isBrowser) return fallback;
  try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; }
  catch { return fallback; }
}
function save<T>(key: string, data: T): void {
  if (!isBrowser) return;
  localStorage.setItem(key, JSON.stringify(data));
}

// ─── Menu ─────────────────────────────────────────────────────────────────────
export const getMenuItems   = () => load<MenuItem[]>(MENU_KEY, DEFAULT_MENU);
export const saveMenuItems  = (v: MenuItem[]) => save(MENU_KEY, v);

// ─── Gallery ──────────────────────────────────────────────────────────────────
export const getGalleryImages  = () => load<GalleryImage[]>(GALLERY_KEY, DEFAULT_GALLERY);
export const saveGalleryImages = (v: GalleryImage[]) => save(GALLERY_KEY, v);

// ─── Tables ───────────────────────────────────────────────────────────────────
export const getTables  = () => load<CafeTable[]>(TABLES_KEY, DEFAULT_TABLES);
export const saveTables = (v: CafeTable[]) => save(TABLES_KEY, v);

// ─── Bills ────────────────────────────────────────────────────────────────────
export const getBills  = () => load<Bill[]>(BILLS_KEY, []);
export const saveBills = (v: Bill[]) => save(BILLS_KEY, v);

export function getOpenBills(): Bill[] {
  return getBills().filter((b) => b.status === "open");
}
export function getPaidBills(): Bill[] {
  return getBills().filter((b) => b.status === "paid");
}

// ─── Expenses ─────────────────────────────────────────────────────────────────
export const getExpenses  = () => load<Expense[]>(EXPENSE_KEY, []);
export const saveExpenses = (v: Expense[]) => save(EXPENSE_KEY, v);

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getUpiId(): string {
  if (!isBrowser) return "";
  return localStorage.getItem(UPI_KEY) ?? "";
}
export function setUpiId(id: string): void {
  if (!isBrowser) return;
  localStorage.setItem(UPI_KEY, id);
}

/** Format minutes elapsed since an ISO timestamp */
export function minutesAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (diff < 1) return "just now";
  if (diff < 60) return `${diff}m ago`;
  return `${Math.floor(diff / 60)}h ${diff % 60}m ago`;
}
