import type { Deviation, SeverityType, StatusType } from "../types/Deviation";

const STORAGE_KEY = "avviksmart-deviations-v1";
const OLD_STORAGE_KEY = "deviations";

export function loadItems(): Deviation[] {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ??
      localStorage.getItem(OLD_STORAGE_KEY);

    if (!raw) return [];

    const values = JSON.parse(raw) as Partial<Deviation>[];

    if (!Array.isArray(values)) return [];

    return values.map((item) => ({
      id: Number(item.id) || Date.now() + Math.random(),
      title: item.title || "Uten tittel",
      description: item.description || "",
      category: item.category || "Annet",
      severity: (item.severity || "Middels") as SeverityType,
      date: item.date || new Date().toLocaleDateString("nb-NO"),
      createdAt: item.createdAt || Number(item.id) || Date.now(),
      image: item.image || null,
      status: (item.status || "Ny") as StatusType,
      comments: Array.isArray(item.comments) ? item.comments : [],
    }));
  } catch {
    return [];
  }
}

export function saveItems(items: Deviation[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    localStorage.setItem(OLD_STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}
