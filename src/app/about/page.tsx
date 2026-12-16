import type { Metadata } from "next";
import Link from "next/link";
import { FloralMark } from "@/components/Brand";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return <div className="shell info-page about-page">
    <header className="info-intro"><p className="eyebrow">About the studio</p><h1>Tradition, with room for your style.</h1><p>Mehendi can be the centrepiece of a bridal look or a small detail that makes a festival feel special.</p></header>
    <section className="about-card" aria-labelledby="about-studio"><div className="about-art"><FloralMark /></div><div className="about-copy"><p className="eyebrow">A demo lookbook</p><h2 id="about-studio">Welcome to {site.name}</h2><p>This demo brings together design ideas for weddings, festivals, and family celebrations. Browse by occasion, compare sample prices, and open a photo to look at the detail before picking a favourite.</p><p>The footer uses Mahi Mehendi’s public contact details as examples for this demo.</p><Link href="/samples" className="button button-primary">Explore the samples <span aria-hidden="true">↗</span></Link></div></section>
  </div>;
}
