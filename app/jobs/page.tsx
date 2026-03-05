import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plumbing & HVAC Career Opportunities | Aspen Mountain Plumbing Wyoming",
  description: "Join the Aspen Mountain Plumbing team. We are hiring licensed plumbers and HVAC technicians across Wyoming.",
};

export default function JobsPage() {
  return (
    <>
      <Navbar />
      <section style={{ background: "var(--forest)", padding: "3rem 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <p style={{ color: "var(--gold)", fontSize: "0.7rem", fontWeight: 900, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Aspen Mountain Plumbing</p>
          <h1 style={{ color: "#fff", fontSize: "clamp(2rem,4vw,3rem)", marginBottom: "1rem" }}>Now Hiring</h1>
          <p style={{ color: "rgba(255,255,255,0.75)" }}>Aspen Mountain Plumbing is always looking for new talent to join our prospering team. With multiple opportunities across the state of Wyoming, we are ready to work with you!</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 style={{ fontSize: "1.25rem", color: "var(--forest)", textAlign: "center", marginBottom: "2rem" }}>Hiring In The Following Service Locations</h2>
          <p style={{ textAlign: "center", color: "var(--text-mid)", marginBottom: "2.5rem" }}>Choose your desired work location to start your Aspen Mountain Plumbing career!</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px,1fr))", gap: "2rem", maxWidth: 800, margin: "0 auto" }}>
            <div style={{ overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
              <Image src="{CDN}66fb09de4af2a0886ed8bd4a_Plumbers%20in%20Wyoming%20-%20Aspen%20Mountain%20Plumbing.jpg" alt="Plumbers in Wyoming" width={500} height={300} style={{ width: "100%", height: "220px", objectFit: "cover" }} />
              <div style={{ padding: "1.5rem", background: "#fff" }}>
                <h3 style={{ color: "var(--forest)", marginBottom: "1rem" }}>Rock Springs, WY</h3>
                <a href="https://aspenmtnplumbing.applicantpro.com/jobs/" target="_blank" rel="noopener noreferrer" className="btn btn-gold">Apply Now</a>
              </div>
            </div>
            <div style={{ overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
              <Image src="{CDN}66fbf219baae876d02a9b4f9_The%20State%20of%20Wyoming%20-%20Aspen%20Mountain%20Plumbing%20Background.jpg" alt="Wyoming" width={500} height={300} style={{ width: "100%", height: "220px", objectFit: "cover" }} />
              <div style={{ padding: "1.5rem", background: "#fff" }}>
                <h3 style={{ color: "var(--forest)", marginBottom: "1rem" }}>Cheyenne, WY</h3>
                <a href="https://app.eddy.com/careers/aspenmountainplumbing/546b4972-87e9-4977-a1eb-773470c1a379" target="_blank" rel="noopener noreferrer" className="btn btn-gold">Apply Now</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoldLeafCTA />
      <Footer />
    </>
  );
}
