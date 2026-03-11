import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import FAQList from "@/components/FAQList";

// ─── DATA ──────────────────────────────────────────────────────────────────────
const allLocations = [
  { city: "Toronto, ON", zip: "M8X", slug: "toronto-on" },
  { city: "Mississauga, ON", zip: "L4W", slug: "mississauga-on" },
  { city: "Etobicoke, ON", zip: "M9C", slug: "etobicoke-on" },
  { city: "Scarborough, ON", zip: "M1G", slug: "scarborough-on" },
  { city: "North York, ON", zip: "M3J", slug: "north-york-on" },
  { city: "Oakville, ON", zip: "L6H", slug: "oakville-on" },
  { city: "Brampton, ON", zip: "L6V", slug: "brampton-on" },
  { city: "Hamilton, ON", zip: "L8H", slug: "hamilton-on" },
  { city: "Ajax, ON", zip: "L1S", slug: "ajax-on" },
  { city: "Pickering, ON", zip: "L1V", slug: "pickering-on" },
  { city: "Oshawa, ON", zip: "L1G", slug: "oshawa-on" },
  { city: "Whitby, ON", zip: "L1N", slug: "whitby-on" },
  { city: "Burlington, ON", zip: "L7R", slug: "burlington-on" },
  { city: "Richmond Hill, ON", zip: "L4B", slug: "richmond-hill-on" },
  { city: "Newmarket, ON", zip: "L3Y", slug: "newmarket-on" },
];

const plumbingServices = [
  {
    title: "Drain Cleaning",
    desc: "We unclog all types of drains for immediate solutions to drainage issues.",
    cta: "Drain Cleaning Services",
    href: "/service-type/clogged-drains",
    img: "/drain cleaning.jpeg",
  },
  {
    title: "Sewer Repair",
    desc: "Sewer line issues require immediate professional attention and expertise.",
    cta: "Sewer Repair Services",
    href: "/service-type/residential-plumber",
    img: "/sewar repair.jpeg",
  },
  {
    title: "Main Drain",
    desc: "Main drain services for residential and commercial properties in the GTA.",
    cta: "Main Drain Services",
    href: "/service-type/bathroom-plumber",
    img: "/main drain.webp",
  },
  {
    title: "Emergency Plumbing",
    desc: "24/7 emergency plumbing services available when you need us most.",
    cta: "Emergency Services",
    href: "/service-type/kitchen-plumber",
    img: "/emergency plumbing.jpg",
  },
];

const hvacServices = [
  {
    title: "Power Flushing",
    desc: "High-pressure water flushing to clean pipes and remove debris.",
    cta: "Power Flushing Services",
    href: "/service/power-flushing",
    img: "/power flushing.png",
  },
  {
    title: "Commercial Services",
    desc: "Professional drain and plumbing services for commercial properties.",
    cta: "Commercial Services",
    href: "/service/commercial-services",
    img: "/commercial plumbing.jpeg",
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
  { name: "Mike Curtis", location: "Toronto, ON", text: "Very courteous and efficient.", img: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg" },
  { name: "Tami McWhorter", location: "Mississauga, ON", text: "We developed a leak and they were there within 2 hours! He was so nice and did such a wonderful job!", img: "https://images.pexels.com/photos/2733918/pexels-photo-2733918.jpeg" },
  { name: "Tasha Mowrey", location: "Oakville, ON", text: "Very good experience. Didn't push services I didn't need. Will use again if needed.", img: "https://images.pexels.com/photos/2128906/pexels-photo-2128906.jpeg" },
  { name: "Haley Rueb", location: "Toronto, ON", text: "Our plumber with Crystal Drain was very helpful, friendly, and competent. He took care of our plumbing problem, looking at the whole picture, and answered any questions I had.", img: "https://images.pexels.com/photos/2172282/pexels-photo-2172282.jpeg" },
  { name: "Angie Mattocks", location: "Etobicoke, ON", text: "Arrived early, was very thorough and explained everything well. Very knowledgeable. Did everything he could to help. Very nice person.", img: "https://images.pexels.com/photos/3719517/pexels-photo-3719517.jpeg" },
  { name: "Caleb Whetsell", location: "Brampton, ON", text: "Very professional and helpful.", img: "https://images.pexels.com/photos/2128911/pexels-photo-2128911.jpeg" },
];

const articles = [
  { title: "Toronto Water Quality: What Every Homeowner Should Know", excerpt: "Understanding Toronto's water system and what it means for your home's plumbing. Learn about water hardness and treatment options for GTA homes.", img: "https://images.pexels.com/photos/11658940/pexels-photo-11658940.jpeg?w=600&h=400&fit=crop", href: "/blog" },
  { title: "Energy Rebates for Toronto Homeowners: Save on Your Plumbing Upgrades", excerpt: "Discover available rebates and incentives in Toronto for upgrading to energy-efficient plumbing and HVAC systems.", img: "https://images.pexels.com/photos/1029635/pexels-photo-1029635.jpeg?w=600&h=400&fit=crop", href: "/blog" },
  { title: "Winter Pipe Freezing Prevention Guide for Toronto Homes", excerpt: "Expert tips from Crystal Drain & Plumbing on how to prevent burst pipes during Toronto's harsh winters.", img: "https://images.pexels.com/photos/7937299/pexels-photo-7937299.jpeg?w=600&h=400&fit=crop", href: "/blog" },
  { title: "Drain Cleaning Technology: What's New in Toronto Plumbing", excerpt: "Learn about the latest drain cleaning and plumbing repair technology available to Greater Toronto Area homeowners.", img: "https://images.pexels.com/photos/14953886/pexels-photo-14953886.jpeg?w=600&h=400&fit=crop", href: "/blog" },
  { title: "Tankless Water Heaters: Toronto Homeowner's Guide", excerpt: "Comparing tankless vs traditional water heaters for Toronto homes. Find out which is best for your needs and budget.", img: "https://images.pexels.com/photos/7937300/pexels-photo-7937300.jpeg?w=600&h=400&fit=crop", href: "/blog" },
  { title: "Bathroom Plumbing Renovation Ideas for Toronto Homes", excerpt: "Transform your Toronto bathroom with modern plumbing solutions. Ideas for sink installations, fixtures, and layouts.", img: "https://images.pexels.com/photos/271631/pexels-photo-271631.jpeg?w=600&h=400&fit=crop", href: "/blog" },
];

const faqs = [
  { q: "How do I shut off the main water in my home?", a: "The location of the shut-off valve can vary based on the age of the home. In most newer homes, the valve is located in the utility room near your water heater prior to the water meter. If you still can't find it, look for the shut-off valve near your water meter or where the main water line enters your home. Turn the handle clockwise to close it." },
  { q: "Do you have a drain inspection camera?", a: "Yes, we have state-of-the-art drain inspection cameras that allow us to inspect up to 200 feet of your drain line. Our high-resolution cameras provide a clear view of the inside of your pipes, helping us accurately locate and diagnose any issues, such as clogs, leaks, or damage." },
  { q: "Can you service me today?", a: "At Crystal Drain & Plumbing, we understand that plumbing issues can't always wait. That's why we offer a convenient online booking platform that allows you, the homeowner, to schedule service at a time that works best for you. Our online booking system shows up-to-the-minute availability, so you can easily find a slot that fits your schedule. Plus, you have the option to choose the plumber you prefer based on their availability." },
  { q: "How long should my water heater last?", a: "The lifespan of a water heater depends on several factors. Traditional natural gas water heaters can last 6 years or more. Electric water heaters typically last around 8 to 12 years. Tankless water heaters often last more than 20 years. Heat pump water heaters can last 10 to 15 years with proper maintenance." },
  { q: "How quickly can you respond to emergencies?", a: "Crystal Drain & Plumbing offers 24/7 emergency plumbing services to the Greater Toronto Area. Our team can typically respond within hours of your call, depending on current demand and location." },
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
        <div className="hero-bg" style={{ backgroundImage: `url('/hero image.jpg')`, backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed" }} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow animate-up">Plumbing &amp; HVAC in Toronto</span>
          <h1 className="animate-up animate-up-1">
            Drain &amp; <span>Plumbing</span><br />Services in Toronto
          </h1>
          <p className="hero-sub animate-up animate-up-2">
            Expert drain cleaning and plumbing services across the Greater Toronto Area
          </p>

          <div className="hero-rating animate-up animate-up-2">
            <div>
              <div className="company-name">Crystal Drain & Plumbing</div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "2px" }}>
                <div className="stars" style={{ color: "#FFD700" }}>★★★★★</div>
                <span className="score" style={{ color: "#fff", fontWeight: 900, fontSize: "1rem" }}>4.9</span>
                <a href="#reviews" className="reviews" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.8rem" }}>250+ reviews</a>
              </div>
              <div className="service-type">DRAIN &amp; PLUMBING SERVICES</div>
            </div>
          </div>

          <p className="hero-sub animate-up animate-up-2" style={{ marginBottom: "1.5rem" }}>
            At Crystal Drain & Plumbing, we provide fast, professional drain and plumbing services to the GTA with our team of experienced, licensed, technicians.
          </p>

          <div className="hero-btns animate-up animate-up-3">
            <a href="/contact-us" className="btn btn-accent">Schedule Service</a>
            <a href="tel:+16476864566" className="btn btn-outline-white">(647) 686-4566</a>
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
            <span className="eyebrow">Crystal Drain & Plumbing</span>
            <h2>Find Your Local GTA Drain Service</h2>
            <p>With service across the Greater Toronto Area. Please enter your location:</p>
          </div>
          <div className="location-search">
            <input type="text" placeholder="Enter city or postal code..." />
            <button>Search</button>
          </div>
          <div className="locations-grid">
            {allLocations.map(loc => (
              <Link key={loc.slug} href={`/locations/${loc.slug}`} className="location-card">
                <div style={{ fontSize: "1.5rem", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px" }}>
                  📍
                </div>
                <div>
                  <div className="city">{loc.city}</div>
                  <div className="zip">{loc.zip}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BADGES ───────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#e8f3ff", paddingTop: "3rem", paddingBottom: "3rem" }}>
        <div className="container">
          <div className="section-header center" style={{ marginBottom: "3rem" }}>
            <span className="eyebrow">Crystal Drain & Plumbing</span>
            <h2>Trusted certifications & awards</h2>
            <p>Industry-recognized badges and certifications that demonstrate our commitment to quality and customer satisfaction.</p>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(8, 1fr)",
            gap: "1.5rem",
            alignItems: "center"
          }}>
            {[
              { src: "/badges /HomeStars.png", alt: "HomeStars" },
              { src: "/badges /bbb logo.png", alt: "BBB" },
              { src: "/badges /google guaranteed logo.png", alt: "Google Guaranteed" },
              { src: "/badges /trust pilot reviews logo.png", alt: "TrustPilot" },
              { src: "/badges /yelp reviews logo.png", alt: "Yelp" },
              { src: "/badges /baeumler approved logo.png", alt: "Baeumler Approved" },
              { src: "/badges /toronto cash back program logo.png", alt: "Toronto Cash Back" },
              { src: "/badges /wsib cspaat ontario logo.png", alt: "WSIB" },
            ].map((badge, idx) => (
              <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Image src={badge.src} alt={badge.alt} width={80} height={80} style={{ maxWidth: "100%", height: "auto" }} />
              </div>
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
                src="/about us.jpg"
                alt="Crystal Drain & Plumbing team"
                width={600} height={500}
              />
            </div>
            <div>
              <span className="eyebrow">Crystal Drain & Plumbing</span>
              <h2>About Us - Crystal Drain & Plumbing</h2>
              <div className="about-pillars">
                {[
                  { title: "A Passion For Great Service", desc: "It's our passion for great service that drives our team to exceed the expectations of every Toronto GTA homeowner.", num: "1" },
                  { title: "A Customer First Experience", desc: "We prioritize your needs, ensuring a personalized and exceptional experience with each job we service.", num: "2" },
                  { title: "A Commitment To Quality", desc: "Our unwavering dedication to excellence ensures every Toronto homeowner receives reliable, top-quality service every time.", num: "3" },
                ].map(p => (
                  <div key={p.title} className="about-pillar">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "50px", height: "50px", backgroundColor: "var(--primary)", color: "#fff", borderRadius: "50%", fontSize: "1.5rem", fontWeight: "bold", flexShrink: 0 }}>
                      {p.num}
                    </div>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/about-us" className="btn btn-outline-secondary">About Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PLUMBING SERVICES ────────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Crystal Drain & Plumbing</span>
            <h2>Drain & Plumbing Services</h2>
            <p>If there's a plumbing or drain issue in or outside your home, we can fix it. We specialize in professional drain and plumbing services.</p>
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
            <span className="eyebrow">Crystal Drain & Plumbing</span>
            <h2>Additional Services</h2>
            <p>Professional plumbing and drain services for residential and commercial properties.</p>
          </div>
          <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}>
            {hvacServices.map(s => <ServiceCard key={s.href} s={s} />)}
          </div>
        </div>
      </section>

      {/* ── SCHEDULE BANNER ──────────────────────────────────────────────── */}
      <a href="/contact-us" className="schedule-banner">
        <Image
          src="https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/671e9b8e420cf85029140445_Plumbing%20Gold%20Leaf%20Standard%20-%20Aspen%20Mountain%20Plumbing.jpg"
          alt="Schedule Your Service"
          width={1440} height={500}
          style={{ width: "100%", maxHeight: "500px", objectFit: "cover" }}
        />
        <div className="schedule-banner-overlay">
          <div className="schedule-banner-text">
            <span className="eyebrow" style={{ color: "rgba(201,168,76,0.9)", textAlign: "center", display: "block", marginBottom: "0.5rem" }}>Crystal Drain & Plumbing</span>
            <h2>Schedule Your Service</h2>
            <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: "1.5rem" }}>We've simplified the process of scheduling a Crystal Drain & Plumbing expert for your drain and plumbing needs.</p>
            <span className="btn btn-primary">Book Online Now</span>
          </div>
        </div>
      </a>

      {/* ── STATS & BRANDS ───────────────────────────────────────────────── */}
      <section className="section stats-brands">
        <div className="container">
          <div className="section-header center" style={{ marginBottom: "2rem" }}>
            <span className="eyebrow" style={{ color: "rgba(201,168,76,0.85)" }}>Crystal Drain & Plumbing</span>
            <h2 style={{ color: "#fff" }}>We Service Most Plumbing & Drain Brands On The Market</h2>
            <p style={{ color: "rgba(255,255,255,0.6)" }}>Discover the trusted brands Crystal Drain & Plumbing services and our service achievements over the years.</p>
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
                <div className="stat-value" style={{ color: "rgba(201,168,76,0.9)", fontWeight: 900, fontSize: "2.5rem" }}>{s.value}</div>
                <div className="stat-label" style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.95rem" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────────────────────── */}
      <section className="section" id="reviews">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">Crystal Drain & Plumbing</span>
            <h2>Crystal Drain & Plumbing Service Reviews</h2>
            <p>Read what homeowners are saying about Crystal Drain & Plumbing's exceptional service and reliability.</p>
          </div>
          <div className="reviews-grid">
            {reviews.map(r => (
              <div key={r.name} className="review-card">
                <Stars />
                <p className="review-text">&ldquo;{r.text}&rdquo;</p>
                <div className="review-author">
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "var(--primary)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "0.9rem", flexShrink: 0 }}>
                    {r.name.split(" ").map(n => n[0]).join("")}
                  </div>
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
              <span className="eyebrow">Crystal Drain & Plumbing</span>
              <h2>Our Latest Articles</h2>
              <p>Check out Crystal Drain & Plumbing's up-to-date content on all things drain cleaning and plumbing services.</p>
            </div>
            <Link href="/blog" className="btn btn-outline-secondary" style={{ flexShrink: 0 }}>Our Blog</Link>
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
            <span className="eyebrow">Crystal Drain & Plumbing</span>
            <h2>Frequently Asked Questions</h2>
            <p>Our FAQ section helps you find answers to common plumbing questions quickly and easily.</p>
          </div>
          <FAQList faqs={faqs} />
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <p style={{ color: "var(--text-mid)", marginBottom: "1rem", fontWeight: 700 }}>Still have questions?</p>
            <p style={{ color: "var(--text-mid)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>Feel free to reach out to Crystal Drain & Plumbing.</p>
            <Link href="/contact-us" className="btn btn-primary">Contact Us</Link>
          </div>
        </div>
      </section>

      <GoldLeafCTA />
      <Footer />
    </>
  );
}
