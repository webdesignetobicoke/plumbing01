"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const LOGO = "https://via.placeholder.com/100x100/2B5D4C/C9A84C?text=Crystal+Drain";

const plumbingServices = [
  { label: "Drain Cleaning", href: "/service-type/clogged-drains" },
  { label: "Sewer Repair", href: "/service-type/residential-plumber" },
  { label: "Main Drain", href: "/service-type/bathroom-plumber" },
  { label: "Power Flushing", href: "/service-type/kitchen-plumber" },
];
const hvacServices = [
  { label: "Emergency Plumbing", href: "/service-type/home-heating" },
  { label: "Commercial Services", href: "/service-type/air-conditioning" },
];
const primaryLocations = [
  { label: "Toronto, ON", href: "/locations/toronto-on" },
  { label: "Mississauga, ON", href: "/locations/mississauga-on" },
  { label: "Etobicoke, ON", href: "/locations/etobicoke-on" },
  { label: "Scarborough, ON", href: "/locations/scarborough-on" },
  { label: "North York, ON", href: "/locations/north-york-on" },
  { label: "Oakville, ON", href: "/locations/oakville-on" },
  { label: "Brampton, ON", href: "/locations/brampton-on" },
  { label: "Hamilton, ON", href: "/locations/hamilton-on" },
  { label: "Ajax, ON", href: "/locations/ajax-on" },
  { label: "Pickering, ON", href: "/locations/pickering-on" },
  { label: "Oshawa, ON", href: "/locations/oshawa-on" },
  { label: "Whitby, ON", href: "/locations/whitby-on" },
  { label: "Burlington, ON", href: "/locations/burlington-on" },
  { label: "Richmond Hill, ON", href: "/locations/richmond-hill-on" },
  { label: "Newmarket, ON", href: "/locations/newmarket-on" },
];
const counties = [
  { label: "Greater Toronto Area", href: "/service-county/greater-toronto-area" },
  { label: "Niagara Region", href: "/service-county/niagara-region" },
  { label: "Durham Region", href: "/service-county/durham-region" },
  { label: "Halton Region", href: "/service-county/halton-region" },
  { label: "York Region", href: "/service-county/york-region" },
];
const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Blog", href: "/blog" },
  { label: "Reviews", href: "/reviews" },
  { label: "Video Vault", href: "/videos" },
  { label: "Social Media", href: "/social-media-profiles" },
  { label: "Gold Leaf Club", href: "/gold-leaf-club" },
  { label: "Leasing Program", href: "/leasing-program" },
  { label: "Franchising", href: "/franchising" },
  { label: "Photo Upload", href: "/photo-upload" },
  { label: "Hiring", href: "/jobs" },
  { label: "Financing", href: "/financing" },
];
const contactLinks = [
  { label: "Schedule Service", href: "/contact-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Write a Review", href: "https://crystaldrain.ca" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  const toggleSection = (s: string) =>
    setMobileSection(mobileSection === s ? null : s);

  const ChevronDown = () => (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
      <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  );

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          {/* Logo */}
          <Link href="/" className="nav-logo">
            <Image src={LOGO} alt="Crystal Drain & Plumbing" width={200} height={52} priority />
          </Link>

          {/* Desktop nav */}
          <ul className="nav-links">
            {/* Services */}
            <li className="nav-item">
              <button>Services <ChevronDown /></button>
              <div className="nav-dropdown" style={{ minWidth: 240 }}>
                <span className="nav-dropdown-label">Plumbing Service Categories</span>
                {plumbingServices.map(s => (
                  <Link key={s.href} href={s.href}>{s.label}</Link>
                ))}
                <span className="nav-dropdown-label" style={{ marginTop: "0.5rem" }}>HVAC Service Categories</span>
                {hvacServices.map(s => (
                  <Link key={s.href} href={s.href}>{s.label}</Link>
                ))}
              </div>
            </li>

            {/* Locations */}
            <li className="nav-item">
              <button>Locations <ChevronDown /></button>
              <div className="nav-dropdown" style={{ minWidth: 260 }}>
                {primaryLocations.map(l => (
                  <Link key={l.href} href={l.href}>{l.label}</Link>
                ))}
                <Link href="#" style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: "0.25rem", paddingTop: "0.5rem" }}>All Locations</Link>
                <span className="nav-dropdown-label" style={{ marginTop: "0.5rem" }}>Service Areas in Greater Toronto Area:</span>
                {counties.map(c => (
                  <Link key={c.href} href={c.href}>{c.label}</Link>
                ))}
              </div>
            </li>

            {/* Company */}
            <li className="nav-item">
              <button>Company <ChevronDown /></button>
              <div className="nav-dropdown">
                {companyLinks.map(l => (
                  <Link key={l.href} href={l.href}>{l.label}</Link>
                ))}
              </div>
            </li>

            {/* Contact */}
            <li className="nav-item">
              <button>Contact <ChevronDown /></button>
              <div className="nav-dropdown">
                {contactLinks.map(l => (
                  <Link key={l.href} href={l.href}>{l.label}</Link>
                ))}
              </div>
            </li>

            <li><a href="tel:+16476864566" className="nav-phone">(647) 686-4566</a></li>
            <li className="nav-cta">
              <Link href="/contact-us" className="btn btn-primary">Schedule Service</Link>
            </li>
          </ul>

          {/* Mobile button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
          <div className="mobile-nav-inner">
            {/* Services accordion */}
            <button className="mobile-nav-link" style={{ background: "none", border: "none", cursor: "pointer", width: "100%", textAlign: "left", display: "flex", justifyContent: "space-between" }} onClick={() => toggleSection("services")}>
              Services <ChevronDown />
            </button>
            {mobileSection === "services" && (
              <div className="mobile-nav-section">
                <div className="mobile-nav-section-title">Plumbing</div>
                {plumbingServices.map(s => <Link key={s.href} href={s.href} className="mobile-nav-sub-link" onClick={() => setMobileOpen(false)}>{s.label}</Link>)}
                <div className="mobile-nav-section-title">HVAC</div>
                {hvacServices.map(s => <Link key={s.href} href={s.href} className="mobile-nav-sub-link" onClick={() => setMobileOpen(false)}>{s.label}</Link>)}
              </div>
            )}

            <button className="mobile-nav-link" style={{ background: "none", border: "none", cursor: "pointer", width: "100%", textAlign: "left", display: "flex", justifyContent: "space-between" }} onClick={() => toggleSection("locations")}>
              Locations <ChevronDown />
            </button>
            {mobileSection === "locations" && (
              <div className="mobile-nav-section">
                {primaryLocations.map(l => <Link key={l.href} href={l.href} className="mobile-nav-sub-link" onClick={() => setMobileOpen(false)}>{l.label}</Link>)}
              </div>
            )}

            <button className="mobile-nav-link" style={{ background: "none", border: "none", cursor: "pointer", width: "100%", textAlign: "left", display: "flex", justifyContent: "space-between" }} onClick={() => toggleSection("company")}>
              Company <ChevronDown />
            </button>
            {mobileSection === "company" && (
              <div className="mobile-nav-section">
                {companyLinks.map(l => <Link key={l.href} href={l.href} className="mobile-nav-sub-link" onClick={() => setMobileOpen(false)}>{l.label}</Link>)}
              </div>
            )}

            <Link href="/contact-us" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Contact</Link>

            <a href="tel:+16476864566" className="mobile-nav-phone">(647) 686-4566</a>
            <div style={{ marginTop: "1.25rem" }}>
              <Link href="/contact-us" className="btn btn-primary" style={{ display: "block", textAlign: "center" }} onClick={() => setMobileOpen(false)}>
                Schedule Service
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
