import Image from "next/image";
import Link from "next/link";

const LOGO = "https://images.unsplash.com/photo-1621905251999-48416b8ba58f?w=100&h=100&fit=crop&q=80";
const WEBCLIP = "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=128&h=128&fit=crop&q=80";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        {/* Brand col */}
        <div className="footer-col-brand">
          <div className="logo">
            <Link href="/"><Image src={LOGO} alt="Crystal Drain & Plumbing" width={180} height={46} /></Link>
          </div>
          <a href="tel:+16476864566" className="footer-phone">(647) 686-4566</a>
          <a href="https://crystaldrain.ca" className="btn btn-gold" style={{ fontSize: "0.7rem", padding: "0.7rem 1.25rem" }}>
            Schedule Service
          </a>
        </div>

        {/* Plumbing */}
        <div className="footer-col">
          <h4>Drain Services</h4>
          <ul>
            <li><Link href="/service-type/clogged-drains">Drain Cleaning</Link></li>
            <li><Link href="/service-type/kitchen-plumber">Sewer Repair</Link></li>
            <li><Link href="/service-type/bathroom-plumber">Main Drain</Link></li>
            <li><Link href="/service-type/residential-plumber">Emergency Plumbing</Link></li>
          </ul>
          <h4 style={{ marginTop: "1.5rem" }}>Other Services</h4>
          <ul>
            <li><Link href="/service-type/home-heating">Power Flushing</Link></li>
            <li><Link href="/service-type/air-conditioning">Commercial Services</Link></li>
          </ul>
        </div>

        {/* Locations */}
        <div className="footer-col">
          <h4>GTA Locations</h4>
          <ul>
            <li><Link href="/service-county/greater-toronto-area">Greater Toronto Area</Link></li>
            <li><Link href="/service-county/durham-region">Durham Region</Link></li>
            <li><Link href="/service-county/halton-region">Halton Region</Link></li>
            <li><Link href="/service-county/york-region">York Region</Link></li>
            <li><Link href="/service-county/niagara-region">Niagara Region</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/jobs">Hiring</Link></li>
            <li><Link href="/reviews">Reviews</Link></li>
            <li><Link href="/about-us">About Us</Link></li>
            <li><Link href="/financing">Financing</Link></li>
            <li><Link href="/social-media-profiles">Social Media Links</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="https://crystaldrain.ca">Schedule Service</a></li>
            <li><Link href="/contact-us">Contact Us</Link></li>
            <li><a href="https://crystaldrain.ca">Review Us</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Crystal Drain & Plumbing. All rights reserved.</p>
        <div className="footer-social">
          {[...Array(5)].map((_, i) => (
            <a key={i} href="#" className="footer-social-icon">
              <Image src={WEBCLIP} alt="" width={16} height={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
