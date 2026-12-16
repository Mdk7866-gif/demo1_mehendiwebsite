import type { Metadata } from "next";
import AdminPanel from "@/components/AdminPanel";
import { catalog } from "@/data/catalog";

export const metadata: Metadata = { title: "Admin" };

export default function AdminPage() {
  return <AdminPanel initial={catalog} />;
}
