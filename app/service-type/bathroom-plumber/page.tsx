import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bathroom Plumber Services Toronto | Crystal Drain & Plumbing",
  description: "We provide quality bathroom plumbing services in Toronto GTA. Expert toilet repair, shower installation, sink repair and more from Crystal Drain & Plumbing.",
};

const services = [
  { title: "Toilet Replacement", href: "/service/toilet-replacement", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Toilet Repair", href: "/service/toilet-repair", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Toilet Installation", href: "/service/toilet-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Shower Replacement", href: "/service/shower-replacement", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Shower Repair", href: "/service/shower-repair", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Shower Installation", href: "/service/shower-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Bathroom Sink Replacement", href: "/service/bathroom-sink-replacement", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Bathroom Sink Repair", href: "/service/bathroom-sink-repair", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Bathroom Faucet Installation", href: "/service/bathroom-faucet-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Bathtub Replacement", href: "/service/bathtub-replacement", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Bathtub Repair", href: "/service/bathtub-repair", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Bathtub Installation", href: "/service/bathtub-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
];

export default function BathroomPlumberPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Crystal Drain & Plumbing</span>
          <h1>Bathroom Plumber</h1>
          <p>We provide quality bathroom plumbing services in Toronto GTA. Crystal Drain & Plumbing recognizes the importance of a fully functional bathroom for every homeowner.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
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
