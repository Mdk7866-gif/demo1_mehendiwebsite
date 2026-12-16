import Link from "next/link";
import { navigation, site } from "@/data/site";
import Brand from "./Brand";
import { FacebookIcon, InstagramIcon, LinkedInIcon, MapIcon } from "./social_media_icon/Icons";

const socials = [["Instagram", InstagramIcon], ["Facebook", FacebookIcon], ["LinkedIn", LinkedInIcon]] as const;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div><Brand /><p>Mehendi inspiration for weddings, celebrations and little moments worth dressing up for.</p></div>
        <nav aria-label="Footer navigation"><h2>Explore</h2>{navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <div className="footer-contact">
          <h2>Get in touch</h2>
          <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
          <a href={site.social["Google Maps"]} target="_blank" rel="noopener noreferrer" className="map-link" aria-label="Open Google Maps (demo link)"><MapIcon /> Google Maps</a>
          <div className="social-links">{socials.map(([label, Icon]) => <a key={label} href={site.social[label]} aria-label={`${label} (demo link)`} target="_blank" rel="noopener noreferrer"><Icon /></a>)}</div>
        </div>
      </div>
      <div className="shell footer-bottom"><span>{site.name} · Demo website</span><span>Prices shown in Indian rupees</span></div>
    </footer>
  );
}