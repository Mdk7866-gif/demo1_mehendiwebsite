import { footerMapUrl, site } from "@/data/site";
import Brand from "./Brand";
import { InstagramIcon, MapIcon } from "./social_media_icon/Icons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Brand />
          <a className="instagram-link" href={site.footer.instagram.href} target="_blank" rel="noopener noreferrer">
            <InstagramIcon />
            <span><strong>Follow on Instagram</strong><small>{site.footer.instagram.handle}</small></span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="footer-contact">
          <h2>Contact</h2>
          <p className="footer-source">{site.footer.referenceName} · Demo</p>
          {site.footer.phones.map(({ href, label }) => <a key={href} href={`tel:${href}`}>{label}</a>)}
          <a href={`mailto:${site.footer.email}`}>Email {site.footer.referenceName}</a>
        </div>
        <div className="footer-contact footer-location">
          <h2>Location</h2>
          <address>{site.footer.address.map((line) => <span key={line}>{line}</span>)}</address>
          <a href={footerMapUrl} target="_blank" rel="noopener noreferrer" className="map-link"><MapIcon /> View on Google Maps</a>
        </div>
      </div>
      <div className="shell footer-bottom">{site.name} · Demo website</div>
    </footer>
  );
}
