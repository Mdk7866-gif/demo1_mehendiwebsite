import type { Metadata } from "next";
import Link from "next/link";
import DesignImage from "@/components/DesignImage";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return <div className="shell info-page about-page">
    <header className="info-intro"><p className="eyebrow">About Mahi Mehendi</p><h1>Meet the founder</h1><p>From bridal mehendi to teaching the next generation of artists, Mahenoor makes room for both tradition and personal style.</p></header>
    <section className="about-card" aria-labelledby="founder-name">
      <div className="about-portrait">
        <DesignImage src="/images/about/mahenoor-shaikh-founder-portrait.webp" alt="Mahenoor Shaikh holding a bouquet, with mehendi on her hands" width={880} height={1100} eager />
      </div>
      <div className="about-copy">
        <p className="eyebrow">Founder &amp; certified mehendi artist</p>
        <h2 id="founder-name">Mahenoor Shaikh</h2>
        <p>Mahenoor founded Mahi Mehendi and has organised more than 100 events. She creates designs for weddings and celebrations and teaches mehendi through hands-on classes.</p>
        <ul className="founder-stats" aria-label="Experience and events">
          <li><strong>8+ years</strong><span>of experience</span></li>
          <li><strong>100+ events</strong><span>organised</span></li>
        </ul>
        <Link href="/services#mehendi-course" className="button button-primary">Explore mehendi classes <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  </div>;
}
