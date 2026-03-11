import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Crystal Drain & Plumbing: Toronto's Trusted Drain Experts | 24/7 Services",
  description: "Learn about our experienced team, our dedication to customer satisfaction, and why we're the trusted choice for drain cleaning and plumbing services in Toronto GTA.",
};

const timeline = [
  { year: "2013", text: "Official founding year as a plumbing service company." },
  { year: "2015", text: "Beginning to grow as we hire our first service technician." },
  { year: "2017", text: "We received the keys to our first plumbing shop." },
  { year: "2019", text: "Crystal Drain & Plumbing rebrands with Gold Leaf logo." },
  { year: "2020", text: 'Our first taste of national recognition featured as "Truck of the Month" in PM-Mag.' },
  { year: "2023", text: 'Crystal Drain & Plumbing continues to expand, bringing expert plumbing and HVAC services across multiple regions.' },
  { year: "2024", text: "Crystal Drain & Plumbing establishes as Toronto's leading drain cleaning and plumbing service provider." },
];

const teamMembers = [
  {
    name: "Lance Ball",
    role: "CEO & Founder",
    bio: "Lance brings decades of plumbing expertise to the leadership position of Crystal Drain & Plumbing. His consistent commitment to excellence has transformed the company into Toronto's most trusted plumbing & HVAC service, where his guiding principle remains steadfast: treat every customer's home as if it were his own.",
    img: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
    cta: "(647) 686-4566",
    ctaHref: "tel:+16476864566",
  },
  {
    name: "Mike Chen",
    role: "Service Manager",
    bio: "Mike brings 10+ years of plumbing expertise to Crystal Drain & Plumbing. Dedicated to providing exceptional service to Toronto GTA homeowners, Mike leads our team with a commitment to quality and customer satisfaction.",
    img: "https://images.pexels.com/photos/2128911/pexels-photo-2128911.jpeg",
    cta: "SCHEDULE SERVICE",
    ctaHref: "/contact-us",
  },
  {
    name: "Sarah Johnson",
    role: "Operations Director",
    bio: "Sarah has been leading operations for Crystal Drain & Plumbing with 8+ years of experience in plumbing and HVAC services. Her expertise ensures smooth operations across all Toronto service areas.",
    img: "https://images.pexels.com/photos/2733918/pexels-photo-2733918.jpeg",
    cta: "(647) 686-4566",
    ctaHref: "tel:+16476864566",
  },
  {
    name: "David Rodriguez",
    role: "Lead Technician",
    bio: "David is one of our most experienced plumbing technicians with 12+ years of expertise. His dedication to quality work and customer service makes him a valued member of Crystal Drain & Plumbing's Toronto team.",
    img: "https://images.pexels.com/photos/2128906/pexels-photo-2128906.jpeg",
    cta: "SCHEDULE SERVICE",
    ctaHref: "/contact-us",
  },
  {
    name: "Jennifer Wang",
    role: "Customer Service Manager",
    bio: "Jennifer brings exceptional customer service skills and deep knowledge of the Greater Toronto Area to Crystal Drain & Plumbing. She ensures every customer interaction reflects our Gold Leaf Standard.",
    img: "https://images.pexels.com/photos/3719517/pexels-photo-3719517.jpeg",
    cta: "(647) 686-4566",
    ctaHref: "tel:+16476864566",
  },
  {
    name: "Marcus Thompson",
    role: "HVAC Specialist",
    bio: "Marcus specializes in HVAC services for Toronto area homes. With 7+ years focused on heating and cooling systems, he provides expert solutions for residential and commercial clients.",
    img: "https://images.pexels.com/photos/2172282/pexels-photo-2172282.jpeg",
    cta: "(647) 686-4566",
    ctaHref: "tel:+16476864566",
  },
  {
    name: "Amanda Lee",
    role: "Dispatch Coordinator",
    bio: "Amanda coordinates service scheduling and dispatch for Crystal Drain & Plumbing across the Greater Toronto Area. Her attention to detail ensures customers receive prompt, Professional service.",
    img: "https://images.pexels.com/photos/2128910/pexels-photo-2128910.jpeg",
    cta: "(647) 686-4566",
    ctaHref: "tel:+16476864566",
  },
  {
    name: "Robert Kim",
    role: "Chief Marketing Officer",
    bio: "Robert leads marketing and brand development for Crystal Drain & Plumbing. He's focused on helping Toronto homeowners and businesses discover our services and the Gold Leaf Standard.",
    img: "https://images.pexels.com/photos/2733917/pexels-photo-2733917.jpeg",
    cta: "(647) 686-4566",
    ctaHref: "tel:+16476864566",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Crystal Drain & Plumbing</span>
          <h1>About Crystal Drain & Plumbing</h1>
          <p>Learn about our experienced team, our dedication to customer satisfaction, and why we're the trusted choice for drain cleaning and plumbing services in Toronto GTA.</p>
          <div className="page-hero-btns">
            <a href="tel:+16476864566" className="btn btn-outline-white">(647) 686-4566</a>
            <a href="/contact-us" className="btn btn-accent">Schedule Service</a>
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
            <div>
              <span className="eyebrow">Crystal Drain & Plumbing</span>
              <h2>Our Journey</h2>
              <p style={{ color: "var(--text-mid)", marginBottom: "2.5rem" }}>
                At Crystal Drain & Plumbing, we pride ourselves on our dedication to quality and customer satisfaction. Our journey has been defined by our unwavering commitment to excellence in plumbing services.
              </p>
              <div className="timeline">
                {timeline.map(item => (
                  <div key={item.year} className="timeline-item">
                    <div className="timeline-dot" />
                    <div className="timeline-year">{item.year}</div>
                    <p className="timeline-text">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quality cards */}
            <div>
              <div style={{ marginBottom: "2rem" }}>
                <span className="eyebrow">Crystal Drain & Plumbing</span>
                <h2>Quality Service &amp; Trusted Customer Satisfaction</h2>
                <p style={{ color: "var(--text-mid)", marginBottom: "2rem" }}>
                  At Crystal Drain & Plumbing, we pride ourselves on delivering exceptional plumbing services tailored to your needs. Our commitment to quality and customer satisfaction sets us apart in the Greater Toronto Area.
                </p>
                <div style={{ display: "grid", gap: "1.25rem" }}>
                  {[
                    { title: "Quality Assurance", desc: "We ensure every job meets our high standards and exceeds your expectations." },
                    { title: "Customer Focus", desc: "Your satisfaction is our priority, and we strive for excellence in every project." },
                  ].map(card => (
                    <div key={card.title} style={{ background: "var(--cream)", padding: "1.5rem", borderLeft: "3px solid var(--accent)" }}>
                      <h3 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>{card.title}</h3>
                      <p style={{ fontSize: "0.875rem", color: "var(--text-mid)", margin: 0 }}>{card.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <Image
                src="https://images.pexels.com/photos/3964796/pexels-photo-3964796.jpeg?auto=compress&cs=tinysrgb&w=500"
                alt="Crystal Drain & Plumbing Team"
                width={600} height={380}
                style={{ width: "100%", height: "280px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Crystal Drain & Plumbing</span>
            <h2>Our Team</h2>
            <p>With decades of combined experience, the team at Crystal Drain & Plumbing ensures top-notch service and customer satisfaction.</p>
            <div style={{ marginTop: "1rem" }}>
              <Link href="/jobs" className="btn btn-primary">Now Hiring!</Link>
            </div>
          </div>

          <div className="team-grid">
            {teamMembers.map(m => (
              <div key={m.name} className="team-card">
                <div className="team-card-img">
                  <Image src={m.img} alt={m.name} fill sizes="240px" />
                </div>
                <div className="team-card-body">
                  <div className="team-card-name">{m.name}</div>
                  <div className="team-card-role">{m.role}</div>
                  <p className="team-card-bio">{m.bio}</p>
                  <a href={m.ctaHref}>{m.cta}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoldLeafCTA />
      <Footer />
    </>
  );
}
