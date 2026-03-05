import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";

const WEBCLIP = "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/66fafbf36566fccd91c2c7c2_AMP-Webclip-128x128.png";

const serviceCategories = [
  { label: "Residential Plumber", href: "/service-type/residential-plumber" },
  { label: "Clogged Drains", href: "/service-type/clogged-drains" },
  { label: "Bathroom Plumber", href: "/service-type/bathroom-plumber" },
  { label: "Kitchen Plumber", href: "/service-type/kitchen-plumber" },
  { label: "Home Heating", href: "/service-type/home-heating" },
  { label: "Air Conditioning", href: "/service-type/air-conditioning" },
];

const googleProfiles = [
  { city: "Rock Springs, WY", rating: "4.7", reviews: "350", href: "https://maps.app.goo.gl/BFQAnaVebjxBJtbf8" },
  { city: "Cheyenne, WY", rating: "5.0", reviews: "89", href: "https://maps.app.goo.gl/UBr4b9E63XxW6vJN9" },
  { city: "Green River, WY", rating: "4.8", reviews: "102", href: "https://maps.app.goo.gl/DM1T9vAe5RJuQeBX7" },
];

export interface ServiceSection {
  heading: string;
  items?: string[];
  paragraphs?: string[];
}

export interface ServicePageProps {
  title: string;
  heroImg: string;
  parentCategory: { label: string; href: string };
  tagline: string;
  sections: ServiceSection[];
  faqs?: { q: string; a: string }[];
}

export default function ServicePage({ title, heroImg, parentCategory, tagline, sections, faqs }: ServicePageProps) {
  return (
    <>
      <Navbar />

      {/* Breadcrumb + hero */}
      <section style={{ background: "var(--forest)", paddingBottom: 0 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "1rem 2rem 0", display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <Link href={parentCategory.href} style={{ color: "var(--gold)", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.05em" }}>{parentCategory.label}</Link>
          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.78rem" }}>›</span>
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.78rem" }}>{title}</span>
        </div>
      </section>

      {/* Hero image + title */}
      <section style={{ background: "var(--forest)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "1.5rem 2rem 3rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }}>
          <div>
            <h1 style={{ color: "#fff", fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "1rem" }}>{title}</h1>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem" }}>
              <span style={{ color: "var(--gold)", fontSize: "1rem" }}>★★★★★</span>
              <span style={{ color: "#fff", fontWeight: 900 }}>4.7</span>
              <a href="https://maps.google.com/maps?cid=17655562515239911386" style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem" }}>(353)</a>
            </div>
            <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: "2rem", fontSize: "1rem", lineHeight: 1.7 }}>{tagline}</p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="tel:+18332697794" className="btn btn-outline-white">(647) 686-4566</a>
              <a href="https://booking.aspenmtnplumbing.com" className="btn btn-gold">Schedule Service</a>
            </div>
          </div>
          <div>
            <Image
              src={heroImg}
              alt={title}
              width={600}
              height={400}
              style={{ width: "100%", height: "320px", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      {/* Main content + sidebar */}
      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "3rem", alignItems: "start" }}>

            {/* Main content */}
            <div>
              {sections.map((sec, i) => (
                <div key={i} style={{ marginBottom: "2rem" }}>
                  <h2 style={{ fontSize: "1.25rem", color: "var(--forest)", marginBottom: "1rem" }}>{sec.heading}</h2>
                  {sec.paragraphs?.map((p, j) => (
                    <p key={j} style={{ color: "var(--text-mid)", fontSize: "0.925rem", lineHeight: 1.8, marginBottom: "0.75rem" }}>{p}</p>
                  ))}
                  {sec.items && (
                    <ul style={{ paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {sec.items.map((item, j) => (
                        <li key={j} style={{ color: "var(--text-mid)", fontSize: "0.9rem", lineHeight: 1.7 }}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* FAQs */}
              {faqs && faqs.length > 0 && (
                <div style={{ marginTop: "2.5rem" }}>
                  <h2 style={{ fontSize: "1.25rem", color: "var(--forest)", marginBottom: "1.5rem" }}>FAQs on {title}</h2>
                  {faqs.map((faq, i) => (
                    <div key={i} style={{ borderBottom: "1px solid var(--border)", paddingBottom: "1.25rem", marginBottom: "1.25rem" }}>
                      <h3 style={{ fontSize: "0.95rem", fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "var(--forest)", marginBottom: "0.5rem" }}>{faq.q}</h3>
                      <p style={{ fontSize: "0.875rem", color: "var(--text-mid)", margin: 0, lineHeight: 1.75 }}>{faq.a}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Schedule CTA inline */}
              <div style={{ background: "var(--cream)", padding: "2rem", marginTop: "2.5rem", borderLeft: "4px solid var(--gold)" }}>
                <h3 style={{ fontSize: "1.1rem", color: "var(--forest)", marginBottom: "0.5rem" }}>Schedule Your Service Today!</h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text-mid)", margin: "0 0 1.25rem" }}>Easy to use online booking platform with up-to-date availability.</p>
                <a href="https://booking.aspenmtnplumbing.com" className="btn btn-gold">Book Online Now</a>
              </div>
            </div>

            {/* Sidebar */}
            <aside style={{ position: "sticky", top: "90px" }}>
              {/* Google profiles */}
              <div style={{ background: "var(--cream)", padding: "1.5rem", marginBottom: "1.5rem" }}>
                <h4 style={{ fontSize: "0.65rem", fontWeight: 900, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "1rem" }}>Our Google Business Profiles</h4>
                {googleProfiles.map(p => (
                  <a key={p.city} href={p.href} target="_blank" rel="noopener noreferrer" style={{ display: "block", padding: "0.75rem", background: "#fff", marginBottom: "0.5rem", transition: "box-shadow 0.15s", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
                    <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--forest)", marginBottom: "0.2rem" }}>Aspen Mountain Plumbing - {p.city}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                      <span style={{ color: "var(--gold)", fontSize: "0.8rem" }}>★★★★★</span>
                      <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--forest)" }}>{p.rating}</span>
                      <span style={{ fontSize: "0.72rem", color: "var(--text-light)" }}>({p.reviews})</span>
                    </div>
                    <div style={{ fontSize: "0.7rem", color: "var(--gold)", fontWeight: 700, marginTop: "0.35rem" }}>Book Online →</div>
                  </a>
                ))}
              </div>

              {/* Service categories */}
              <div style={{ background: "var(--forest)", padding: "1.5rem" }}>
                <h4 style={{ fontSize: "0.65rem", fontWeight: 900, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "1rem" }}>Service Categories</h4>
                {serviceCategories.map(cat => (
                  <Link key={cat.href} href={cat.href} style={{ display: "flex", alignItems: "center", gap: "0.6rem", padding: "0.6rem 0", borderBottom: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.75)", fontSize: "0.82rem", transition: "color 0.15s" }}>
                    <Image src={WEBCLIP} alt="" width={20} height={20} />
                    {cat.label}
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <GoldLeafCTA />
      <Footer />
    </>
  );
}
