import { site, whatsappUrl } from "@/data/site";
import { PhoneIcon, WhatsAppIcon } from "./social_media_icon/Icons";

export default function FloatingContact() {
  return <aside className="floating-contact" aria-label="Quick contact">
    <a className="floating-phone" href={`tel:${site.phone}`} aria-label="Call Mehendi Studio" title="Call Mehendi Studio"><PhoneIcon /></a>
    <a className="floating-whatsapp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp"><WhatsAppIcon /></a>
  </aside>;
}
