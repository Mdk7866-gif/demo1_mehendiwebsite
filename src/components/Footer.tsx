import Link from "next/link";
import { footerMapUrl, navigation, site } from "@/data/site";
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
          <p className="footer-source">{site.footer.referenceName} · Demo details</p>
          {site.footer.phones.map(({ href, label }) => <a key={href} href={`tel:${href}`}>{label}</a>)}
          <a href={`mailto:${site.footer.email}`}>{site.footer.email}</a>
          <div className="social-links">{socials.map(([label, Icon]) => {
            const { href, placeholder } = site.footer.social[label];
            const linkLabel = placeholder ? `${label} (placeholder)` : `${site.footer.referenceName} on ${label}`;
            return <a key={label} href={href} aria-label={linkLabel} title={linkLabel} target="_blank" rel="noopener noreferrer"><Icon /></a>;
          })}</div>
        </div>
        <div className="footer-contact footer-location">
          <h2>Location</h2>
          <address>{site.footer.address.map((line) => <span key={line}>{line}</span>)}</address>
          <a href={footerMapUrl} target="_blank" rel="noopener noreferrer" className="map-link"><MapIcon /> View on Google Maps</a>
        </div>
      </div>
      <div className="shell footer-bottom"><span>{site.name} · Demo website</span><span>Prices shown in Indian rupees</span></div>
    </footer>
  );
}