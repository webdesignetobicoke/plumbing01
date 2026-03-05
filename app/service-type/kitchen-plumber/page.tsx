import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kitchen Plumber Services Wyoming | Crystal Drain & Plumbing",
  description: "Need a licensed plumber to add value to your kitchen? Crystal Drain & Plumbing offers complete kitchen plumbing solutions across Wyoming.",
};

const services = [
  { title: "Kitchen Sink Replacement", href: "/service/kitchen-sink-replacement", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Kitchen Sink Repair", href: "/service/kitchen-sink-repair", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Kitchen Faucet Installation", href: "/service/kitchen-faucet-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Kitchen Faucet Repair", href: "/service/kitchen-faucet-repair", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Garbage Disposal Installation", href: "/service/garbage-disposal-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Garbage Disposal Replacement", href: "/service/garbage-disposal-replacement", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
  { title: "Dishwasher Installation", href: "/service/dishwasher-installation", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5ff5548041b53d4a054d_PLzMEJcdBCghWc9XKQ-QcUXsXB3-8DT8k-O7hGxYIJE.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5ff5548041b53d4a054d_PLzMEJcdBCghWc9XKQ-QcUXsXB3-8DT8k-O7hGxYIJE.jpegfit=crop&q=80" },
  { title: "Dishwasher Replacement", href: "/service/dishwasher-replacement", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5ff5548041b53d4a054d_PLzMEJcdBCghWc9XKQ-QcUXsXB3-8DT8k-O7hGxYIJE.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5ff5548041b53d4a054d_PLzMEJcdBCghWc9XKQ-QcUXsXB3-8DT8k-O7hGxYIJE.jpegfit=crop&q=80" },
  { title: "Kitchen Drain Cleaning", href: "/service/kitchen-drain-cleaning", img: "https://via.placeholder.com/800x400/2B5D4C/FFFFFF?text=Plumbing+Service?w=600https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegh=400https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpegfit=crop&q=80" },
];

export default function KitchenPlumberPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Crystal Drain & Plumbing</span>
          <h1>Kitchen Plumber</h1>
          <p>Need a licensed plumber to add value to your kitchen? The kitchen, the heart of every home, deserves an impeccable plumbing system. From fixing leaky faucets to installing state-of-the-art fixtures, our expert team ensures your kitchen plumbing runs flawlessly.</p>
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
