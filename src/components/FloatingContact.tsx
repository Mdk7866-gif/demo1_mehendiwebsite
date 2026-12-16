import { site, whatsappUrl } from "@/data/site";
import { PhoneIcon, WhatsAppIcon } from "./social_media_icon/Icons";

export default function FloatingContact() {
  return <aside className="floating-contact" aria-label="Quick contact">
    <a className="floating-whatsapp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp"><WhatsAppIcon /></a>
    <a className="floating-phone" href={`tel:${site.phone}`} aria-label={`Call ${site.name}`} title={`Call ${site.name}`}><PhoneIcon /></a>
  </aside>;
}
