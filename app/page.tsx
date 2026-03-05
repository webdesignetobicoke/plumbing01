import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import FAQList from "@/components/FAQList";

const LOGO_ICON = "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/66fbf75c886a41af6a6fe72d_Group%203.png";

// ─── DATA ──────────────────────────────────────────────────────────────────────
const allLocations = [
  { city: "Rock Springs, WY", zip: "82901, 82902, 82942", slug: "rock-springs-wy" },
  { city: "Green River, WY", zip: "82935", slug: "green-river-wy" },
  { city: "Cheyenne, WY", zip: "82001, 82009, 82007, 82005", slug: "cheyenne-wy" },
  { city: "Kemmerer, WY", zip: "83101, 83121", slug: "kemmerer-wy" },
  { city: "Laramie, WY", zip: "82070, 82072, 82073", slug: "laramie-wy" },
  { city: "Lyman, WY", zip: "82937", slug: "lyman-wy" },
  { city: "Mountain View, WY", zip: "82939", slug: "mountain-view-wy" },
  { city: "Evanston, WY", zip: "82930", slug: "evanston-wy" },
  { city: "Reliance, WY", zip: "82943, 82901", slug: "reliance-wy" },
  { city: "Marbleton, WY", zip: "83113", slug: "marbleton-wy" },
  { city: "Farson, WY", zip: "82932", slug: "farson-wy" },
  { city: "Pine Bluffs, WY", zip: "82082", slug: "pine-bluffs-wy" },
  { city: "Superior, WY", zip: "82945", slug: "superior-wy" },
  { city: "Eden, WY", zip: "82932", slug: "eden-wy" },
  { city: "Diamondville, WY", zip: "83116", slug: "diamondville-wy" },
  { city: "Frontier, WY", zip: "83121", slug: "frontier-wy" },
  { city: "Opal, WY", zip: "83124", slug: "opal-wy" },
  { city: "Jamestown, WY", zip: "82935", slug: "jamestown-wy" },
  { city: "Wamsutter, WY", zip: "82336", slug: "wamsutter-wy" },
  { city: "Point of Rocks, WY", zip: "82942", slug: "point-of-rocks-wy" },
  { city: "LaBarge, WY", zip: "83123", slug: "labarge-wy" },
  { city: "Granger, WY", zip: "82934", slug: "granger-wy" },
  { city: "McKinnon, WY", zip: "82935", slug: "mckinnon-wy" },
  { city: "Lonetree, WY", zip: "82936", slug: "lonetree-wy" },
  { city: "Robertson, WY", zip: "82944", slug: "robertson-wy" },
  { city: "Ft. Bridger, WY", zip: "82933", slug: "ft-bridger-wy" },
  { city: "Big Piney, WY", zip: "83113", slug: "big-piney-wy" },
  { city: "Rawlins, WY", zip: "82301", slug: "rawlins-wy" },
];

const plumbingServices = [
  {
    title: "Clogged Drains",
    desc: "Common plumbing issue for homeowners are clogged drains.",
    cta: "Clogged Drain Services",
    href: "/service-type/clogged-drains",
    img: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671ed218b6f7a79d7cfbd575_Service%20Category%20-%20Clogged%20Drains%20-%20Aspen%20Mountain%20Plumbing.jpg",
  },
  {
    title: "Residential Plumber",
    desc: "Check out our wide-array of residential plumber services.",
    cta: "General Plumber Services",
    href: "/service-type/residential-plumber",
    img: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671fa5cba89e547b3bd8324e_Service%20Category%20-%20Residential%20Plumber%20-%20Aspen%20Mountain%20Plumbing.jpg",
  },
  {
    title: "Bathroom Plumber",
    desc: "We provide quality bathroom plumbing services in Wyoming.",
    cta: "Bathroom Plumber Services",
    href: "/service-type/bathroom-plumber",
    img: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671fa5a05f5f17c9b7f15d5b_Service%20Category%20-%20Bathroom%20Plumber%20-%20Aspen%20Mountain%20Plumbing.jpg",
  },
  {
    title: "Kitchen Plumber",
    desc: "Need a licensed plumber to add value to your kitchen?",
    cta: "Kitchen Plumber Services",
    href: "/service-type/kitchen-plumber",
    img: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671fa69ffde55d0fe1725028_Service%20Category%20-%20Kitchen%20Plumber%20-%20Aspen%20Mountain%20Plumbing.jpg",
  },
];

const hvacServices = [
  {
    title: "Home Heating",
    desc: "Aspen Mountain Plumbing offers reliable and efficient home heating services to ensure your home-comfort throughout the winter.",
    cta: "Home Heating Services",
    href: "/service-type/home-heating",
    img: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671fab9eee5f14950cd9c39f_Service%20Category%20-%20Home%20Heating%20Services%20-%20Aspen%20Mountain%20Plumbing.jpg",
  },
  {
    title: "Air Conditioning",
    desc: "Aspen Mountain Plumbing provides reliable and efficient air conditioning services to maximize comfort throughout the summer.",
    cta: "Air Conditioning Services",
    href: "/service-type/air-conditioning",
    img: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671faea4d94004a34722f5de_Service%20Category%20-%20Air%20Condistioner%20Services%20-%20Aspen%20Mountain%20Plumbing.jpg",
  },
];

const brands = [
  { name: "Toto", src: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671eabc651a636515fdd47b5_619682f0ca86cb0b5f8c66e5_Toto%2520Plumbing%2520Brand%2520Logo-p-2000.jpg" },
  { name: "Moen", src: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671eabc90923ab93604195eb_619682f0ca86cbf09e8c66ed_Moen%2520Plumbing%2520Brand%2520Logo-p-2000.jpg" },
  { name: "Kohler", src: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671eabced6db6b63e9ef6fc3_619682f0ca86cb59648c66f4_Kohler%20Plumbing%20Brand%20Logo.jpg" },
  { name: "Rheem", src: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671eabd02f9e377b98d2aa7e_619682f0ca86cbf8f68c66f9_fc2186e0279f863381b6c5e60f1f3dee.png" },
  { name: "Watts", src: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671eabd3ff2e27e86cadcf19_619682f0ca86cbc3098c6704_logo-f9ac6595b799acfb4432dce93e91d7749bff6db5d6e2a2fc7fe81b6f07813bbb.png" },
  { name: "Bradford White", src: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671eabd47ceef04e6cb3f6ef_619682f0ca86cb50be8c6706_bradford-white.png" },
  { name: "HALO", src: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671eabd672d463d63bb9e98d_619682f0ca86cb6e548c670a_HALO%20Brand%20Logo.png" },
  { name: "Wolverine Brass", src: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671eabd8997520a67a7c94da_63bdb42cbbee642db9efa4f6_Wolverine%20Brass%20Logo.png" },
  { name: "Gerber", src: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671eac0b6557e857761845fd_619682f0ca86cb83b58c66ff_Gerber%20Plumbing%20Brand%20Logo.jpg" },
  { name: "American Standard", src: "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671eabdca5f1a82b0c159ca3_619682f0ca86cbe8578c670e_american-standard-logo.svg" },
];

const reviews = [
  { name: "Mike Curtis", location: "Green River, WY", text: "Very courteous and efficient.", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672035eb6c795aa59bedd64d_HQb297NrdxzXS-oOPeLV_31vI7qMHzDNRh-24mV5BPs.png" },
  { name: "Tami McWhorter", location: "Rock Springs, WY", text: "We developed a leak and they were there within 2 hours! He was so nice and did such a wonderful job!", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/67203617902bd8bbd99dda13_ucQL_An8TBD9yngYxR8aySk_8lA1BGYpoL7FUmv3M_M.png" },
  { name: "Tasha Mowrey", location: "Cheyenne, WY", text: "Very good experience. Didn't push services I didn't need. Will use again if needed.", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672036966c795aa59beea29e_Mp66dplYgcanJsnXOIFMzdCTIz-dprOr1MtyjOleXME.png" },
  { name: "Haley Rueb", location: "Cheyenne, WY", text: "Our plumber with Aspen Mountain was very helpful, friendly, and competent. He took care of our plumbing problem, looking at the whole picture, and answered any questions I had.", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/67203671cad6e140f5869e14_mLylXclslTJrB2Usfij-57glgwcG3CRYHQup1_2VVTc.png" },
  { name: "Angie Mattocks", location: "Green River, WY", text: "Arrived early, was very thorough and explained everything well. Very knowledgeable. Did everything he could to help. Very nice person.", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672035fe4dccbca0b3768359_zYacJUbZNmpcPJHnYJgoSGi3l0KWA0o2MKhDghAP_xk.png" },
  { name: "Caleb Whetsell", location: "Cheyenne, WY", text: "Travis was very professional and helpful.", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/672036a77940c8c64cf4222d_UuvbIuun2Quoxl6kGBMK-pnm9BL8OROya5ki_oFQrbU.png" },
];

const articles = [
  { title: "Western Wyoming Community College Welcomes Aspen Mountain Plumbing", excerpt: "Western Wyoming Community College invites Lance Ball to share insights about the plumbing industry and encourage students to pursue careers in skilled trades.", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6e5d6d5be8ad29c6cce_ibOjsk2qIVx3xnlW55kduEuQ5MH0Ee_fV9tIl-rFZtw.jpeg", href: "/article/western-wyoming-community-college-welcomes-aspen-mountain-plumbing" },
  { title: "Guide: Dominion Energy's Wyoming Plumbing Rebates", excerpt: "Did you know that upgrading to an energy-efficient water heater can save you money on your utility bills AND qualify you for rebates from Dominion Energy?", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6cb21e9f78ec54d2474_nAiTUNw8YoQVOKXqM5lP9UNsVFz7L4EZR10nJSEGbu4.jpeg", href: "/article/guide-dominion-energys-wyoming-plumbing-rebates" },
  { title: "The Water in Cheyenne, WY: A Plumber's look at its History, Hardness, and Your Health", excerpt: "Tracing Cheyenne's water history from its frontier origins to modern infrastructure, explaining local water quality challenges like hardness and seasonal variations.", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/68a34377a8cfd2968f747389_Aspen%20Mountain%20Plumbing%20Cheyenne%20WY%20near%20the%20water%20towers%20perched%20atop%20Storey%20Boulevard.jpg", href: "/article/the-water-in-cheyenne-wy" },
  { title: "Heat Transfer vs. Heat Retention in Your Wyoming Home", excerpt: "Discover how heat transfer and retention work together in your Wyoming home heating system. Learn practical tips for maintaining comfort while managing energy costs.", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/67d02d52a8bd4ac3c3e7772e_heat-transfer-vs-heat-retention-wyoming-home-heating-guide.jpg", href: "/article/heat-transfer-vs-heat-retention-wyoming-home-heating-guide" },
  { title: "Sweetwater County Homeowner's Guide to Home Heating", excerpt: "Aspen Mountain Plumbing's Home Heating guide will help you make informed decisions for your home.", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/6786d19bd74dff5ba3701676_Sweetwater%20County%20Wyoming%20Home%20Heating%20Guide.jpg", href: "/article/everything-you-need-to-know-about-home-heating" },
  { title: "[VIDEO] GAME CHANGING Drain Repair Technology", excerpt: "Aspen Mountain Plumbing is bringing new game-changing technology to Southwest Wyoming homeowners in need of a repair for a broken drain pipe.", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/67abf9a20a10097455968158_GAME%20CHANGING%20Drain%20Repair%20Technology%20From%20Aspen%20Mountain%20Plumbing.jpg", href: "/article/video-game-changing-drain-repair-technology" },
];

const faqs = [
  { q: "How do I shut off the main water in my home?", a: "The location of the shut-off valve can vary based on the age of the home. In most newer homes, the valve is located in the utility room near your water heater prior to the water meter. If you still can't find it, look for the shut-off valve near your water meter or where the main water line enters your home. Turn the handle clockwise to close it." },
  { q: "Do you have a drain inspection camera?", a: "Yes, we have state-of-the-art drain inspection cameras that allow us to inspect up to 200 feet of your drain line. Our high-resolution cameras provide a clear view of the inside of your pipes, helping us accurately locate and diagnose any issues, such as clogs, leaks, or damage." },
  { q: "Can you service me today?", a: "At Aspen Mountain Plumbing, we understand that plumbing issues can't always wait. That's why we offer a convenient online booking platform that allows you, the homeowner, to schedule service at a time that works best for you. Our online booking system shows up-to-the-minute availability, so you can easily find a slot that fits your schedule. Plus, you have the option to choose the plumber you prefer based on their availability." },
  { q: "How long should my water heater last?", a: "The lifespan of a water heater depends on several factors. Traditional natural gas water heaters can last 6 years or more. Electric water heaters typically last around 8 to 12 years. Tankless water heaters often last more than 20 years. Heat pump water heaters can last 10 to 15 years with proper maintenance." },
  { q: "Do you service HVAC units?", a: "Aspen Mountain Plumbing is now certified to work on all types of home heating and cooling units. Our team of skilled technicians has undergone extensive training to diagnose, repair, and maintain a wide range of HVAC systems, including traditional furnaces and air conditioners, heat pumps, and ductless mini-split systems. *HVAC services not available in Albany County & Laramie County." },
];

function Stars() {
  return (
    <div className="review-stars">
      {[...Array(5)].map((_, i) => <span key={i} className="review-star">★</span>)}
    </div>
  );
}

function ServiceCard({ s }: { s: typeof plumbingServices[0] }) {
  return (
    <Link href={s.href} className="service-card">
      <div className="service-card-img">
        <Image src={s.img} alt={s.title} fill sizes="(max-width:768px) 100vw, 300px" />
      </div>
      <div className="service-card-body">
        <h3>{s.title}</h3>
        <p>{s.desc}</p>
        <span className="service-card-link">{s.cta} →</span>
      </div>
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url('https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/66fb09de4af2a0886ed8bd4a_Plumbers%20in%20Wyoming%20-%20Aspen%20Mountain%20Plumbing.jpg')` }} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow animate-up">Plumbing &amp; HVAC in Wyoming</span>
          <h1 className="animate-up animate-up-1">
            Plumbers &amp; <span>HVAC</span><br />in Wyoming
          </h1>
          <p className="hero-sub animate-up animate-up-2">
            plumbing and HVAC services across the state of Wyoming
          </p>

          <div className="hero-rating animate-up animate-up-2">
            <div>
              <div className="company-name">Aspen Mountain Plumbing</div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "2px" }}>
                <div className="stars">★★★★★</div>
                <span className="score" style={{ color: "#fff", fontWeight: 900, fontSize: "1rem" }}>4.6</span>
                <a href="#reviews" className="reviews" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.8rem" }}>476 reviews</a>
              </div>
              <div className="service-type">PLUMBING &amp; Heating &amp; AC SERVICES</div>
            </div>
          </div>

          <p className="hero-sub animate-up animate-up-2" style={{ marginBottom: "1.5rem" }}>
            At Aspen Mountain Plumbing, we make sure that Wyoming residents receive the best plumbing service from our team of experienced, licensed, plumbing technicians.
          </p>

          <div className="hero-btns animate-up animate-up-3">
            <a href="https://booking.aspenmtnplumbing.com" className="btn btn-gold">Schedule Service</a>
            <a href="tel:+18332697794" className="btn btn-outline-white">(833) 269-7794</a>
          </div>
        </div>
        <div className="wave-bottom">
          <svg viewBox="0 0 1440 48" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: "100%", height: "48px" }}>
            <path d="M0,48 C480,0 960,0 1440,48 L1440,48 L0,48 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* ── LOCATION FINDER ──────────────────────────────────────────────── */}
      <section className="section location-finder">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Aspen Mountain Plumbing</span>
            <h2>Find Your Local Wyoming Plumber &amp; HVAC Service</h2>
            <p>With service across the great state of Wyoming. Please enter your location:</p>
          </div>
          <div className="location-search">
            <input type="text" placeholder="Enter city or zip code..." />
            <button>Search</button>
          </div>
          <div className="locations-grid">
            {allLocations.map(loc => (
              <Link key={loc.slug} href={`/locations/${loc.slug}`} className="location-card">
                <Image src={LOGO_ICON} alt="" width={26} height={26} />
                <div>
                  <div className="city">{loc.city}</div>
                  <div className="zip">{loc.zip}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section className="section about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrap">
              <Image
                src="https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/66fbf4890b436aab0c972466_Aspen%20Mountain%20Plumbing%20Family%20Owned%20Plumbing%20Service%20Company%20In%20Wyoming.jpg"
                alt="Aspen Mountain Plumbing family"
                width={600} height={500}
              />
            </div>
            <div>
              <span className="eyebrow">Aspen Mountain Plumbing</span>
              <h2>About Us - Aspen Mountain Plumbing</h2>
              <div className="about-pillars">
                {[
                  { title: "A Passion For Great Service", desc: "It's our passion for great service that drives our team to exceed the expectations of every Wyoming homeowner." },
                  { title: "A Customer First Experience", desc: "We prioritize your needs, ensuring a personalized and exceptional experience with each job we service." },
                  { title: "A Commitment To Quality", desc: "Our unwavering dedication to excellence ensures Wyoming homeowner receives reliable, top-quality service every time." },
                ].map(p => (
                  <div key={p.title} className="about-pillar">
                    <Image src={LOGO_ICON} alt="" width={32} height={32} />
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/about-us" className="btn btn-outline-forest">About Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PLUMBING SERVICES ────────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Aspen Mountain Plumbing</span>
            <h2>Plumbing Services</h2>
            <p>If there&apos;s a plumbing issue in or outside your home, we can fix it. We specialize in residential plumbing.</p>
          </div>
          <div className="services-grid">
            {plumbingServices.map(s => <ServiceCard key={s.href} s={s} />)}
          </div>
        </div>
      </section>

      {/* ── HVAC SERVICES ────────────────────────────────────────────────── */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Aspen Mountain Plumbing</span>
            <h2>HVAC Services</h2>
            <p>Now offering reliable and efficient HVAC services, with expert installation, maintenance, and repair services.</p>
            <p style={{ fontSize: "0.78rem", color: "var(--text-light)", marginTop: "0.5rem" }}>*HVAC services not available in Albany County &amp; Laramie County</p>
          </div>
          <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}>
            {hvacServices.map(s => <ServiceCard key={s.href} s={s} />)}
          </div>
        </div>
      </section>

      {/* ── SCHEDULE BANNER ──────────────────────────────────────────────── */}
      <a href="https://booking.aspenmtnplumbing.com" className="schedule-banner">
        <Image
          src="https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671e9b8e420cf85029140445_Plumbing%20Gold%20Leaf%20Standard%20-%20Aspen%20Mountain%20Plumbing.jpg"
          alt="Schedule Your Service"
          width={1440} height={500}
          style={{ width: "100%", maxHeight: "500px", objectFit: "cover" }}
        />
        <div className="schedule-banner-overlay">
          <div className="schedule-banner-text">
            <span className="eyebrow" style={{ color: "rgba(201,168,76,0.9)", textAlign: "center", display: "block", marginBottom: "0.5rem" }}>Aspen Mountain Plumbing</span>
            <h2>Schedule Your Service</h2>
            <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: "1.5rem" }}>We&apos;ve simplified the process of scheduling an Aspen Mountain Plumbing expert for our residential plumbing services and HVAC services.</p>
            <span className="btn btn-gold">Book Online Now</span>
          </div>
        </div>
      </a>

      {/* ── STATS & BRANDS ───────────────────────────────────────────────── */}
      <section className="section stats-brands">
        <div className="container">
          <div className="section-header center" style={{ marginBottom: "2rem" }}>
            <span className="eyebrow" style={{ color: "rgba(201,168,76,0.85)" }}>Aspen Mountain Plumbing</span>
            <h2 style={{ color: "#fff" }}>We Service Most Plumbing &amp; HVAC Brands On The Market</h2>
            <p style={{ color: "rgba(255,255,255,0.6)" }}>Discover the trusted brands Aspen Mountain Plumbing services and explore our service achievements over the years.</p>
          </div>

          {/* Brand scroll */}
          <div className="brands-strip">
            <div className="brands-track">
              {[...brands, ...brands].map((b, i) => (
                <div key={i} className="brand-item">
                  <Image src={b.src} alt={b.name} width={120} height={40} />
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            {[
              { value: "10+", label: "Years in Business" },
              { value: "12K+", label: "Completed Service Calls" },
              { value: "28", label: "Service Areas" },
              { value: "100%", label: "Customer Satisfaction" },
            ].map(s => (
              <div key={s.label} className="stat-item">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────────────────────── */}
      <section className="section" id="reviews">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Aspen Mountain Plumbing</span>
            <h2>Aspen Mountain Plumbing Service Reviews</h2>
            <p>Read what homeowners are saying about Aspen Mountain Plumbing&apos;s exceptional service and reliability.</p>
          </div>
          <div className="reviews-grid">
            {reviews.map(r => (
              <div key={r.name} className="review-card">
                <Stars />
                <p className="review-text">&ldquo;{r.text}&rdquo;</p>
                <div className="review-author">
                  <Image src={r.img} alt={r.name} width={40} height={40} style={{ borderRadius: "50%", objectFit: "cover" }} />
                  <div>
                    <div className="review-name">{r.name}</div>
                    <div className="review-location">{r.location} · Google</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG ─────────────────────────────────────────────────────────── */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div className="section-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <span className="eyebrow">Aspen Mountain Plumbing</span>
              <h2>Our Latest Articles</h2>
              <p>Check out Aspen Mountain Plumbing&apos;s up-to-date content on all things plumbing and HVAC, featuring our latest blog post articles.</p>
            </div>
            <Link href="/blog" className="btn btn-outline-forest" style={{ flexShrink: 0 }}>Our Blog</Link>
          </div>
          <div className="blog-grid">
            {articles.map(a => (
              <Link key={a.href} href={a.href} className="blog-card">
                <div className="blog-card-img">
                  <Image src={a.img} alt={a.title} fill sizes="(max-width:768px) 100vw, 360px" />
                </div>
                <div className="blog-card-body">
                  <h3>{a.title}</h3>
                  <p>{a.excerpt}</p>
                  <span className="blog-card-link">Full Article →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Aspen Mountain Plumbing</span>
            <h2>Frequently Asked Questions</h2>
            <p>Our FAQ section helps you find answers to common plumbing questions quickly and easily.</p>
          </div>
          <FAQList faqs={faqs} />
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <p style={{ color: "var(--text-mid)", marginBottom: "1rem", fontWeight: 700 }}>Still have questions?</p>
            <p style={{ color: "var(--text-mid)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>Feel free to reach out to Aspen Mountain Plumbing.</p>
            <Link href="/contact-us" className="btn btn-gold">Contact Us</Link>
          </div>
        </div>
      </section>

      <GoldLeafCTA />
      <Footer />
    </>
  );
}
