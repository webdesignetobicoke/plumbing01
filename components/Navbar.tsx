"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const LOGO = "https://cdn.prod.website-files.com/66f99713e14c68996f4f3756/66fafa8184df2a4041d70897_AspenMountainPlumbingWebsiteLogo.png";

const plumbingServices = [
  { label: "Residential Plumber", href: "/service-type/residential-plumber" },
  { label: "Clogged Drains", href: "/service-type/clogged-drains" },
  { label: "Bathroom Plumber", href: "/service-type/bathroom-plumber" },
  { label: "Kitchen Plumber", href: "/service-type/kitchen-plumber" },
];
const hvacServices = [
  { label: "Home Heating", href: "/service-type/home-heating" },
  { label: "Air Conditioning", href: "/service-type/air-conditioning" },
];
const primaryLocations = [
  { label: "Rock Springs, WY", href: "/locations/rock-springs-wy" },
  { label: "Cheyenne, WY", href: "/locations/cheyenne-wy" },
  { label: "Green River, WY", href: "/locations/green-river-wy" },
  { label: "Kemmerer, WY", href: "/locations/kemmerer-wy" },
  { label: "Laramie, WY", href: "/locations/laramie-wy" },
  { label: "Rawlins, WY", href: "/locations/rawlins-wy" },
  { label: "Evanston, WY", href: "/locations/evanston-wy" },
  { label: "Ft Bridger, WY", href: "/locations/ft-bridger-wy" },
  { label: "Big Piney, WY", href: "/locations/big-piney-wy" },
  { label: "Pine Bluffs, WY", href: "/locations/pine-bluffs-wy" },
];
const counties = [
  { label: "Sweetwater County", href: "/service-county/sweetwater-county" },
  { label: "Laramie County", href: "/service-county/laramie-county" },
  { label: "Albany County", href: "/service-county/albany-county" },
  { label: "Lincoln County", href: "/service-county/lincoln-county" },
  { label: "Unita County", href: "/service-county/unita-county" },
  { label: "Carbon County", href: "/service-county/carbon-county" },
  { label: "Sublette County", href: "/service-county/sublette-county" },
];
const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Blog", href: "/blog" },
  { label: "Podcast", href: "https://www.buzzsprout.com/2442729" },
  { label: "Video Vault", href: "/videos" },
  { label: "Social Media", href: "/social-media-profiles" },
  { label: "Hiring", href: "/jobs" },
  { label: "Leasing", href: "/leasing-program" },
  { label: "Financing", href: "/financing" },
  { label: "Gold Leaf Club", href: "/gold-leaf-club" },
  { label: "Franchising", href: "/franchising" },
  { label: "Upload Your Photo", href: "/photo-upload" },
  { label: "Reviews", href: "/reviews" },
];
const contactLinks = [
  { label: "Schedule Service", href: "https://booking.aspenmtnplumbing.com" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Upload Photo", href: "/photo-upload" },
  { label: "Write a Review", href: "https://aspenmtnplumbing.revue.us" },
  { label: "Text Us", href: "#" },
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
            <Image src={LOGO} alt="Aspen Mountain Plumbing" width={200} height={52} priority />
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
                <span className="nav-dropdown-label" style={{ marginTop: "0.5rem" }}>Servicing counties in Wyoming:</span>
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

            <li><a href="tel:+18332697794" className="nav-phone">(833) 269-7794</a></li>
            <li className="nav-cta">
              <a href="https://booking.aspenmtnplumbing.com" className="btn btn-gold">Schedule Service</a>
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

            <Link href="/about-us" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Company</Link>
            <Link href="/contact-us" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Contact</Link>

            <a href="tel:+18332697794" className="mobile-nav-phone">(833) 269-7794</a>
            <div style={{ marginTop: "1.25rem" }}>
              <a href="https://booking.aspenmtnplumbing.com" className="btn btn-gold" style={{ display: "block", textAlign: "center" }}>
                Schedule Service
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
