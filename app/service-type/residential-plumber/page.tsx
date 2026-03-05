import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Residential Plumbing Services Wyoming | Crystal Drain & Plumbing",
  description: "Complete residential plumbing solutions for Wyoming homes. Expert water heater services, pipe repairs & water line installations. Serving Rock Springs, Cheyenne & beyond.",
};

const services = [
  { title: "Water Line Repair", href: "/service/water-line-repair", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc60c2ed2ebb4449487ec3_8jHmVLV1UdvMEu-AvyEPqXEma0_7BTXixnuJynlu2is.jpeg" },
  { title: "Water Line Installation", href: "/service/water-line-installation", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5ffb6817589a11693410_CpDu0vKRYhfsZBP9tcocM_4Vk--LtRu4nrUQgpaCqkQ.jpeg" },
  { title: "Water Leak Detection", href: "/service/water-leak-detection", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Water Heater Replacement", href: "/service/water-heater-replacement", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc60b8a3f368537fbf6344_nvN2b-7n65wA2Y5Jy-VRaC3A7_J3khaONo9OdaQ2Tb8.jpeg" },
  { title: "Water Heater Repair", href: "/service/water-heater-repair", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc60b5bab19697665aa3a9_VefWhne6pcX2LyHRYjsNMU3GNm8dKJxDk82v9xoAD_w.jpeg" },
  { title: "Water Heater Installation", href: "/service/water-heater-installation", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc60b104e108d1244cdf37_72Z7jmwniQXZX9hvWyUqPlb680pBo5Fba4DA_YC1ncc.png" },
  { title: "Water Filtration Installation", href: "/service/water-filtration-installation", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc60ad04e108d1244cdb90_p9FZR8IpmffzP67MZiW_Hv6A786x0MuCHDHMZEnr48Y.jpeg" },
  { title: "Tankless Water Heater Replacement", href: "/service/tankless-water-heater-replacement", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Tankless Water Heater Repair", href: "/service/tankless-water-heater-repair", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Tankless Water Heater Maintenance", href: "/service/tankless-water-heater-maintenance", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Tankless Water Heater Installation", href: "/service/tankless-water-heater-installation", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Sewer Pump Replacement", href: "/service/sewer-pump-replacement", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Sewer Pump Repair", href: "/service/sewer-pump-repair", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Sewer Pump Installation", href: "/service/sewer-pump-installation", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Sewer Line Replacement", href: "/service/sewer-line-replacement", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5ffb6817589a11693410_CpDu0vKRYhfsZBP9tcocM_4Vk--LtRu4nrUQgpaCqkQ.jpeg" },
  { title: "Sewer Line Repair", href: "/service/sewer-line-repair", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc60632a25483e73144e03_Vtj_zf9dKOckJBSkLx80ugMHN5ru9_dPtK8oQRW-wxQ.jpeg" },
  { title: "Sewer Line Installation", href: "/service/sewer-line-installation", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Sewer Cleaning", href: "/service/sewer-cleaning", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Plumbing Winterization Service", href: "/service/plumbing-winterization-service", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Pipe Coating Services", href: "/service/pipe-coating-services", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc60527e63e518b54d530a_5JKBvvkzdnftw898EYnCe-ociU_9dVciNPgO3HvOt3Y.jpeg" },
  { title: "Outdoor Spigot Replacement", href: "/service/outdoor-spigot-replacement", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Outdoor Spigot Repair", href: "/service/outdoor-spigot-repair", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc604a96a52fddf0c287b5_AEZdW6GAUL3xYlwcCq7SmLX_5_qheRYXpruXnwWSP5Q.jpeg" },
  { title: "Outdoor Spigot Installation", href: "/service/outdoor-spigot-installation", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Leak Detection Service", href: "/service/leak-detection", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc6044dd3e3e68f4250c67_b4IKK17jSs5yOiVuLUERFcJ74cmy3sG73GaB7x_gvRI.jpeg" },
  { title: "Gas Line Replacement", href: "/service/gas-line-replacement", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Gas Line Repair", href: "/service/gas-line-repair", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5ffb6817589a11693410_CpDu0vKRYhfsZBP9tcocM_4Vk--LtRu4nrUQgpaCqkQ.jpeg" },
  { title: "Gas Line Installation", href: "/service/gas-line-installation", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc601eb032af360f102653_IrOLlxn1lLZxyS1Av8BNOvIP_Z4bO3OiAmHI2n06NIA.jpeg" },
  { title: "Gas Fireplace Installation", href: "/service/gas-fireplace-installation", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc601b8280398b5c21ca58_LikN3wctQ46akbJ511RBPSLeH2_KshqCDgI3FK_fFqM.jpeg" },
  { title: "Garbage Disposal Replacement", href: "/service/garbage-disposal-replacement", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Floor Drain Cleaning", href: "/service/floor-drain-cleaning", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc6005f413258b329ae7d7_k86O_G7TNFDdC_ma5WVjNVqlfiSIZD4rqlVM.jpeg" },
  { title: "Faucet Repair", href: "/service/faucet-repair", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Faucet Installation", href: "/service/faucet-installation", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5feb0f037871fd01b440_ujTpC3J8qFnfl8t_FCHhU0g5dAUfNf_aAsoZq2EEduA.jpeg" },
  { title: "Dishwasher Replacement", href: "/service/dishwasher-replacement", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5ff5548041b53d4a054d_PLzMEJcdBCghWc9XKQ-QcUXsXB3-8DT8k-O7hGxYIJE.jpeg" },
  { title: "Burst Pipe Repair", href: "/service/burst-pipe-repair", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5fe57e63e518b54cd005_6-oJMeOF2fIjrFT24x6S6xkhjQZqca-KSmL3Prbc-5w.jpeg" },
  { title: "Basic Plumbing Inspection", href: "/service/basic-plumbing-inspection", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/66fc5fc55d1f6ff2fb2d151a_zt4RBYV2V3aR0Mnh6IYnGEQYkdg7YP3mH8kP4_CCSc0.jpeg" },
];

export default function ResidentialPlumberPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Crystal Drain & Plumbing</span>
          <h1>Residential Plumber</h1>
          <p>Welcome to the Residential Plumber section of Crystal Drain & Plumbing. Here, you&apos;ll find expert solutions tailored for your home&apos;s plumbing needs.</p>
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
