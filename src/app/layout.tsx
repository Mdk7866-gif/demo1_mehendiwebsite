import type { Metadata } from "next";
import DemoCatalogProvider from "@/components/DemoCatalogProvider";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        <DemoCatalogProvider><main id="main-content" tabIndex={-1}>{children}</main></DemoCatalogProvider>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
