import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Air Conditioning Services Wyoming | Crystal Drain & Plumbing",
  description: "Crystal Drain & Plumbing provides reliable and efficient air conditioning services to maximize comfort throughout the summer. Serving Wyoming homeowners.",
};

const services = [
  { title: "AC Installation", href: "/service/ac-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "AC Repair", href: "/service/ac-repair", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "AC Maintenance", href: "/service/ac-maintenance", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "AC Replacement", href: "/service/ac-replacement", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Mini-Split Installation", href: "/service/mini-split-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Mini-Split Repair", href: "/service/mini-split-repair", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Annual AC Tune-Up", href: "/service/ac-tune-up", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
];

export default function AirConditioningPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Crystal Drain & Plumbing — HVAC</span>
          <h1>Air Conditioning</h1>
          <p>Crystal Drain & Plumbing provides reliable and efficient air conditioning services to maximize comfort throughout the summer. <strong>*HVAC services not available in Albany County &amp; Laramie County</strong></p>
          <div className="page-hero-btns">
            <a href="tel:+18332697794" className="btn btn-outline-white">(647) 686-4566</a>
            <a href="https://crystaldrain.ca" className="btn btn-gold">Schedule Service</a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", marginBottom: "4rem" }}>
            <div>
              <span className="eyebrow">Stay Cool</span>
              <h2>Expert Air Conditioning Services Across Wyoming</h2>
              <p style={{ color: "var(--text-mid)", marginBottom: "1rem" }}>
                Whether you need a new AC installation, emergency repair, or routine maintenance to keep your system running at peak efficiency, Crystal Drain & Plumbing is your trusted partner for all things cooling.
              </p>
              <p style={{ color: "var(--text-mid)" }}>
                Our certified HVAC technicians handle all makes and models of air conditioning equipment, from traditional central AC units to modern ductless mini-split systems.
              </p>
            </div>
            <Image
              src="https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=800https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671faea4d94004a34722f5de_Service%20Category%20-%20Air%20Condistioner%20Services%20-%20Aspen%20Mountain%20Plumbing.jpgh=400https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671faea4d94004a34722f5de_Service%20Category%20-%20Air%20Condistioner%20Services%20-%20Aspen%20Mountain%20Plumbing.jpgfit=crop&q=80"
              alt="Air Conditioning Services"
              width={600} height={420}
              style={{ width: "100%", objectFit: "cover" }}
            />
          </div>
          <div className="service-list">
            {services.map(s => (
              <Link key={s.href} href={s.href} className="service-item">
                <div className="service-item-img">
                  <Image src={s.img} alt={s.title} fill sizes="240px" />
                </div>
                <div className="service-item-body">
                  <h3>{s.title}</h3>
                  <span className="learn-more">Learn More →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <GoldLeafCTA />
      <Footer />
    </>
  );
}
