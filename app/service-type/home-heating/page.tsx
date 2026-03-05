import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home Heating Services Wyoming | Crystal Drain & Plumbing",
  description: "Crystal Drain & Plumbing offers reliable and efficient home heating services to ensure your home-comfort throughout the winter. *Not available in Albany or Laramie County.",
};

const services = [
  { title: "Furnace Installation", href: "/service/furnace-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Furnace Repair", href: "/service/furnace-repair", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Furnace Maintenance", href: "/service/furnace-maintenance", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Heat Pump Installation", href: "/service/heat-pump-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Heat Pump Repair", href: "/service/heat-pump-repair", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Boiler Installation", href: "/service/boiler-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Boiler Repair", href: "/service/boiler-repair", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Annual Heating Tune-Up", href: "/service/heating-tune-up", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
];

export default function HomeHeatingPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Crystal Drain & Plumbing — HVAC</span>
          <h1>Home Heating</h1>
          <p>Crystal Drain & Plumbing offers reliable and efficient home heating services to ensure your home-comfort throughout the winter. <strong>*HVAC services not available in Albany County &amp; Laramie County</strong></p>
          <div className="page-hero-btns">
            <a href="tel:+18332697794" className="btn btn-outline-white">(647) 686-4566</a>
            <a href="https://crystaldrain.ca" className="btn btn-gold">Schedule Service</a>
          </div>
        </div>
      </section>

      {/* Info blurb */}
      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", marginBottom: "4rem" }}>
            <div>
              <span className="eyebrow">Expert HVAC Service</span>
              <h2>Keeping Wyoming Homes Warm All Winter Long</h2>
              <p style={{ color: "var(--text-mid)", marginBottom: "1rem" }}>
                Our team of certified HVAC technicians has undergone extensive training to diagnose, repair, and maintain a wide range of home heating systems. Whether you have a traditional furnace, a heat pump, or a boiler, we&apos;ve got you covered.
              </p>
              <p style={{ color: "var(--text-mid)" }}>
                From annual tune-ups and maintenance to emergency repairs, we&apos;re here to ensure that your heating system runs efficiently and effectively through Wyoming&apos;s harshest winters.
              </p>
            </div>
            <Image
              src="https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=800https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671fab9eee5f14950cd9c39f_Service%20Category%20-%20Home%20Heating%20Services%20-%20Aspen%20Mountain%20Plumbing.jpgh=400https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671fab9eee5f14950cd9c39f_Service%20Category%20-%20Home%20Heating%20Services%20-%20Aspen%20Mountain%20Plumbing.jpgfit=crop&q=80"
              alt="Home Heating Services"
              width={600} height={420}
              style={{ width: "100%", objectFit: "cover" }}
            />
          </div>

          <div className="section-header center">
            <span className="eyebrow">Our HVAC Services</span>
            <h2>Home Heating Services</h2>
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
