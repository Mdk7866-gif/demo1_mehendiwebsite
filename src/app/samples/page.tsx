import type { Metadata } from "next";
import SampleGallery from "@/components/SampleGallery";
import { catalog } from "@/data/catalog";

export const metadata: Metadata = { title: "Samples" };

export default function SamplesPage() {
  return <SampleGallery initial={catalog} />;
}
