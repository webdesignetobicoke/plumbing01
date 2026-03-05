import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connect With Aspen Mountain Plumbing | Wyoming Social Media Profiles",
  description: "Follow Aspen Mountain Plumbing on social media. Find us on Facebook, Instagram, YouTube, and more.",
};

const articles = [
  { title: "The Water in Cheyenne, WY: A Plumber's Look at its History, Hardness, and Your Health", href: "/blog", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/68a34377a8cfd2968f747389_Aspen%20Mountain%20Plumbing%20Cheyenne%20WY%20near%20the%20water%20towers%20perched%20atop%20Storey%20Boulevard.jpg" },
  { title: "Heat Transfer vs. Heat Retention in Your Wyoming Home", href: "/blog", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/67d02d52a8bd4ac3c3e7772e_heat-transfer-vs-heat-retention-wyoming-home-heating-guide.jpg" },
  { title: "Sweetwater County Homeowner's Guide to Home Heating", href: "/blog", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/6786d19bd74dff5ba3701676_Sweetwater%20County%20Wyoming%20Home%20Heating%20Guide.jpg" },
  { title: "Western Wyoming Community College Welcomes Aspen Mountain Plumbing", href: "/blog", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6e5d6d5be8ad29c6cce_ibOjsk2qIVx3xnlW55kduEuQ5MH0Ee_fV9tIl-rFZtw.jpeg" },
  { title: "Guide: Dominion Energy's Wyoming Plumbing Rebates", href: "/blog", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6cb21e9f78ec54d2474_nAiTUNw8YoQVOKXqM5lP9UNsVFz7L4EZR10nJSEGbu4.jpeg" },
  { title: "A Guide to Dual-Sink Installations in Your Master Bathroom", href: "/blog", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6d31686a387efd2eef2_pYTAb-okWKHwiB_2831Bki27bpYukXRwegEqyUtCntM.jpeg" },
];

export default function SocialMediaPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: "var(--forest)", padding: "4rem 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <p style={{ color: "var(--gold)", fontSize: "0.7rem", fontWeight: 900, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>ASPEN MOUNTAIN PLUMBING</p>
          <h1 style={{ color: "#fff", fontSize: "clamp(2rem,4vw,3rem)", marginBottom: "0.75rem" }}>Social Media Profiles</h1>
          <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "0.5rem" }}>The Gold Leaf Standard of Plumbing.</p>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem", marginBottom: "2rem" }}>Wyoming</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://www.facebook.com/aspenmtnplumbing" target="_blank" rel="noopener noreferrer" className="btn btn-gold">Facebook</a>
            <a href="https://www.instagram.com/aspenmtnplumbing" target="_blank" rel="noopener noreferrer" className="btn btn-outline-white">Instagram</a>
            <a href="https://www.youtube.com/@aspenmtnplumbing" target="_blank" rel="noopener noreferrer" className="btn btn-outline-white">YouTube</a>
            <a href="https://booking.aspenmtnplumbing.com" className="btn btn-outline-white">Schedule Service</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 style={{ fontSize: "1.25rem", color: "var(--forest)", marginBottom: "1.5rem", textAlign: "center" }}>Featured Articles</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.25rem", marginBottom: "3rem" }}>
            {articles.map((a, i) => (
              <Link key={i} href={a.href} style={{ display: "block", background: "#fff", border: "1px solid #e8e8e8", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                <Image src={a.img} alt={a.title} width={400} height={220} style={{ width: "100%", height: "160px", objectFit: "cover" }} />
                <div style={{ padding: "1rem", fontSize: "0.85rem", fontWeight: 600, color: "var(--forest)", lineHeight: 1.5 }}>{a.title}</div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", background: "var(--forest)", padding: "2.5rem", color: "#fff" }}>
            <h3 style={{ color: "var(--gold)", marginBottom: "1rem" }}>WEBSITE LINKS</h3>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="https://booking.aspenmtnplumbing.com" className="btn btn-gold">SCHEDULE SERVICE</a>
              <Link href="/about-us" className="btn btn-outline-white">ABOUT US</Link>
              <Link href="/contact-us" className="btn btn-outline-white">CONTACT</Link>
            </div>
          </div>
        </div>
      </section>

      <GoldLeafCTA />
      <Footer />
    </>
  );
}
