import type { Metadata } from "next";
import { FloralMark } from "@/components/Brand";
import { InstagramIcon } from "@/components/social_media_icon/Icons";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Services" };

const services = [
  { title: "Bridal mehendi", description: "Detailed palms, hands and feet for the wedding day, from classic florals to personalised motifs.", detail: "For weddings and nikaahs" },
  { title: "Engagement & wedding guests", description: "Pretty patterns for the ring ceremony, friends and family. Choose coordinated looks or let everyone pick their own.", detail: "For couples and groups" },
  { title: "Festive & occasion mehendi", description: "Light or elaborate designs for Eid, Diwali, Karwa Chauth, baby showers and other celebrations.", detail: "For family celebrations" },
  { title: "Simple mehendi", description: "Minimal trails, little florals and neat fingertips when you want something quick and understated.", detail: "For any day" },
];

const course = [
  { title: "Cone Making", sessions: 1, description: "Learn to make henna cones that give you smooth, controlled lines." },
  { title: "Basic Mehendi", sessions: 2, description: "Practise foundational patterns and learn how to make them flow together." },
  { title: "Designer Mehendi", sessions: 3, description: "Build designs using modern motifs and creative fillers." },
  { title: "Advanced Bridal Mehendi", sessions: 4, description: "Practise complex bridal layouts and learn to manage your timing." },
];

const benefits = ["Official Certificate", "Portfolio Review", "Lifetime Support", "Practice Kits"];

export default function ServicesPage() {
  return <div className="shell info-page">
    <header className="info-intro"><p className="eyebrow">Occasions big and small</p><h1>Mehendi services</h1><p>Choose a style for your occasion, then share your date, location and favourite design when you enquire.</p></header>
    <ul className="service-grid">{services.map((service) => <li key={service.title} className="service-card"><span className="service-icon"><FloralMark /></span><p className="eyebrow">{service.detail}</p><h2>{service.title}</h2><p>{service.description}</p></li>)}</ul>
    <section id="mehendi-course" className="course-section" aria-labelledby="course-title">
      <header className="course-header">
        <div><p className="eyebrow">Learn with Mahenoor Shaikh</p><h2 id="course-title">Mehendi Mastery Course</h2><p>A certification programme that takes you from the basics to advanced bridal designs, with hands-on practice and mentorship.</p></div>
        <a className="instagram-link" href={site.footer.instagram.href} target="_blank" rel="noopener noreferrer"><InstagramIcon /><span><strong>Enroll Now</strong><small>Message us on Instagram</small></span><span aria-hidden="true">↗</span></a>
      </header>
      <ol className="course-grid" aria-label="Course modules">
        {course.map((module, index) => <li key={module.title} className="course-module">
          <span className="course-number" aria-hidden="true">{index + 1}</span>
          <div><p className="course-sessions">{module.sessions} {module.sessions === 1 ? "Session" : "Sessions"}</p><h3>{module.title}</h3><p>{module.description}</p></div>
        </li>)}
      </ol>
      <div className="course-benefits"><h3>Course Benefits</h3><ul>{benefits.map((benefit) => <li key={benefit}><span aria-hidden="true">✓</span>{benefit}</li>)}</ul></div>
    </section>
  </div>;
}
