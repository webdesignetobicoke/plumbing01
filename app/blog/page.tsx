import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Toronto Plumbing & HVAC Tips | Crystal Drain & Plumbing Blog",
  description: "Expert plumbing and drain cleaning tips for Toronto GTA homeowners from Crystal Drain & Plumbing.",
};

const featuredPosts = [
  {
    title: "Toronto Water Quality: What Every Homeowner Should Know",
    excerpt: "Understanding Toronto's water system and what it means for your home's plumbing and health. Learn about water hardness and treatment options.",
    img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Toronto+Water",
    href: "#",
  },
  {
    title: "Winter Pipe Freezing Prevention Guide for Toronto Homes",
    excerpt: "Expert tips from Crystal Drain & Plumbing on how to prevent burst pipes during Toronto's harsh winters.",
    img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Winter+Pipes",
    href: "#",
  },
  {
    title: "Drain Cleaning Technology: What's New in Toronto Plumbing",
    excerpt: "Learn about the latest drain cleaning and plumbing repair technology available to Greater Toronto Area homeowners.",
    img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Drain+Technology",
    href: "#",
  },
  {
    title: "Tankless Water Heaters: Toronto Homeowner's Guide",
    excerpt: "Comparing tankless vs traditional water heaters for Toronto homes. Find out which is best for your needs and budget.",
    img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Water+Heaters",
    href: "#",
  },
  {
    title: "Energy Rebates for Toronto Homeowners: Save on Your Plumbing Upgrades",
    excerpt: "Discover available rebates and incentives in Toronto for upgrading to energy-efficient plumbing and HVAC systems.",
    img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Toronto+Rebates",
    href: "#",
  },
  {
    title: "Bathroom Plumbing Renovation Ideas for Toronto Homes",
    excerpt: "Transform your Toronto bathroom with modern plumbing solutions. Ideas for sink installations, fixtures, and layouts.",
    img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Bathroom+Plumbing",
    href: "#",
  },
];

const allPosts = [
  { title: "Toronto Water Quality: What Every Homeowner Should Know", img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Toronto+Water", href: "#", cat: "Plumbing" },
  { title: "Winter Pipe Freezing Prevention Guide for Toronto Homes", img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Winter+Pipes", href: "#", cat: "Plumbing" },
  { title: "Drain Cleaning Technology: What's New in Toronto Plumbing", img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Drain+Tech", href: "#", cat: "Plumbing" },
  { title: "Tankless Water Heaters: Toronto Homeowner's Guide", img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Tankless+WH", href: "#", cat: "HVAC" },
  { title: "Energy Rebates for Toronto Homeowners", img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Rebates", href: "#", cat: "HVAC" },
  { title: "Bathroom Plumbing Renovation Ideas", img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Bathroom", href: "#", cat: "Plumbing" },
  { title: "Kitchen Drain Care & Maintenance", img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Kitchen", href: "#", cat: "Plumbing" },
  { title: "Toronto HVAC System Maintenance Tips", img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=HVAC", href: "#", cat: "HVAC" },
  { title: "Sewer Repair & Replacement in Greater Toronto Area", img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Sewer", href: "#", cat: "Plumbing" },
  { title: "Emergency Plumbing: When to Call Crystal Drain", img: "https://via.placeholder.com/600x400/2B5D4C/FFFFFF?text=Emergency", href: "#", cat: "Plumbing" },
];

export default function BlogPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Crystal Drain & Plumbing</span>
          <h1>The Crystal Drain & Plumbing Blog</h1>
          <p>Expert tips for Toronto GTA homeowners.</p>
        </div>
      </section>

      {/* Featured posts */}
      <section className="section">
        <div className="container">
          <div className="blog-featured" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {featuredPosts.map(post => (
              <Link key={post.href} href={post.href} className="blog-card">
                <div className="blog-card-img">
                  <Image src={post.img} alt={post.title} fill sizes="360px" />
                  <span className="blog-card-tag">Featured</span>
                </div>
                <div className="blog-card-body">
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="blog-card-link">Read more →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All posts */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div className="section-header">
            <h2>All Aspen Mountain Plumbing Blog Articles</h2>
          </div>
          <div className="blog-grid">
            {allPosts.map(post => (
              <Link key={post.href} href={post.href} className="blog-card">
                <div className="blog-card-img">
                  <Image src={post.img} alt={post.title} fill sizes="360px" />
                  <span className="blog-card-tag">{post.cat}</span>
                </div>
                <div className="blog-card-body">
                  <h3>{post.title}</h3>
                  <span className="blog-card-link">Read more →</span>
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
