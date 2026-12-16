import "server-only";
import type { Category, Design } from "./designs";
import records from "./samples.json";

const categoryOrder: Category[] = ["bridal", "engagement", "guest", "baby-shower", "everyday", "karwa-chauth"];

export const catalog: Design[] = (records as Design[]).sort((a, b) =>
  (a.sequence ?? 0) - (b.sequence ?? 0) || categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category),
);
