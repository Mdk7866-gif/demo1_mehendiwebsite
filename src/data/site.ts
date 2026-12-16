export const site = {
  name: "Mehendi Studio",
  phone: "+918511274216",
  phoneLabel: "+91 85112 74216",
  whatsappMessage: "Hi! I’d like to enquire about mehendi for an upcoming occasion.",
  // Demo placeholders. Replace with the studio’s real profiles and map listing.
  social: {
    Instagram: "https://www.instagram.com/",
    Facebook: "https://www.facebook.com/",
    LinkedIn: "https://www.linkedin.com/",
    "Google Maps": "https://www.google.com/maps",
  },
};

export const navigation = [
  { href: "/samples", label: "Samples" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/admin", label: "Admin" },
] as const;

export function whatsappUrl(message = site.whatsappMessage) {
  return `https://wa.me/${site.phone.slice(1)}?text=${encodeURIComponent(message)}`;
}
