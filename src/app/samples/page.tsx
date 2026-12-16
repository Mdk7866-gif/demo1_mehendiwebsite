import type { Metadata } from "next";
import { FloralMark } from "@/components/Brand";
import DesignImage from "@/components/DesignImage";
import SampleGallery from "@/components/SampleGallery";
import { catalog } from "@/data/catalog";

export const metadata: Metadata = { title: "Samples" };

export default function SamplesPage() {
  const featured = catalog.find((design) => design.id === "guest-mehendi-04");

  return <>
    <section className="samples-hero" aria-labelledby="samples-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> The mehendi lookbook</p>
          <h1 id="samples-title">Mehendi for every <em>celebration.</em></h1>
          <p>From intricate bridal hands to simple festive florals, find a design that feels like you.</p>
          <a className="button button-primary" href="#designs">Browse designs <span aria-hidden="true">↓</span></a>
        </div>
        {featured && <div className="hero-art">
          <FloralMark className="hero-flower flower-top" />
          <div className="hero-frame"><DesignImage src={featured.image} alt="Two hands with floral mehendi and detailed wrist bands" width={featured.width} height={featured.height} eager /></div>
          <FloralMark className="hero-flower flower-bottom" />
        </div>}
      </div>
    </section>
    <SampleGallery initial={catalog} />
  </>;
}
