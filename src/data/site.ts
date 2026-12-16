export const site = {
  name: "Mehendi Studio",
  publicUrl: "https://demo1-mehendiwebsite-ihq1.vercel.app/",
  phone: "+918511274216",
  whatsappMessage: "Hi! I’d like to enquire about mehendi for an upcoming occasion.",
  // Public Mahi Mehendi details used as footer-only demo content. Replace before launch.
  footer: {
    referenceName: "Mahi Mehendi",
    phones: [
      { href: "+918511402381", label: "+91 85114 02381" },
      { href: "+919601655793", label: "+91 96016 55793" },
    ],
    email: "mahi.mehendi@gmail.com",
    address: ["A/4 Al-Aksha Duplex", "Kajuri Road, Chandola Lake", "Ahmedabad"],
    social: {
      Instagram: { href: "https://www.instagram.com/mehendi_by_mahii_2/", placeholder: false },
      Facebook: { href: "https://www.facebook.com/", placeholder: true },
      LinkedIn: { href: "https://www.linkedin.com/", placeholder: true },
    },
  },
};

export const navigation = [
  { href: "/samples", label: "Samples" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/admin", label: "Admin" },
] as const;

export const footerMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.footer.address.join(", "))}`;

export function whatsappUrl(message = site.whatsappMessage) {
  return `https://wa.me/${site.phone.slice(1)}?text=${encodeURIComponent(message)}`;
}
