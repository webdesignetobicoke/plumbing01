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
  { year: "2013", text: "Official founding year of Aspen Mountain Plumbing." },
  { year: "2015", text: "Beginning to grow as we hire our first service technician." },
  { year: "2017", text: "We received the keys to our first plumbing shop." },
  { year: "2019", text: "Aspen Mountain Plumbing rebrands with Gold Leaf logo." },
  { year: "2020", text: 'Our first taste of national recognition featured as "Truck of the Month" in PM-Mag.' },
  { year: "2023", text: 'Aspen Mountain Plumbing CEO, Lance Ball, nominated as being amongst the country\'s "Who\'s Who".' },
  { year: "2024", text: "Cheyenne, Wyoming, becomes our first franchise location." },
];

const teamMembers = [
  {
    name: "Lance Ball",
    role: "CEO & Founder",
    bio: "Lance brings decades of plumbing expertise to the leadership position of Aspen Mountain Plumbing. His consistent commitment to excellence has transformed the company into Wyoming's most trusted plumbing & HVAC service, where his guiding principle remains steadfast: treat every customer's home as if it were his own.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80",
    cta: "(647) 686-4566",
    ctaHref: "tel:+18332697794",
  },
  {
    name: "Jake Reed",
    role: "HQ Service Manager",
    bio: "Jake is originally from Lander. He has one son named Wyatt. He loves spending time in the outdoors fishing and hunting. He has been plumbing for over 5 years. He is Certified as an Aspen Mountain Plumbing Technician.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&q=80",
    cta: "SCHEDULE SERVICE",
    ctaHref: "https://crystaldrain.ca/booking?t=s&uuid=5e15f4c2-de19-4314-8675-fc11a623f6cc",
  },
  {
    name: "Travis James",
    role: "Cheyenne Franchisee",
    bio: "Travis has been plumbing for over 6 years. He is from Cheyenne. He has 3 sons. In his spare time he enjoys creating music, hunting, and skateboarding. He is a Certified Gold Leaf Technician.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&q=80",
    cta: "(647) 686-4566",
    ctaHref: "tel:+18332697794",
  },
  {
    name: "Kane Wiseman",
    role: "Service Plumber",
    bio: "Born and raised in the Corn Palace - Mitchell, South Dakota - Kane's love for the plumbing trade and over half a decade of plumbing experience has earned him the nickname, 'Mr. Reliability' internally because he always gets the job done right with a smile.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80",
    cta: "SCHEDULE SERVICE",
    ctaHref: "https://crystaldrain.ca/booking?t=s&uuid=17b95381-2f3d-42e0-94f6-1a0831378187",
  },
  {
    name: "Kelli Ball",
    role: "CFO & HR Manager",
    bio: "As a proud University of Wyoming graduate, Kelli brings her sharp financial acumen and exceptional people skills to her role as CFO and HR Manager at Aspen Mountain Plumbing, where she masterfully handles the company's financial strategy.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&q=80",
    cta: "(647) 686-4566",
    ctaHref: "tel:+18332697794",
  },
  {
    name: "Abby English",
    role: "Customer Service Representative",
    bio: "Abby English is a committed customer service representative at Aspen Mountain Plumbing. Her intimate familiarity with the great state of Wyoming guarantees that every customer inquiry is met with personalized, exceptional support.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&q=80",
    cta: "(647) 686-4566",
    ctaHref: "tel:+18332697794",
  },
  {
    name: "Scarlet Skorcz",
    role: "Customer Service Representative",
    bio: "Scarlet Skorcz is a dedicated customer service representative at Aspen Mountain Plumbing. With her friendly demeanor and extensive knowledge of the communities that make up Sweetwater County, Scarlet provides top-notch support.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&q=80",
    cta: "(647) 686-4566",
    ctaHref: "tel:+18332697794",
  },
  {
    name: "Nick Bedard",
    role: "Chief Marketing Officer",
    bio: "Leading the development and execution of Aspen Mountain Plumbing's marketing strategies to ensure the company effectively reaches its target audience while maintaining its position as a leading service provider in Wyoming.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&q=80",
    cta: "(647) 686-4566",
    ctaHref: "tel:+18332697794",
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
            <a href="https://crystaldrain.ca" className="btn btn-gold">Schedule Service</a>
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
            <div>
              <span className="eyebrow">Aspen Mountain Plumbing</span>
              <h2>Our Journey</h2>
              <p style={{ color: "var(--text-mid)", marginBottom: "2.5rem" }}>
                At Aspen Mountain Plumbing, we pride ourselves on our dedication to quality and customer satisfaction. Our journey has been defined by our unwavering commitment to excellence in plumbing services.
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
                <span className="eyebrow">Aspen Mountain Plumbing</span>
                <h2>Quality Service &amp; Trusted Customer Satisfaction</h2>
                <p style={{ color: "var(--text-mid)", marginBottom: "2rem" }}>
                  At Aspen Mountain Plumbing, we pride ourselves on delivering exceptional plumbing services tailored to your needs. Our commitment to quality and customer satisfaction sets us apart in Wyoming.
                </p>
                <div style={{ display: "grid", gap: "1.25rem" }}>
                  {[
                    { title: "Quality Assurance", desc: "We ensure every job meets our high standards and exceeds your expectations." },
                    { title: "Customer Focus", desc: "Your satisfaction is our priority, and we strive for excellence in every project." },
                  ].map(card => (
                    <div key={card.title} style={{ background: "var(--cream)", padding: "1.5rem", borderLeft: "3px solid var(--gold)" }}>
                      <h3 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>{card.title}</h3>
                      <p style={{ fontSize: "0.875rem", color: "var(--text-mid)", margin: 0 }}>{card.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <Image
                src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&h=400&fit=crop&q=80"
                alt="Plumbers in Wyoming"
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
            <span className="eyebrow">Aspen Mountain Plumbing</span>
            <h2>Our Team</h2>
            <p>With decades of combined experience, the team at Aspen Mountain Plumbing ensures top-notch service and customer satisfaction.</p>
            <div style={{ marginTop: "1rem" }}>
              <Link href="/jobs" className="btn btn-gold">Now Hiring!</Link>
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
