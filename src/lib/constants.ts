import type { ItemCategory, ItemStatus } from "./types";

export const ITEM_CATEGORIES: { value: ItemCategory; label: string }[] = [
  { value: "electronics", label: "Electronics" },
  { value: "personal", label: "Personal Items" },
  { value: "clothing", label: "Clothing" },
  { value: "other", label: "Other" },
];

export const ITEM_STATUSES: { value: ItemStatus; label: string }[] = [
  { value: "lost", label: "Lost" },
  { value: "found", label: "Found" },
  { value: "resolved", label: "Resolved" },
];
