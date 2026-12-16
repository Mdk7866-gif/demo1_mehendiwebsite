export const categories = {
  bridal: "Bridal",
  engagement: "Engagement",
  guest: "Wedding guest",
  "baby-shower": "Baby shower",
  "karwa-chauth": "Karwa Chauth",
  everyday: "Simple designs",
} as const;

export type Category = keyof typeof categories;

export const categoryKeys = Object.keys(categories) as Category[];

export type Design = {
  id: string;
  category: Category;
  sequence?: number;
  title?: string;
  price: number;
  image: string;
  width: number;
  height: number;
};

export function designName(design: Design) {
  return design.title || `${categories[design.category]} #${String(design.sequence).padStart(2, "0")}`;
}

export const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
