import type { Metadata } from "next";
import Link from "next/link";
import { FloralMark } from "@/components/Brand";
import { whatsappUrl } from "@/data/site";

export const metadata: Metadata = { title: "Services" };

const services = [
  { title: "Bridal mehendi", description: "Detailed palms, hands and feet for the wedding day, from classic florals to personalised motifs.", detail: "For weddings and nikaahs" },
  { title: "Engagement & wedding guests", description: "Pretty patterns for the ring ceremony, friends and family. Choose coordinated looks or let everyone pick their own.", detail: "For couples and groups" },
  { title: "Festive & occasion mehendi", description: "Light or elaborate designs for Eid, Diwali, Karwa Chauth, baby showers and other celebrations.", detail: "For family celebrations" },
  { title: "Simple mehendi", description: "Minimal trails, little florals and neat fingertips when you want something quick and understated.", detail: "For any day" },
];

export default function ServicesPage() {
  return <div className="shell info-page">
    <header className="info-intro"><p className="eyebrow">Occasions big and small</p><h1>Mehendi services</h1><p>Choose a style for your occasion, then share your date, location and favourite design when you enquire.</p></header>
    <ul className="service-grid">{services.map((service) => <li key={service.title} className="service-card"><span className="service-icon"><FloralMark /></span><p className="eyebrow">{service.detail}</p><h2>{service.title}</h2><p>{service.description}</p></li>)}</ul>
    <div className="info-cta"><div><h2>Have a design in mind?</h2><p>Use the sample prices as a guide. Ask for a quote for your date and group size.</p></div><div className="info-actions"><Link href="/samples" className="button button-outline">See samples</Link><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="button button-primary">Ask on WhatsApp</a></div></div>
  </div>;
}
