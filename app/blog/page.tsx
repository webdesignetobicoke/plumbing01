import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoldLeafCTA from "@/components/GoldLeafCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plumbing & HVAC Tips | Aspen Mountain Plumbing Wyoming Blog",
  description: "Expert tips for Wyoming homeowners from the Aspen Mountain Plumbing blog.",
};

const featuredPosts = [
  {
    title: "The Water in Cheyenne, WY: A Plumber's look at its History, Hardness, and Your Health",
    excerpt: "Tracing Cheyenne's water history from its frontier origins to modern infrastructure, explaining local water quality challenges like hardness and seasonal variations.",
    img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/68a34377a8cfd2968f747389_Aspen%20Mountain%20Plumbing%20Cheyenne%20WY%20near%20the%20water%20towers%20perched%20atop%20Storey%20Boulevard.jpg",
    href: "/article/the-water-in-cheyenne-wy",
  },
  {
    title: "Heat Transfer vs. Heat Retention in Your Wyoming Home",
    excerpt: "Discover how heat transfer and retention work together in your Wyoming home heating system. Learn practical tips for maintaining comfort while managing energy costs in Sweetwater County's challenging climate.",
    img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/67d02d52a8bd4ac3c3e7772e_heat-transfer-vs-heat-retention-wyoming-home-heating-guide.jpg",
    href: "/article/heat-transfer-vs-heat-retention-wyoming-home-heating-guide",
  },
  {
    title: "[VIDEO] GAME CHANGING Drain Repair Technology From Aspen Mountain Plumbing",
    excerpt: "Aspen Mountain Plumbing is bringing new game-changing technology to Southwest Wyoming homeowners in need of a repair for a broken drain pipe.",
    img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/67abf9a20a10097455968158_GAME%20CHANGING%20Drain%20Repair%20Technology%20From%20Aspen%20Mountain%20Plumbing.jpg",
    href: "/article/video-game-changing-drain-repair-technology",
  },
  {
    title: "Sweetwater County Homeowner's Guide to Home Heating",
    excerpt: "Aspen Mountain Plumbing's Home Heating guide will help you make informed decisions for your home.",
    img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/6786d19bd74dff5ba3701676_Sweetwater%20County%20Wyoming%20Home%20Heating%20Guide.jpg",
    href: "/article/everything-you-need-to-know-about-home-heating",
  },
  {
    title: "FOX ABC Wyoming Feature: Prevent Frozen Pipes In Cheyenne, Wyoming",
    excerpt: "Travis James of Aspen Mountain Plumbing Cheyenne, WY's recent segment on FOX/ABC News highlighted the top ways to keep pipes from freezing in Cheyenne's harsh winter weather.",
    img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/677f2011eece02326ca8c664_How%20to%20prevent%20frozen%20pipes%20during%20freezing%20temperatures%20-%20Aspen%20Mountain%20Plumbing.jpg",
    href: "/article/fox-abc-wyoming-feature-prevent-frozen-pipes",
  },
  {
    title: "Western Wyoming Community College Welcomes Aspen Mountain Plumbing",
    excerpt: "Western Wyoming Community College invites Lance Ball to share insights about the plumbing industry and encourage students to pursue careers in skilled trades.",
    img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6e5d6d5be8ad29c6cce_ibOjsk2qIVx3xnlW55kduEuQ5MH0Ee_fV9tIl-rFZtw.jpeg",
    href: "/article/western-wyoming-community-college-welcomes-aspen-mountain-plumbing",
  },
  {
    title: "Guide: Dominion Energy's Wyoming Plumbing Rebates",
    excerpt: "Did you know that upgrading to an energy-efficient water heater can save you money on your utility bills AND qualify you for rebates from Dominion Energy?",
    img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6cb21e9f78ec54d2474_nAiTUNw8YoQVOKXqM5lP9UNsVFz7L4EZR10nJSEGbu4.jpeg",
    href: "/article/guide-dominion-energys-wyoming-plumbing-rebates",
  },
];

const allPosts = [
  { title: "Western Wyoming Community College Welcomes Aspen Mountain Plumbing", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6e5d6d5be8ad29c6cce_ibOjsk2qIVx3xnlW55kduEuQ5MH0Ee_fV9tIl-rFZtw.jpeg", href: "/article/western-wyoming-community-college", cat: "Plumbing" },
  { title: "[VIDEO] GAME CHANGING Drain Repair Technology From Aspen Mountain Plumbing", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/67abf9a20a10097455968158_GAME%20CHANGING%20Drain%20Repair%20Technology%20From%20Aspen%20Mountain%20Plumbing.jpg", href: "/article/video-game-changing-drain-repair-technology", cat: "Plumbing" },
  { title: "Guide: Dominion Energy's Wyoming Plumbing Rebates", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6cb21e9f78ec54d2474_nAiTUNw8YoQVOKXqM5lP9UNsVFz7L4EZR10nJSEGbu4.jpeg", href: "/article/guide-dominion-energys-wyoming-plumbing-rebates", cat: "Plumbing" },
  { title: "FOX ABC Wyoming Feature: Prevent Frozen Pipes In Cheyenne, Wyoming", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/677f2011eece02326ca8c664_How%20to%20prevent%20frozen%20pipes%20during%20freezing%20temperatures%20-%20Aspen%20Mountain%20Plumbing.jpg", href: "/article/fox-abc-wyoming-feature-prevent-frozen-pipes", cat: "Plumbing" },
  { title: "A Guide to Dual-Sink Installations in Your Master Bathroom", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6d31686a387efd2eef2_pYTAb-okWKHwiB_2831Bki27bpYukXRwegEqyUtCntM.jpeg", href: "/article/a-guide-to-dual-sink-installations", cat: "Plumbing" },
  { title: "Clogged Kitchen Drain: Homeowner Learns the Hard Way", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6ac45ea0b84e5441b90_zrHEXsJRpd9UIIdfTfUrNrxLa8MqwUEWgCk9oB9I5Q0.png", href: "/article/clogged-kitchen-drain", cat: "Plumbing" },
  { title: "[PODCAST] Lance Ball on ServiceTitan's Toolbox for the Trades Podcast - Episode 160", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6d6ffa0206c310f310a_YgJWcK_InmMvIpmMpTdIPPIvpOz2vLrKwUcVYYS0Vpw.jpeg", href: "/article/lance-ball-servicetitan-podcast-160", cat: "Plumbing" },
  { title: "ServiceTitan Features Aspen Mountain Plumbing Brand Story", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6e82adb3469d32f5814_xTqUmqQydWkI4_NHEqBYo2T6AyfdBe5EWNozYN5dqOY.webp", href: "/article/servicetitan-features-aspen-mountain-plumbing", cat: "Plumbing" },
  { title: "Everything You Need To Know About Gas Line Installation Services in Wyoming", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6c3f063a8e2e417d314_dcOCGlVoqgLNR4YvzFq9nkDMQzq_1vdXh_rpswF4arI.jpeg", href: "/article/gas-line-installation-wyoming", cat: "Plumbing" },
  { title: "ServiceTitan Shines Spotlight on Aspen Mountain Plumbing", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe7041884f41c900e30c5_FViXppbSut6cS1Fjs6iqWufuIP4gBS3ihKmAcoi4WCo.jpeg", href: "/article/servicetitan-spotlight", cat: "Plumbing" },
  { title: "How Hot Water Tanks Went Tankless", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6f56694975bc38d848a_x2ohNVQSCJ4RjurJLFShV1WeJ00h5I9YDibJMgcoZnk.jpeg", href: "/article/how-hot-water-tanks-went-tankless", cat: "Plumbing" },
  { title: "Tankless Water Heaters vs. Standard Water Heaters: Explained by Lance Ball", img: "https://cdn.prod.website-files.com/66fbfa10acc227665751a712/671fe6e1e0bf033343fd9b87_S0mwYq-x9sq4OmPhIzEMxI9Bo7k63P7n2DdLX3gr5io.png", href: "/article/tankless-vs-standard-water-heaters", cat: "Plumbing" },
];

export default function BlogPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow">Aspen Mountain Plumbing</span>
          <h1>The Aspen Mountain Plumbing Blog</h1>
          <p>Expert tips for Wyoming homeowners.</p>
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
